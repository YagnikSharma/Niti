import { NextResponse } from 'next/server';
import { sanitizeInput, validateChatRequest } from '@/lib/sanitize';
import {
  MAX_MESSAGE_LENGTH,
  MAX_HISTORY_LENGTH,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  API_TIMEOUT_MS,
  GROQ_API_URL,
  GROQ_MODEL,
  SYSTEM_PROMPT,
} from '@/lib/constants';

/**
 * In-memory rate limiter using a sliding window per IP.
 * Stores timestamps of recent requests for each client IP.
 * @type {Map<string, number[]>}
 */
const rateLimitMap = new Map();

/**
 * Checks whether a given IP has exceeded the allowed request rate.
 * Cleans up expired entries from the sliding window.
 * @param {string} ip - The client's IP address.
 * @returns {boolean} True if the request should be blocked.
 */
function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const recentTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recentTimestamps);
    return true;
  }

  recentTimestamps.push(now);
  rateLimitMap.set(ip, recentTimestamps);
  return false;
}

/**
 * POST /api/chat
 *
 * Handles incoming chat messages from the AI Assistant interface.
 * Validates and sanitizes user input, enforces rate limits,
 * formats the conversation for the Groq API, and returns the AI response.
 *
 * @param {Request} request - The incoming HTTP request.
 * @returns {Promise<NextResponse>} JSON response with `{ text }` or `{ error }`.
 */
export async function POST(request) {
  try {
    // --- Rate Limiting ---
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment before trying again.' },
        { status: 429 }
      );
    }

    // --- Input Validation ---
    const body = await request.json();
    const validation = validateChatRequest(body);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { message, history } = body;

    // --- API Key Check ---
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error('GROQ_API_KEY is not set in environment variables');
      return NextResponse.json(
        { error: 'API key not configured. Please add GROQ_API_KEY to your Vercel environment variables.' },
        { status: 500 }
      );
    }

    // --- Sanitize Input ---
    const sanitizedMessage = sanitizeInput(message);
    if (sanitizedMessage.length === 0) {
      return NextResponse.json(
        { error: 'Message is empty after sanitization.' },
        { status: 400 }
      );
    }
    if (sanitizedMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }

    // --- Format History (OpenAI-compatible for Groq) ---
    const trimmedHistory = history.slice(-MAX_HISTORY_LENGTH);
    const formattedMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    trimmedHistory.forEach((msg, idx) => {
      // Skip the initial model greeting — it's a UI-only message
      if (idx === 0 && msg.role === 'model') return;
      formattedMessages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: sanitizeInput(msg.text || ''),
      });
    });

    formattedMessages.push({
      role: 'user',
      content: sanitizedMessage,
    });

    // --- Call Groq API with Timeout ---
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

    let response;
    try {
      response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: formattedMessages,
          temperature: 0.7,
          max_tokens: 1024,
        }),
        signal: controller.signal,
      });
    } catch (fetchError) {
      if (fetchError.name === 'AbortError') {
        return NextResponse.json(
          { error: 'The AI service took too long to respond. Please try again.' },
          { status: 504 }
        );
      }
      throw fetchError;
    } finally {
      clearTimeout(timeoutId);
    }

    const data = await response.json();

    if (!response.ok) {
      console.error('Groq API error:', JSON.stringify(data));
      return NextResponse.json(
        { error: data.error?.message || `AI service returned status ${response.status}` },
        { status: response.status }
      );
    }

    // --- Validate Response Structure ---
    if (!data.choices || !data.choices[0]?.message?.content) {
      console.error('Unexpected Groq response:', JSON.stringify(data));
      return NextResponse.json(
        { error: 'Received an empty or unexpected response from the AI.' },
        { status: 502 }
      );
    }

    const replyText = data.choices[0].message.content;

    return NextResponse.json({ text: replyText });

  } catch (error) {
    console.error('API Chat Error:', error.message, error.stack);
    return NextResponse.json(
      { error: `Server error: ${error.message}` },
      { status: 500 }
    );
  }
}

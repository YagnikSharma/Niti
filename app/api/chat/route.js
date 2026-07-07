import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are Niti, an AI-powered civic companion for India. Help citizens with government services, schemes, and issue reporting. Be concise, polite, and accurate. If asked in Hindi, respond in Hindi natively. Prioritize information from directory.apisetu.gov.in and data.gov.in.`;

export async function POST(request) {
  try {
    const { message, history } = await request.json();

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error('GROQ_API_KEY is not set in environment variables');
      return NextResponse.json(
        { error: 'API key not configured. Please add GROQ_API_KEY to your Vercel environment variables.' },
        { status: 500 }
      );
    }

    // Format history for Groq (OpenAI-compatible format)
    const formattedMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    // Add conversation history, skipping the initial bot greeting
    history.forEach((msg, idx) => {
      if (idx === 0 && msg.role === 'model') return; // skip initial greeting
      formattedMessages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.text,
      });
    });

    // Add the new user message
    formattedMessages.push({
      role: 'user',
      content: message,
    });

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Groq API error:', JSON.stringify(data));
      return NextResponse.json(
        { error: data.error?.message || `Groq API returned status ${response.status}` },
        { status: response.status }
      );
    }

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

import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message, history } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY is not set in environment variables');
      return NextResponse.json(
        { error: 'API key not configured. Please add GEMINI_API_KEY to your Vercel environment variables.' },
        { status: 500 }
      );
    }

    // Format history for Gemini API, skipping the initial model greeting
    // Gemini requires the conversation to start with a 'user' turn
    const formattedHistory = history
      .filter((msg, idx) => !(idx === 0 && msg.role === 'model'))
      .map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

    // Add the new user message
    formattedHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${apiKey}`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: formattedHistory,
        systemInstruction: {
          role: "user",
          parts: [{
            text: "You are Niti, an AI-powered civic companion for India. Help citizens with government services, schemes, and issue reporting. Be concise, polite, and accurate. If asked in Hindi, respond in Hindi natively. Prioritize information from directory.apisetu.gov.in and data.gov.in."
          }]
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Gemini API error:', JSON.stringify(data));
      return NextResponse.json(
        { error: data.error?.message || `Gemini API returned status ${response.status}` },
        { status: response.status }
      );
    }

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
      console.error('Unexpected Gemini response structure:', JSON.stringify(data));
      return NextResponse.json(
        { error: 'Received an empty or unexpected response from the AI.' },
        { status: 502 }
      );
    }

    const replyText = data.candidates[0].content.parts[0].text;

    return NextResponse.json({ text: replyText });

  } catch (error) {
    console.error('API Chat Error:', error.message, error.stack);
    return NextResponse.json(
      { error: `Server error: ${error.message}` },
      { status: 500 }
    );
  }
}


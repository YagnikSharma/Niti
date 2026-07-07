# Niti - AI-Powered Civic Companion

## Overview
**Niti** is a GenAI-powered civic platform designed for the Smart Bharat Challenge. It helps citizens easily access government services, report public issues, and receive personalized assistance through an intelligent AI companion.

## Chosen Vertical
**AI-Powered Civic Companion**
Our platform focuses on simplifying governance and empowering citizens to interact with the government effortlessly through natural language, multilingual support, and a streamlined UI.

## Approach and Logic
- **Architecture**: Built using Next.js (App Router) for SSR, SEO, and secure backend API routes.
- **Styling**: Utilized lightweight Vanilla CSS modules to adhere strictly to the **< 10MB repository limit**, ensuring rapid load times and high accessibility without the bloat of large CSS frameworks.
- **AI Integration**: Implemented the **Gemini 1.5 Flash API** directly within Next.js API Routes. This ensures API keys remain secure on the server and are never exposed to the client bundle. The AI prompt enforces concise, polite, and contextual civic assistance.
- **Accessibility & Responsiveness**: The UI employs CSS Grid/Flexbox and ARIA labels, making it responsive on mobile devices and accessible to screen readers.

## How the Solution Works
1. **AI Chat Assistant**: Users can type queries in English or Hindi. The backend formats the conversation history and queries the Gemini API. The response is streamed/returned to the chat interface.
2. **Service Directory**: A curated list of popular government portals (mocking data.gov.in integration for stability and rate-limit avoidance during demo).
3. **Issue Reporter**: A simplified form allowing citizens to report civic issues. This fakes an API submission for the scope of the prototype but validates fields correctly.

## Assumptions Made
- Due to the lack of provided API keys for `data.gov.in` and `apisetu.gov.in`, the platform uses public/mocked representations of standard government services to guarantee a seamless demo experience.
- The platform assumes deployment on Vercel, leveraging Vercel's Edge/Serverless functions for the API routes.

## Local Setup
Ensure you have Node.js installed, then run:
```bash
npm install
npm run dev
```

The app will be available at http://localhost:3000.

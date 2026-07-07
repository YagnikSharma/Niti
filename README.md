# Niti — AI-Powered Civic Companion 🇮🇳

## Overview

**Niti** is a GenAI-powered civic platform designed for the **Smart Bharat Challenge**. It helps citizens easily access government services, report public issues, and receive personalized assistance through an intelligent AI companion that supports both **English** and **Hindi**.

> **Live Demo:** Deployed on Vercel — [View Site](https://niti-xi.vercel.app)

---

## Chosen Vertical

**AI-Powered Civic Companion**

Our platform simplifies governance and empowers citizens to interact with the government effortlessly through natural language, multilingual support, and a streamlined, accessible UI.

---

## Architecture & Technical Approach

```
┌─────────────────────────────────────────────────┐
│                  Client (Browser)                │
│  ┌───────────┐ ┌──────────────┐ ┌─────────────┐ │
│  │   Chat    │ │   Service    │ │   Issue     │ │
│  │ Assistant │ │  Directory   │ │  Reporter   │ │
│  └─────┬─────┘ └──────┬───────┘ └──────┬──────┘ │
└────────┼───────────────┼────────────────┼────────┘
         │               │                │
    POST /api/chat   GET /api/services    │ (client-side)
         │               │                │
┌────────┼───────────────┼────────────────┼────────┐
│        ▼               ▼                ▼        │
│     Next.js API Routes (Server-Side)             │
│  ┌──────────────────────────────────────────┐    │
│  │  Input Sanitization · Rate Limiting      │    │
│  │  Request Validation · Timeout Handling   │    │
│  └──────────────────────┬───────────────────┘    │
│                         │                         │
│                    Groq API                       │
│              (Llama 3.3 70B Versatile)            │
└───────────────────────────────────────────────────┘
```

- **Framework**: Next.js 14 (App Router) — SSR, SEO, and secure backend API routes
- **Styling**: Vanilla CSS Modules — lightweight, no framework bloat, stays within **< 10MB repo limit**
- **AI Backend**: Groq API (Llama 3.3 70B Versatile) via Next.js API Routes — API keys never exposed to client
- **Security**: CSP headers, HSTS, input sanitization, rate limiting, XSS protection
- **Accessibility**: WCAG AA compliant — skip navigation, ARIA landmarks, focus management, reduced motion

---

## Features

### 1. AI Chat Assistant
- Natural language queries in **English** or **Hindi**
- Context-aware conversation with full message history
- Suggested quick-action query chips for common questions
- Input sanitization and message length validation
- Debounced submissions to prevent spam
- Memoized message rendering for performance

### 2. Service Directory
- Curated list of popular government portals (Aadhaar, DigiLocker, Voter Portal, EPFO, Income Tax, Parivahan)
- External links with `rel="noopener noreferrer"` security attributes
- Error handling with retry capability
- Data sourced from centralized constants (mirrors data.gov.in structure)

### 3. Issue Reporter
- Categorized issue reporting (Civic, Electricity, Public Transport)
- Location/pincode input with validation
- Generates unique tracking IDs per submission
- Accessible form with `aria-describedby` help text

---

## Security Measures

| Measure | Implementation |
|---|---|
| **Content Security Policy** | Restricts script/style/connect sources |
| **HSTS** | Forces HTTPS with preload |
| **X-Frame-Options** | Prevents clickjacking (DENY) |
| **X-Content-Type-Options** | Prevents MIME sniffing |
| **Input Sanitization** | Strips HTML/script tags from all user input |
| **Rate Limiting** | 10 requests/minute per IP (sliding window) |
| **Request Validation** | Schema validation on all API inputs |
| **API Timeout** | 15-second abort signal on external calls |

---

## Accessibility (WCAG AA)

- **Skip Navigation**: "Skip to main content" link for keyboard users
- **ARIA Landmarks**: `role="banner"`, `role="main"`, `role="contentinfo"`, `role="log"`
- **Focus Management**: Visible focus rings via `:focus-visible`
- **Screen Reader**: `aria-live` regions for dynamic content updates
- **Reduced Motion**: `prefers-reduced-motion` media query disables animations
- **Semantic HTML**: Proper heading hierarchy, form labels, and nav elements

---

## Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- Component rendering and user interactions
- API route validation and error handling
- Input sanitization utilities
- Edge cases (empty inputs, rate limits, timeouts)

---

## Assumptions

- Government service data uses curated constants (mirrors `data.gov.in` / `apisetu.gov.in` structure) to guarantee a seamless demo without rate-limit issues
- Deployment targets Vercel, leveraging serverless functions for API routes
- Issue Reporter simulates API submission for the prototype (no backend DB)

---

## Local Setup

### Prerequisites
- Node.js 18+
- A Groq API key ([Get one free at console.groq.com](https://console.groq.com))

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local with your API key
echo "GROQ_API_KEY=your_key_here" > .env.local

# 3. Start the dev server
npm run dev
```

The app will be available at **http://localhost:3000**.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | ✅ | API key from [console.groq.com](https://console.groq.com) |

---

## Project Structure

```
niti/
├── app/
│   ├── api/
│   │   ├── chat/route.js       # AI chat endpoint (Groq)
│   │   └── services/route.js   # Government services endpoint
│   ├── globals.css              # Global styles + accessibility
│   ├── layout.jsx               # Root layout with ARIA landmarks
│   ├── page.jsx                 # Home page
│   └── page.module.css          # Page styles
├── components/
│   ├── ChatAssistant.jsx        # AI chat interface
│   ├── IssueReporter.jsx        # Issue reporting form
│   └── ServiceDirectory.jsx     # Government services list
├── lib/
│   ├── constants.js             # Centralized configuration
│   └── sanitize.js              # Input sanitization utilities
├── __tests__/                   # Test suite
│   ├── api/
│   └── components/
└── next.config.mjs              # Security headers + Next.js config
```

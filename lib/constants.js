/**
 * Application-wide constants for the Niti civic companion platform.
 * Centralizes configuration to avoid magic numbers and strings throughout the codebase.
 * @module lib/constants
 */

/** Maximum characters allowed in a single chat message */
export const MAX_MESSAGE_LENGTH = 1000;

/** Maximum number of messages retained in conversation history sent to the API */
export const MAX_HISTORY_LENGTH = 20;

/** Rate limit: maximum requests per window */
export const RATE_LIMIT_MAX_REQUESTS = 10;

/** Rate limit: time window in milliseconds (1 minute) */
export const RATE_LIMIT_WINDOW_MS = 60 * 1000;

/** API request timeout in milliseconds (15 seconds) */
export const API_TIMEOUT_MS = 15000;

/** Groq API endpoint */
export const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

/** Groq model identifier */
export const GROQ_MODEL = 'llama-3.3-70b-versatile';

/** System prompt for the AI assistant */
export const SYSTEM_PROMPT = `You are Niti, an AI-powered civic companion for India. Help citizens with government services, schemes, and issue reporting. Be concise, polite, and accurate. If asked in Hindi, respond in Hindi natively. Prioritize information from directory.apisetu.gov.in and data.gov.in.`;

/** Suggested quick-action queries displayed as chips in the chat interface */
export const SUGGESTED_QUERIES = [
  'How to apply for Aadhaar card?',
  'Check PM Kisan status',
  'Nearest passport office',
  'RTI application process',
];

/** Curated list of popular government services */
export const GOVERNMENT_SERVICES = [
  { name: 'Aadhaar Services', department: 'UIDAI', link: 'https://uidai.gov.in/' },
  { name: 'DigiLocker', department: 'MeitY', link: 'https://www.digilocker.gov.in/' },
  { name: 'Voter Portal', department: 'Election Commission', link: 'https://voters.eci.gov.in/' },
  { name: 'EPFO e-SEWA', department: 'Min. of Labour & Employment', link: 'https://unifiedportal-mem.epfindia.gov.in/' },
  { name: 'Income Tax e-Filing', department: 'Income Tax Dept', link: 'https://www.incometax.gov.in/' },
  { name: 'Parivahan Sewa', department: 'Min. of Road Transport', link: 'https://parivahan.gov.in/' },
];

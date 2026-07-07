import {
  MAX_MESSAGE_LENGTH,
  MAX_HISTORY_LENGTH,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  API_TIMEOUT_MS,
  GROQ_API_URL,
  GROQ_MODEL,
  SYSTEM_PROMPT,
  SUGGESTED_QUERIES,
  GOVERNMENT_SERVICES,
} from '@/lib/constants';

describe('Constants', () => {
  it('should have valid MAX_MESSAGE_LENGTH', () => {
    expect(typeof MAX_MESSAGE_LENGTH).toBe('number');
    expect(MAX_MESSAGE_LENGTH).toBeGreaterThan(0);
  });

  it('should have valid MAX_HISTORY_LENGTH', () => {
    expect(typeof MAX_HISTORY_LENGTH).toBe('number');
    expect(MAX_HISTORY_LENGTH).toBeGreaterThan(0);
  });

  it('should have valid rate limit configuration', () => {
    expect(RATE_LIMIT_MAX_REQUESTS).toBeGreaterThan(0);
    expect(RATE_LIMIT_WINDOW_MS).toBeGreaterThan(0);
  });

  it('should have valid API timeout', () => {
    expect(API_TIMEOUT_MS).toBeGreaterThanOrEqual(5000);
  });

  it('should have a valid Groq API URL', () => {
    expect(GROQ_API_URL).toContain('https://');
    expect(GROQ_API_URL).toContain('groq.com');
  });

  it('should have a valid Groq model name', () => {
    expect(typeof GROQ_MODEL).toBe('string');
    expect(GROQ_MODEL.length).toBeGreaterThan(0);
  });

  it('should have a non-empty system prompt', () => {
    expect(typeof SYSTEM_PROMPT).toBe('string');
    expect(SYSTEM_PROMPT.length).toBeGreaterThan(50);
    expect(SYSTEM_PROMPT).toContain('Niti');
  });

  it('should have suggested queries', () => {
    expect(Array.isArray(SUGGESTED_QUERIES)).toBe(true);
    expect(SUGGESTED_QUERIES.length).toBeGreaterThan(0);
    SUGGESTED_QUERIES.forEach(q => {
      expect(typeof q).toBe('string');
      expect(q.length).toBeGreaterThan(0);
    });
  });

  it('should have valid government services', () => {
    expect(Array.isArray(GOVERNMENT_SERVICES)).toBe(true);
    expect(GOVERNMENT_SERVICES.length).toBeGreaterThan(0);
    GOVERNMENT_SERVICES.forEach(service => {
      expect(service).toHaveProperty('name');
      expect(service).toHaveProperty('department');
      expect(service).toHaveProperty('link');
      expect(service.link).toMatch(/^https?:\/\//);
    });
  });
});

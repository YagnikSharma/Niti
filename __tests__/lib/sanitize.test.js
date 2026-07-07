import { sanitizeInput, validateString, validateChatRequest } from '@/lib/sanitize';

describe('sanitizeInput', () => {
  it('should return empty string for non-string input', () => {
    expect(sanitizeInput(null)).toBe('');
    expect(sanitizeInput(undefined)).toBe('');
    expect(sanitizeInput(123)).toBe('');
    expect(sanitizeInput({})).toBe('');
  });

  it('should strip HTML tags', () => {
    expect(sanitizeInput('<b>bold</b>')).toBe('bold');
    expect(sanitizeInput('<div class="test">content</div>')).toBe('content');
  });

  it('should strip script tags and their content', () => {
    expect(sanitizeInput('<script>alert("xss")</script>')).toBe('');
    expect(sanitizeInput('hello<script>malicious()</script>world')).toBe('helloworld');
  });

  it('should trim whitespace', () => {
    expect(sanitizeInput('  hello  ')).toBe('hello');
  });

  it('should return clean text unchanged', () => {
    expect(sanitizeInput('How to apply for Aadhaar?')).toBe('How to apply for Aadhaar?');
  });

  it('should handle Hindi text correctly', () => {
    expect(sanitizeInput('आधार कार्ड कैसे बनवाएं?')).toBe('आधार कार्ड कैसे बनवाएं?');
  });
});

describe('validateString', () => {
  it('should reject non-string values', () => {
    expect(validateString(123, 100).valid).toBe(false);
    expect(validateString(null, 100).valid).toBe(false);
  });

  it('should reject empty strings', () => {
    expect(validateString('', 100).valid).toBe(false);
    expect(validateString('   ', 100).valid).toBe(false);
  });

  it('should reject strings exceeding max length', () => {
    const longString = 'a'.repeat(101);
    expect(validateString(longString, 100).valid).toBe(false);
  });

  it('should accept valid strings', () => {
    expect(validateString('hello', 100).valid).toBe(true);
  });
});

describe('validateChatRequest', () => {
  it('should reject null body', () => {
    expect(validateChatRequest(null).valid).toBe(false);
  });

  it('should reject missing message', () => {
    expect(validateChatRequest({ history: [] }).valid).toBe(false);
  });

  it('should reject empty message', () => {
    expect(validateChatRequest({ message: '', history: [] }).valid).toBe(false);
  });

  it('should reject non-array history', () => {
    expect(validateChatRequest({ message: 'hi', history: 'not-array' }).valid).toBe(false);
  });

  it('should accept valid request body', () => {
    expect(validateChatRequest({ message: 'hello', history: [] }).valid).toBe(true);
  });
});

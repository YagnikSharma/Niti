/**
 * Input sanitization utilities for the Niti platform.
 * Prevents XSS attacks by stripping potentially dangerous HTML/script content.
 * @module lib/sanitize
 */

/**
 * Strips HTML tags and script content from a string.
 * Used to sanitize user input before processing or rendering.
 * @param {string} input - The raw user input string.
 * @returns {string} The sanitized string with HTML tags removed.
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .trim();
}

/**
 * Validates that a value is a non-empty string within the allowed length.
 * @param {*} value - The value to validate.
 * @param {number} maxLength - Maximum allowed string length.
 * @returns {{ valid: boolean, error?: string }} Validation result.
 */
export function validateString(value, maxLength) {
  if (typeof value !== 'string') {
    return { valid: false, error: 'Input must be a string.' };
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Input cannot be empty.' };
  }
  if (trimmed.length > maxLength) {
    return { valid: false, error: `Input exceeds maximum length of ${maxLength} characters.` };
  }
  return { valid: true };
}

/**
 * Validates the structure of the chat request body.
 * @param {object} body - The parsed request body.
 * @returns {{ valid: boolean, error?: string }} Validation result.
 */
export function validateChatRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }
  if (typeof body.message !== 'string' || body.message.trim().length === 0) {
    return { valid: false, error: 'Message is required and must be a non-empty string.' };
  }
  if (!Array.isArray(body.history)) {
    return { valid: false, error: 'History must be an array.' };
  }
  return { valid: true };
}

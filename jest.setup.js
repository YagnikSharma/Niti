import '@testing-library/jest-dom';

// Mock scrollIntoView since JSDOM doesn't support it
if (typeof window !== 'undefined' && window.HTMLElement) {
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
}

// Mock next/server for API routes testing
jest.mock('next/server', () => ({
  NextResponse: {
    json: (body, init) => ({
      json: async () => body,
      status: init?.status || 200,
      ok: !init?.status || init.status < 400,
      headers: {
        get: () => null,
      },
    }),
  },
}));


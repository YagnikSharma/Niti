import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ChatAssistant from '@/components/ChatAssistant';

// Mock fetch globally
global.fetch = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
});

describe('ChatAssistant', () => {
  it('should render the chat header', () => {
    render(<ChatAssistant />);
    expect(screen.getByText('AI Assistant')).toBeInTheDocument();
    expect(screen.getByText('Online')).toBeInTheDocument();
  });

  it('should render the initial greeting message', () => {
    render(<ChatAssistant />);
    expect(screen.getByText(/Namaste!/)).toBeInTheDocument();
    expect(screen.getByText(/Niti/)).toBeInTheDocument();
  });

  it('should render suggested query chips initially', () => {
    render(<ChatAssistant />);
    expect(screen.getByText('How to apply for Aadhaar card?')).toBeInTheDocument();
    expect(screen.getByText('Check PM Kisan status')).toBeInTheDocument();
  });

  it('should have an accessible chat input', () => {
    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('id', 'chat-input');
  });

  it('should have a disabled send button when input is empty', () => {
    render(<ChatAssistant />);
    const sendBtn = screen.getByLabelText('Send Message');
    expect(sendBtn).toBeDisabled();
  });

  it('should enable send button when input has text', () => {
    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Hello' } });
    const sendBtn = screen.getByLabelText('Send Message');
    expect(sendBtn).not.toBeDisabled();
  });

  it('should display user message after submission', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ text: 'AI response' }),
    });

    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.getByText('Test message')).toBeInTheDocument();
    
    // Wait for state updates to finish
    await screen.findByText('AI response');
  });

  it('should display AI response after successful API call', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ text: 'Here is the information you requested.' }),
    });

    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Tell me about Aadhaar' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(screen.getByText('Here is the information you requested.')).toBeInTheDocument();
    });
  });

  it('should display error message on API failure', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ error: 'API key not configured' }),
    });

    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Test error' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });

  it('should display error on network failure', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));

    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Test network error' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/Network error/)).toBeInTheDocument();
    });
  });

  it('should have accessible ARIA attributes on message container', () => {
    render(<ChatAssistant />);
    const container = screen.getByRole('log');
    expect(container).toHaveAttribute('aria-live', 'polite');
    expect(container).toHaveAttribute('aria-label', 'Chat messages');
  });

  it('should clear input field after submission', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ text: 'Response' }),
    });

    render(<ChatAssistant />);
    const input = screen.getByLabelText('Type your message');
    fireEvent.change(input, { target: { value: 'Hello' } });
    fireEvent.submit(input.closest('form'));

    expect(input.value).toBe('');

    // Wait for state updates to finish
    await screen.findByText('Response');
  });
});

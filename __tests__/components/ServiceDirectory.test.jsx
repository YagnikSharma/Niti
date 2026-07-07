import { render, screen, waitFor } from '@testing-library/react';
import ServiceDirectory from '@/components/ServiceDirectory';

global.fetch = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
});

describe('ServiceDirectory', () => {
  it('should show loading state initially', () => {
    global.fetch.mockImplementation(() => new Promise(() => {})); // never resolves
    render(<ServiceDirectory />);
    expect(screen.getByText(/Loading services/)).toBeInTheDocument();
  });

  it('should have accessible loading state', () => {
    global.fetch.mockImplementation(() => new Promise(() => {}));
    render(<ServiceDirectory />);
    const loading = screen.getByRole('status');
    expect(loading).toHaveAttribute('aria-live', 'polite');
  });

  it('should render services after successful fetch', async () => {
    const mockServices = [
      { name: 'Aadhaar Services', department: 'UIDAI', link: 'https://uidai.gov.in/' },
      { name: 'DigiLocker', department: 'MeitY', link: 'https://www.digilocker.gov.in/' },
    ];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ services: mockServices }),
    });

    render(<ServiceDirectory />);

    await waitFor(() => {
      expect(screen.getByText('Aadhaar Services')).toBeInTheDocument();
      expect(screen.getByText('DigiLocker')).toBeInTheDocument();
    });
  });

  it('should render service links with security attributes', async () => {
    const mockServices = [
      { name: 'Test Service', department: 'Test Dept', link: 'https://example.gov.in/' },
    ];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ services: mockServices }),
    });

    render(<ServiceDirectory />);

    await waitFor(() => {
      const link = screen.getByLabelText('Open Test Service portal in a new tab');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('should show empty state when no services returned', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ services: [] }),
    });

    render(<ServiceDirectory />);

    await waitFor(() => {
      expect(screen.getByText(/No services available/)).toBeInTheDocument();
    });
  });

  it('should show error state with retry button on fetch failure', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    render(<ServiceDirectory />);

    await waitFor(() => {
      expect(screen.getByText(/Unable to load services/)).toBeInTheDocument();
      expect(screen.getByLabelText('Retry loading services')).toBeInTheDocument();
    });
  });

  it('should use semantic nav element', async () => {
    const mockServices = [
      { name: 'Test', department: 'Dept', link: 'https://example.gov.in/' },
    ];
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ services: mockServices }),
    });

    render(<ServiceDirectory />);

    await waitFor(() => {
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('aria-label', 'Government services directory');
    });
  });
});

import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import IssueReporter from '@/components/IssueReporter';

describe('IssueReporter', () => {
  it('should render the form with all fields', () => {
    render(<IssueReporter />);
    expect(screen.getByLabelText('Category')).toBeInTheDocument();
    expect(screen.getByLabelText('Location / Pincode')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
  });

  it('should render the submit button', () => {
    render(<IssueReporter />);
    expect(screen.getByText('Submit Report')).toBeInTheDocument();
  });

  it('should have accessible form label', () => {
    render(<IssueReporter />);
    const form = screen.getByRole('form', { name: /Report a civic issue/ });
    expect(form).toBeInTheDocument();
  });

  it('should have help text for each field', () => {
    render(<IssueReporter />);
    expect(screen.getByText(/Select the type of issue/)).toBeInTheDocument();
    expect(screen.getByText(/Enter your area name/)).toBeInTheDocument();
    expect(screen.getByText(/Describe the issue in/)).toBeInTheDocument();
  });

  it('should have aria-required attributes on required fields', () => {
    render(<IssueReporter />);
    expect(screen.getByLabelText('Category')).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText('Location / Pincode')).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText('Description')).toHaveAttribute('aria-required', 'true');
  });

  it('should have aria-describedby linking fields to help text', () => {
    render(<IssueReporter />);
    expect(screen.getByLabelText('Category')).toHaveAttribute('aria-describedby', 'category-help');
    expect(screen.getByLabelText('Location / Pincode')).toHaveAttribute('aria-describedby', 'location-help');
    expect(screen.getByLabelText('Description')).toHaveAttribute('aria-describedby', 'description-help');
  });

  it('should show submitting state', () => {
    jest.useFakeTimers();
    render(<IssueReporter />);

    const category = screen.getByLabelText('Category');
    const location = screen.getByLabelText('Location / Pincode');
    const description = screen.getByLabelText('Description');

    fireEvent.change(category, { target: { value: 'civic' } });
    fireEvent.change(location, { target: { value: '110001' } });
    fireEvent.change(description, { target: { value: 'Road is damaged near my area' } });

    fireEvent.click(screen.getByText('Submit Report'));

    expect(screen.getByText('Submitting...')).toBeInTheDocument();
    jest.useRealTimers();
  });

  it('should show success message after submission', async () => {
    jest.useFakeTimers();
    render(<IssueReporter />);

    const category = screen.getByLabelText('Category');
    const location = screen.getByLabelText('Location / Pincode');
    const description = screen.getByLabelText('Description');

    fireEvent.change(category, { target: { value: 'civic' } });
    fireEvent.change(location, { target: { value: '110001' } });
    fireEvent.change(description, { target: { value: 'Road is damaged near my area' } });

    fireEvent.click(screen.getByText('Submit Report'));

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    expect(screen.getByText(/Issue reported successfully/)).toBeInTheDocument();
    expect(screen.getByText(/NITI-/)).toBeInTheDocument();

    jest.useRealTimers();
  });

  it('should have accessible success alert', async () => {
    jest.useFakeTimers();
    render(<IssueReporter />);

    const category = screen.getByLabelText('Category');
    const location = screen.getByLabelText('Location / Pincode');
    const description = screen.getByLabelText('Description');

    fireEvent.change(category, { target: { value: 'civic' } });
    fireEvent.change(location, { target: { value: '110001' } });
    fireEvent.change(description, { target: { value: 'Road is damaged near my area' } });

    fireEvent.click(screen.getByText('Submit Report'));
    act(() => {
      jest.advanceTimersByTime(1500);
    });

    const alert = screen.getByRole('alert');
    expect(alert).toHaveAttribute('aria-live', 'assertive');

    jest.useRealTimers();
  });

  it('should have all category options', () => {
    render(<IssueReporter />);
    const select = screen.getByLabelText('Category');
    expect(select.options).toHaveLength(5); // including "Select Category"
  });
});

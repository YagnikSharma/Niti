'use client';
import { useState, useCallback } from 'react';
import styles from './IssueReporter.module.css';

/**
 * IssueReporter component provides a form for citizens to report
 * civic issues such as road damage, water supply problems, or electricity outages.
 *
 * Features:
 * - Category selection, location/pincode input, and description fields
 * - Client-side form validation with accessible error messaging
 * - Simulated API submission with loading and success states
 * - Generates a unique tracking ID for each submitted report
 * - Full ARIA accessibility for screen readers
 *
 * @returns {JSX.Element} The issue reporting form.
 */
export default function IssueReporter() {
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [trackingId, setTrackingId] = useState('');

  /**
   * Handles form submission. Simulates an API call for the prototype.
   * In production, this would POST to a government grievance API.
   * @param {React.FormEvent<HTMLFormElement>} e - The form submit event.
   */
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setStatus('submitting');

    // Generate a deterministic tracking ID
    const id = `NITI-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setTrackingId(id);

    // Simulate API call (prototype — no backend DB)
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
      e.target.reset();
    }, 1500);
  }, []);

  return (
    <div className={styles.container}>
      {status === 'success' ? (
        <div
          className={styles.successMsg}
          role="alert"
          aria-live="assertive"
        >
          ✅ Issue reported successfully. Your tracking ID is <strong>{trackingId}</strong>.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={styles.form}
          aria-label="Report a civic issue"
          aria-busy={status === 'submitting'}
        >
          <div className={styles.formGroup}>
            <label htmlFor="issue-category">Category</label>
            <select
              id="issue-category"
              required
              className={styles.input}
              aria-required="true"
              aria-describedby="category-help"
              disabled={status === 'submitting'}
            >
              <option value="">Select Category</option>
              <option value="civic">Civic (Roads, Water, Waste)</option>
              <option value="electrical">Electricity</option>
              <option value="public_transport">Public Transport</option>
              <option value="other">Other</option>
            </select>
            <span id="category-help" className={styles.helpText}>
              Select the type of issue you are reporting.
            </span>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="issue-location">Location / Pincode</label>
            <input
              type="text"
              id="issue-location"
              required
              placeholder="e.g. 110001"
              className={styles.input}
              aria-required="true"
              aria-describedby="location-help"
              disabled={status === 'submitting'}
              pattern="[A-Za-z0-9\s,.\-]+"
              title="Enter a valid location or 6-digit pincode"
              autoComplete="postal-code"
            />
            <span id="location-help" className={styles.helpText}>
              Enter your area name or 6-digit pincode.
            </span>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="issue-description">Description</label>
            <textarea
              id="issue-description"
              required
              placeholder="Briefly describe the issue..."
              rows="3"
              className={styles.input}
              aria-required="true"
              aria-describedby="description-help"
              disabled={status === 'submitting'}
              minLength={10}
              maxLength={500}
            />
            <span id="description-help" className={styles.helpText}>
              Describe the issue in 10-500 characters.
            </span>
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className={styles.submitBtn}
            aria-label={status === 'submitting' ? 'Submitting your report' : 'Submit issue report'}
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      )}
    </div>
  );
}

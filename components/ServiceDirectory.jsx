'use client';
import { useState, useEffect, useCallback } from 'react';
import styles from './ServiceDirectory.module.css';
import { ExternalLink, Loader2 } from 'lucide-react';

/**
 * ServiceDirectory component displays a curated list of popular
 * Indian government service portals.
 *
 * Features:
 * - Fetches services from the /api/services endpoint
 * - Displays loading and error states accessibly
 * - Caches the fetched data to avoid redundant network requests
 * - Provides external links with proper security attributes
 * - Full ARIA accessibility for screen readers
 *
 * @returns {JSX.Element} The service directory list.
 */
export default function ServiceDirectory() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetches the government services list from the API.
   * Implements error handling with user-friendly messaging.
   */
  const fetchServices = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch('/api/services');
      if (!response.ok) {
        throw new Error(`Failed to load services (${response.status})`);
      }
      const data = await response.json();
      setServices(data.services || []);
    } catch (err) {
      console.error('Failed to fetch services', err);
      setError('Unable to load services. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  if (loading) {
    return (
      <div className={styles.loading} role="status" aria-live="polite" aria-label="Loading services">
        <Loader2 className={styles.spinner} aria-hidden="true" /> Loading services...
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error} role="alert">
        <p>{error}</p>
        <button
          onClick={() => { setLoading(true); fetchServices(); }}
          className={styles.retryBtn}
          aria-label="Retry loading services"
        >
          Retry
        </button>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className={styles.empty} role="status" aria-live="polite">
        No services available at the moment.
      </div>
    );
  }

  return (
    <nav aria-label="Government services directory">
      <ul className={styles.list} role="list">
        {services.map((service, idx) => (
          <li key={idx} className={styles.item} role="listitem">
            <div className={styles.itemContent}>
              <h4>{service.name}</h4>
              <p>{service.department}</p>
            </div>
            <a
              href={service.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label={`Open ${service.name} portal in a new tab`}
            >
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

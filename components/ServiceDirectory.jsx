'use client';
import { useState, useEffect } from 'react';
import styles from './ServiceDirectory.module.css';
import { ExternalLink, Loader2 } from 'lucide-react';

export default function ServiceDirectory() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch('/api/services');
        const data = await response.json();
        setServices(data.services || []);
      } catch (err) {
        console.error('Failed to fetch services', err);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  if (loading) {
    return <div className={styles.loading}><Loader2 className={styles.spinner} /> Loading services...</div>;
  }

  if (services.length === 0) {
    return <div className={styles.empty}>No services available at the moment.</div>;
  }

  return (
    <ul className={styles.list}>
      {services.map((service, idx) => (
        <li key={idx} className={styles.item}>
          <div className={styles.itemContent}>
            <h4>{service.name}</h4>
            <p>{service.department}</p>
          </div>
          <a href={service.link} target="_blank" rel="noreferrer" className={styles.link} aria-label={`Open ${service.name} portal`}>
            <ExternalLink size={16} />
          </a>
        </li>
      ))}
    </ul>
  );
}

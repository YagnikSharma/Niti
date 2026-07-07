'use client';
import { useState } from 'react';
import styles from './IssueReporter.module.css';

export default function IssueReporter() {
  const [status, setStatus] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call for < 10MB demo without DB
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
      e.target.reset();
    }, 1500);
  };

  return (
    <div className={styles.container}>
      {status === 'success' ? (
        <div className={styles.successMsg} role="alert">
          ✅ Issue reported successfully. Your tracking ID is NITI-{Math.floor(1000 + Math.random() * 9000)}.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="category">Category</label>
            <select id="category" required className={styles.input}>
              <option value="">Select Category</option>
              <option value="civic">Civic (Roads, Water, Waste)</option>
              <option value="electrical">Electricity</option>
              <option value="public_transport">Public Transport</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="location">Location / Pincode</label>
            <input type="text" id="location" required placeholder="e.g. 110001" className={styles.input} />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">Description</label>
            <textarea id="description" required placeholder="Briefly describe the issue..." rows="3" className={styles.input}></textarea>
          </div>

          <button type="submit" disabled={status === 'submitting'} className={styles.submitBtn}>
            {status === 'submitting' ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      )}
    </div>
  );
}

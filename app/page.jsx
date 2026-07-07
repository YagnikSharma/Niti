import styles from './page.module.css';
import ChatAssistant from '@/components/ChatAssistant';
import ServiceDirectory from '@/components/ServiceDirectory';
import IssueReporter from '@/components/IssueReporter';

export default function Home() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.intro}>
        <h2>Hello! 👋 How can I help you today?</h2>
        <p>Ask me anything about government services, schemes, documents, or report an issue.</p>
      </div>

      <div className={styles.grid}>
        <section className={styles.chatSection}>
          <ChatAssistant />
        </section>
        
        <aside className={styles.sidebar}>
          <div className={styles.card}>
            <h3>🏛️ Popular Services</h3>
            <ServiceDirectory />
          </div>
          
          <div className={styles.card}>
            <h3>📢 Report an Issue</h3>
            <IssueReporter />
          </div>
        </aside>
      </div>
    </div>
  );
}

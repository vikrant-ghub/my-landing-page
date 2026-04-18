import { useState } from 'react';
import styles from './CTASection.module.css';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [signed, setSigned] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email) setSigned(true);
  }

  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Ready to Make Your Event <span className={styles.accent}>Unforgettable?</span>
        </h2>
        <p className={styles.subheading}>
          Sign up for updates, seasonal promotions, and henna inspiration — or go
          ahead and book your session today.
        </p>

        {signed ? (
          <p className={styles.thanks}>
            🎉 You're on the list! We'll be in touch soon.
          </p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={styles.input}
            />
            <button type="submit" className={styles.btn}>
              Stay in the Loop
            </button>
          </form>
        )}

        <a href="#pricing" className={styles.bookLink}>
          Or book directly — Request a Quote →
        </a>
      </div>
    </section>
  );
}

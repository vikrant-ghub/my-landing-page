import { useState } from 'react';
import styles from './Pricing.module.css';

const eventTypes = [
  'Birthday Party',
  'Library / Community Event',
  'Corporate / Company Event',
  'Wedding / Bridal',
  'School Event',
  'Festival / Fair',
  'Other',
];

export default function Pricing() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guests: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Get a Custom Quote</h2>
          <p className={styles.subheading}>
            Pricing is tailored to your event size and needs. Fill out the form and
            we'll get back to you within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <span className={styles.successIcon}>✅</span>
            <h3>Thank you, {form.name}!</h3>
            <p>We've received your request and will reach out to {form.email} shortly.</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="eventType">Event Type *</label>
                <select
                  id="eventType"
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an event type</option>
                  {eventTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="eventDate">Event Date *</label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="guests">Estimated Number of Guests</label>
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  placeholder="e.g. 30"
                  value={form.guests}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Additional Details</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us about your event, design preferences, or any questions..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className={styles.submit}>
              Request a Quote →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

import styles from './Features.module.css';

const features = [
  {
    icon: '🎨',
    title: 'Custom Designs',
    description:
      'Every pattern is crafted to match your event theme and personal style — from traditional bridal motifs to fun kids\' designs.',
  },
  {
    icon: '📅',
    title: 'Event Booking',
    description:
      'Available for birthday parties, school events, library programs, corporate functions, and cultural celebrations of all sizes.',
  },
  {
    icon: '🌿',
    title: 'Safe & Natural',
    description:
      'We use only 100% natural henna — no chemicals, no black henna. Completely safe for children and adults of all skin types.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <h2 className={styles.heading}>What We Offer</h2>
        <p className={styles.subheading}>
          Everything you need for a memorable henna experience.
        </p>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <span className={styles.icon}>{f.icon}</span>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardText}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

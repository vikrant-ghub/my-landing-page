import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      'Khushu was absolutely amazing at my daughter\'s birthday party! Every kid left with a huge smile and a gorgeous design. We\'ll definitely book again.',
    name: 'Sarah M.',
    role: 'Parent',
    initials: 'SM',
  },
  {
    quote:
      'We hired Khushu Henna Art for our library\'s cultural event. She was professional, punctual, and the community loved her work. Highly recommend!',
    name: 'James T.',
    role: 'Library Director',
    initials: 'JT',
  },
  {
    quote:
      'Our company team-building event was a total hit thanks to Khushu. Employees are still talking about it weeks later.',
    name: 'Priya K.',
    role: 'Corporate Event Planner',
    initials: 'PK',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.heading}>What People Are Saying</h2>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

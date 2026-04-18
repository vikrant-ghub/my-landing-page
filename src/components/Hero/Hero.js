import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <p className={styles.eyebrow}>Professional Henna Artist</p>
        <h1 className={styles.headline}>
          Beautiful Henna for <span className={styles.accent}>Every Occasion</span>
        </h1>
        <p className={styles.subheading}>
          Stunning, safe, and natural henna designs for kids' events, public libraries,
          corporate gatherings, birthday parties, and more.
        </p>
        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>Book Your Session</a>
          <a href="#features" className={styles.btnSecondary}>See What We Offer</a>
        </div>
      </div>
    </section>
  );
}

import styles from './Footer.module.css';

const links = [
  { label: 'Home', href: '#' },
  { label: 'What We Offer', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Get a Quote', href: '#pricing' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.logo}>🌿 Khushu Henna Art</span>
          <p className={styles.tagline}>Bringing beauty to every occasion.</p>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {links.map((l) => (
            <a key={l.label} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {year} Khushu Henna Art. All rights reserved.</p>
      </div>
    </footer>
  );
}

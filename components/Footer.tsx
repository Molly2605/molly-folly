import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.title}>Milagros Belén <span className={styles.surname}>Lasschar.</span></h3>
            <p className={styles.description}>
              Interfaces claras, funcionales y con intención.
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Páginas</h4>
            <nav className={styles.links}>
              <Link href="/about">Sobre Mí</Link>
              <Link href="/ux-ui">Diseño</Link>
              <Link href="/developer">Desarrollo web</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/about/blog">Blog</Link>
              <Link href="/contact">Contacto</Link>
            </nav>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Redes</h4>
            <div className={styles.social}>
              <a href="https://github.com/Molly2605" target="_blank" rel="noopener noreferrer" aria-label="Github" className={styles.socialLink}>
                Github↗
              </a>
              <a href="https://www.linkedin.com/in/milagros-lasschar-web-designer/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                LinkedIn↗
              </a>
              <a href="https://www.behance.net/milalasschar" target="_blank" rel="noopener noreferrer" aria-label="Behance" className={styles.socialLink}>
                Behance↗
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Milagros Belén Lasschar. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

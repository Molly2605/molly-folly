import Link from 'next/link';
import styles from './Footer.module.css';
import { TranslatedText } from './LanguageProvider';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.title}>Milagros Belén <span className={styles.surname}>Lasschar.</span></h3>
            <p className={styles.description}>
              <TranslatedText es="Interfaces claras, funcionales y con intención." en="Clear, functional interfaces with intention." />
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}><TranslatedText es="Páginas" en="Pages" /></h4>
            <nav className={styles.links}>
              <Link href="/about"><TranslatedText es="Sobre mí" en="About me" /></Link>
              <Link href="/ux-ui"><TranslatedText es="Diseño" en="Design" /></Link>
              <Link href="/developer"><TranslatedText es="Desarrollo web" en="Web development" /></Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/about/blog">Blog</Link>
              <Link href="/contact"><TranslatedText es="Contacto" en="Contact" /></Link>
            </nav>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}><TranslatedText es="Redes" en="Social" /></h4>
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
            © {new Date().getFullYear()} Milagros Belén Lasschar. <TranslatedText es="Todos los derechos reservados." en="All rights reserved." />
          </p>
          <div className={styles.legal}>
            <Link href="/privacy"><TranslatedText es="Privacidad" en="Privacy" /></Link>
            <Link href="/terms"><TranslatedText es="Términos" en="Terms" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';
import { TranslatedText } from './LanguageProvider';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={`${styles.section} ${styles.brandSection}`}>
            <Link href="/" className={styles.logo} aria-label="Ir al inicio">
              <Image
                src="/images/personal/mollyfolly-logo-ver-pink.png"
                alt="Milagros Belén Lasschar"
                width={64}
                height={64}
              />
            </Link>
            <h3 className={styles.title} data-heading="brand">
              <span className={styles.normalFooterName}>
                <span className={styles.footerMilagros}>MILAGROS</span>
                <span className={styles.footerSurnameRow}>
                  <span className={styles.footerB}>B.</span>
                  <span className={styles.footerLasschar}><span className={styles.footerL}>L</span><span>asschar.</span></span>
                </span>
              </span>
              <span className={styles.argentinaFooterName}>Milagros Belén <span className={styles.surname}>Lasschar.</span></span>
            </h3>
            <p className={styles.description}>
              <TranslatedText es="Interfaces claras, funcionales y con intención." en="Clear, functional interfaces with intention." />
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle} data-heading="footer-section"><TranslatedText es="Páginas" en="Pages" /></h4>
            <nav className={styles.links}>
              <Link href="/about"><TranslatedText es="Sobre mí" en="About me" /></Link>
              <Link href="/ux-ui"><TranslatedText es="Diseño" en="Design" /></Link>
              <Link href="/developer"><TranslatedText es="Software development" en="Software development" /></Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/about/blog">Blog</Link>
              <Link href="/contact"><TranslatedText es="Contacto" en="Contact" /></Link>
            </nav>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle} data-heading="footer-section"><TranslatedText es="Conectemos" en="Let's connect" /></h4>
            <div className={styles.social}>
              <a href="https://github.com/Molly2605" target="_blank" rel="noopener noreferrer" aria-label="Github" className={styles.socialLink}>
                Github
              </a>
              <a href="https://www.linkedin.com/in/milagros-lasschar-software-developer/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                LinkedIn
              </a>
              <a href="https://www.behance.net/milalasschar" target="_blank" rel="noopener noreferrer" aria-label="Behance" className={styles.socialLink}>
                Behance
              </a>
            </div>
          </div>

          <div className={`${styles.section} ${styles.contactSection}`}>
            <h4 className={styles.sectionTitle} data-heading="footer-section"><TranslatedText es="Trabajemos juntas" en="Let's work together" /></h4>
            <a className={styles.email} href="mailto:milagroslasschar@gmail.com">milagroslasschar@gmail.com</a>
            <Link href="/contact" className={styles.contactLink}>
              <TranslatedText es="Escribime" en="Get in touch" />
            </Link>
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

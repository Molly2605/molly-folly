'use client';

import Link from 'next/link';
import { useArgentinaMode } from './ArgentinaModeProvider';
import { TranslatedText } from './LanguageProvider';
import styles from '@/app/page.module.css';

export default function HomeCallToAction() {
  const { isArgentinaMode } = useArgentinaMode();

  return (
    <section className={styles.cta} aria-labelledby="contact-heading" data-scroll-reveal>
      <div className={styles.ctaContent}>
        <p className={styles.ctaEyebrow}>
          {isArgentinaMode ? (
            <TranslatedText es="¿Buscás sumar talento a tu equipo?" en="Are you looking to grow your team?" />
          ) : (
            <TranslatedText es="Trabajemos juntos" en="Let’s work together" />
          )}
        </p>
        <h2 id="contact-heading" className={styles.ctaTitle}>
          <TranslatedText
            es="Me interesa crecer junto a equipos de tecnología."
            en="I’m looking to grow with technology teams."
          />
        </h2>
        <p className={styles.ctaText}>
          {isArgentinaMode ? (
            <TranslatedText
              es="Estoy abierta a oportunidades laborales en desarrollo de software, diseño UX/UI y productos digitales."
              en="I’m open to employment opportunities in software development, UX/UI design, and digital products."
            />
          ) : (
            <TranslatedText
              es="Si tenés un proyecto en mente o querés sumar mi talento a tu equipo, hablemos."
              en="If you have a project in mind or would like to add my talent to your team, let’s talk."
            />
          )}
        </p>
        <Link href="/contact" className={styles.ctaButton}>
          {isArgentinaMode ? (
            <TranslatedText es="Contactarme" en="Contact me" />
          ) : (
            <TranslatedText es="Contactame" en="Contact me" />
          )}
        </Link>
      </div>
    </section>
  );
}

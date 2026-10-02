'use client';

import Image from 'next/image';
import Link from 'next/link';
import styles from './ServicePage.module.css';
import { useLanguage } from './LanguageProvider';

type ServiceItem = { title: string; titleEn?: string; description: string; descriptionEn?: string; note?: string; noteEn?: string };

export type ServicePageContent = {
  variant?: 'design';
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  heroImage: string;
  introduction: string;
  introductionEn?: string;
  services: ServiceItem[];
  capabilities?: ServiceItem[];
  showcaseImage: string;
  showcaseAlt: string;
  showcaseAltEn?: string;
  outcomes: ServiceItem[];
};

export default function ServicePage({ content }: { content: ServicePageContent }) {
  const { locale } = useLanguage();
  const isEnglish = locale === 'en';

  return (
    <main className={`${styles.page} ${content.variant === 'design' ? styles.designPage : ''}`}>
      <section className={styles.hero}>
        <Image src={content.heroImage} alt="" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 data-heading="script-title">{isEnglish ? content.titleEn ?? content.title : content.title}</h1>
          <p>{isEnglish ? content.subtitleEn ?? content.subtitle : content.subtitle}</p>
        </div>
      </section>

      <div className={styles.container}>
        <section className={styles.introduction}><p>{isEnglish ? content.introductionEn ?? content.introduction : content.introduction}</p></section>
        <ContentGrid title={isEnglish ? 'How I can help' : 'Cómo puedo aportar'} items={content.services} numbered isEnglish={isEnglish} />
        {content.capabilities && <ContentGrid title={isEnglish ? 'Technologies and approach' : 'Tecnologías y enfoque'} items={content.capabilities} isEnglish={isEnglish} />}
        <section className={styles.showcase}>
          <Image src={content.showcaseImage} alt={isEnglish ? content.showcaseAltEn ?? content.showcaseAlt : content.showcaseAlt} fill sizes="(max-width: 1400px) 100vw, 1400px" className={styles.showcaseImage} />
        </section>
        <ContentGrid title={isEnglish ? 'What you can expect' : 'Qué podés esperar'} items={content.outcomes} compact isEnglish={isEnglish} />
      </div>
      <section className={styles.cta}>
        <p className={styles.eyebrow}>{isEnglish ? 'Have an idea?' : '¿Tenés una idea?'}</p>
        <h2>{isEnglish ? "Let's talk about what you need to build." : 'Hablemos de lo que necesitás construir.'}</h2>
        <p>{isEnglish ? 'We can think through a clear, useful, well-executed solution.' : 'Podemos pensar una solución clara, útil y bien ejecutada.'}</p>
        <Link href="/contact">{isEnglish ? 'Contact me' : 'Contactarme'}</Link>
      </section>
    </main>
  );
}

function ContentGrid({ title, items, numbered = false, compact = false, isEnglish }: { title: string; items: ServiceItem[]; numbered?: boolean; compact?: boolean; isEnglish: boolean }) {
  return (
    <section className={`${styles.section} ${compact ? styles.compact : ''}`}>
      <h2 data-heading="script-title">{title}</h2>
      <div className={styles.grid}>
        {items.map((item, index) => (
          <article className={styles.card} key={item.title}>
            {numbered && <span className={styles.number}>0{index + 1}</span>}
            <h3>{isEnglish ? item.titleEn ?? item.title : item.title}</h3>
            <p>{isEnglish ? item.descriptionEn ?? item.description : item.description}</p>
            {item.note && <p className={styles.note}>{isEnglish ? item.noteEn ?? item.note : item.note}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

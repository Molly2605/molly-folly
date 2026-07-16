import Image from 'next/image';
import Link from 'next/link';
import styles from './ServicePage.module.css';

type ServiceItem = { title: string; description: string; note?: string };

export type ServicePageContent = {
  title: string;
  subtitle: string;
  heroImage: string;
  introduction: string;
  services: ServiceItem[];
  capabilities?: ServiceItem[];
  showcaseImage: string;
  showcaseAlt: string;
  outcomes: ServiceItem[];
};

export default function ServicePage({ content }: { content: ServicePageContent }) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image src={content.heroImage} alt="" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Servicios</p>
          <h1>{content.title}</h1>
          <p>{content.subtitle}</p>
        </div>
      </section>

      <div className={styles.container}>
        <section className={styles.introduction}><p>{content.introduction}</p></section>
        <ContentGrid title="Cómo puedo aportar" items={content.services} numbered />
        {content.capabilities && <ContentGrid title="Tecnologías y enfoque" items={content.capabilities} />}
        <section className={styles.showcase}>
          <Image src={content.showcaseImage} alt={content.showcaseAlt} fill sizes="(max-width: 1400px) 100vw, 1400px" className={styles.showcaseImage} />
        </section>
        <ContentGrid title="Qué podés esperar" items={content.outcomes} compact />
      </div>
      <section className={styles.cta}>
        <p className={styles.eyebrow}>¿Tenés una idea?</p>
        <h2>Hablemos de lo que necesitás construir.</h2>
        <p>Podemos pensar una solución clara, útil y bien ejecutada.</p>
        <Link href="/contact">Contactarme</Link>
      </section>
    </main>
  );
}

function ContentGrid({ title, items, numbered = false, compact = false }: { title: string; items: ServiceItem[]; numbered?: boolean; compact?: boolean }) {
  return (
    <section className={`${styles.section} ${compact ? styles.compact : ''}`}>
      <h2>{title}</h2>
      <div className={styles.grid}>
        {items.map((item, index) => (
          <article className={styles.card} key={item.title}>
            {numbered && <span className={styles.number}>0{index + 1}</span>}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.note && <p className={styles.note}>{item.note}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

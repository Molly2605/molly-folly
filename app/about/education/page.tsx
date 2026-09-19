import Image from 'next/image';
import styles from './page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

const certificates = [
  {
    id: 10,
    title: 'Gemini Academy',
    institution: 'AMPLIFICA (GOOGLE PARTNER)',
    year: '2026',
    description: 'Programa sobre los principios fundamentales y estrategias para el uso profesional de la Inteligencia Artificial de Google Workspace con Gemini.',
    image: '/images/certificates/certificate-gemini-academy.png',
  },
  {
    id: 9,
    title: 'Foundations of User Experience (UX) Design',
    institution: 'GOOGLE | COURSERA',
    year: '2026',
    image: '/images/certificates/google-ux-design.png',
  },
  {
    id: 8,
    title: 'IA HERO Bootcamp',
    institution: 'BANCO GALICIA | JUMP EDUCACIÓN | MEDIA CHICAS',
    year: '2026',
    image: '/images/certificates/bootcamp-certificated-galicia.ia-hero.png',
  },
  {
    id: 7,
    title: 'SEO Para IA y Google',
    institution: 'BIG SCHOOL',
    year: '2026',
    image: '/images/certificates/certificado-seo.png',
  },
  {
    id: 6,
    title: 'Formación en análisis de datos',
    institution: 'UNICORN ACADEMY',
    year: '2023',
    image: '/images/certificates/unicorn-academy-data-analysis.png',
  },
  {
    id: 5,
    title: 'Admin CRM Salesforce',
    institution: 'SALESFORCE',
    year: '2023',
    image: '/images/certificates/usal-certificate-salesforce.jpg',
  },
  {
    id: 4,
    title: 'Desarrollo Web',
    institution: 'ADA IT WOMEN',
    year: '2024-2025',
    image: '/images/certificates/adaitw-certificate-frontend.jpg',
  },
  {
    id: 3,
    title: 'Diseño UX/UI',
    institution: 'ADA IT WOMEN',
    year: '2024',
    image: '/images/certificates/adaitw-certificate-ux-ui.jpg',
  },
  {
    id: 2,
    title: 'Advertising Essentials',
    institution: 'PINTEREST',
    year: '2024',
    image: '/images/certificates/pinterest-certificate-1.jpg',
  },
  {
    id: 1,
    title: 'Diplomatura en programación Fullstack',
    institution: 'UNIVERSIDAD TECNOLÓGICA NACIONAL',
    year: '2020-2021',
    image: '/images/certificates/utn-certificate-fullstack.jpg',
  },
];

export default function Education() {
  return (
    <main className={styles.education}>
      <div className={styles.container}>
        <section className={styles.header}>
          <h1 className={styles.title}><TranslatedText es="Formación y certificaciones" en="Education and certifications" /></h1>
          <p className={styles.subtitle}>
            <TranslatedText es="Aprendizaje continuo en experiencia de usuario, desarrollo web, inteligencia artificial y tecnología." en="Continuous learning in user experience, web development, artificial intelligence, and technology." />
          </p>
        </section>

        <section className={styles.grid} aria-label="Certificates and education">
          {certificates.map((cert) => (
            <article key={cert.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={cert.image}
                  alt={`Certificado: ${cert.title}`}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
              </div>
              <div className={styles.info}>
                <h2 className={styles.cardTitle}>{cert.title}</h2>
                <p className={styles.cardMeta}>{cert.institution} — {cert.year}</p>
                    {'description' in cert && <p className={styles.cardDescription}>{cert.description}</p>}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

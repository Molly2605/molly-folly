import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Developer() {
  return (
    <div className={styles.developer}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600"
              alt="Fullstack Developer"
              fill
              priority
              className={styles.image}
              style={{ objectFit: 'cover'}}
            />
          </div>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>Desarrollo Web</h1>
            <p className={styles.subtitle}>
              Desarrollo web moderno con React, Next.js y TypeScript.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className={styles.intro}>
          <div className={styles.introContent}>
            <p className={styles.introText}>
              Me especializo en construir experiencias web modernas, rápidas y fáciles de usar.
              Trabajo principalmente en el desarrollo frontend, donde transformo ideas y diseños en aplicaciones reales,
              cuidando tanto la estética como el rendimiento, la accesibilidad y la escalabilidad.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className={styles.skills}>
          <h2 className={styles.sectionTitle}>Tecnologías</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skillItem}>
              <h3 className={styles.skillTitle}>React & Next.js</h3>
              <p className={styles.skillText}>
                Desarrollo de aplicaciones basadas en componentes y uso de renderizado del lado del servidor para mejorar performance y SEO.
              </p>
            </div>
            <div className={styles.skillItem}>
              <h3 className={styles.skillTitle}>TypeScript</h3>
              <p className={styles.skillText}>
                Tipado estático para escribir código más seguro, mantenible y fácil de escalar.
              </p>
            </div>
            <div className={styles.skillItem}>
              <h3 className={styles.skillTitle}>CSS & Styling</h3>
              <p className={styles.skillText}>
                Trabajo con Tailwind CSS, CSS Modules y otras herramientas modernas para lograr interfaces responsivas y consistentes.
              </p>
            </div>
            <div className={styles.skillItem}>
              <h3 className={styles.skillTitle}>Enfoque en UX/UI</h3>
              <p className={styles.skillText}>
                Aplico buenas prácticas de diseño para crear interfaces claras, accesibles y pensadas para el usuario.
              </p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className={styles.process}>
          <h2 className={styles.sectionTitle}>El Proceso</h2>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>01</div>
              <h3 className={styles.stepTitle}>Planificación</h3>
              <p className={styles.stepText}>
                Analizo los requerimientos y defino la mejor forma de abordar el desarrollo, priorizando claridad, rendimiento y escalabilidad.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>02</div>
              <h3 className={styles.stepTitle}>Desarrollo</h3>
              <p className={styles.stepText}>
                Construyo componentes reutilizables con código limpio y mantenible, siguiendo buenas prácticas modernas.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>03</div>
              <h3 className={styles.stepTitle}>Testing y optimización</h3>
              <p className={styles.stepText}>
                Verifico compatibilidad, mejoro el rendimiento y cuido los detalles para lograr una experiencia fluida.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>04</div>
              <h3 className={styles.stepTitle}>Deploy</h3>
              <p className={styles.stepText}>
                Publico el proyecto y aseguro que funcione correctamente en entornos reales, con posibilidad de iterar y mejorar.
              </p>
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className={styles.technologies}>
          <div className={styles.techGrid}>
            <div className={styles.techItem}>
              <h3 className={styles.techTitle}>Frontend</h3>
              <p className={styles.techText}>
                React, Next.js, Vue.js, TypeScript, JavaScript (ES6+), HTML5, CSS3
              </p>
              <p className={styles.techSubtext}>
                Tailwind CSS, Chakra UI, Framer Motion, React Hook Form
              </p>
            </div>
            <div className={styles.techItem}>
              <h3 className={styles.techTitle}>Backend & Base de datos</h3>
              <p className={styles.techText}>
                Firebase (Auth, Firestore, Hosting), MySQL, Node.js (básico)
              </p>
            </div>
            <div className={styles.techItem}>
              <h3 className={styles.techTitle}>Herramientas</h3>
              <p className={styles.techText}>
                Git, GitHub, Vite, npm/yarn
              </p>
            </div>
            <div className={styles.techItem}>
              <h3 className={styles.techTitle}>Otros</h3>
              <p className={styles.techText}>
                REST APIs, GraphQL, Responsive Design (mobile-first), Accesibilidad (WCAG)
              </p>
            </div>
          </div>
        </section>

        {/* Visual Block */}
        <section className={styles.visualBlock}>
          <div className={styles.visualImage}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200"
              alt="Code"
              fill
              className={styles.image}
              style={{ objectFit: 'cover' }}
            />
          </div>
        </section>

        {/* Outcomes Section */}
        <section className={styles.outcomes}>
          <h2 className={styles.sectionTitle}>¿Qué podés esperar?</h2>
          <div className={styles.outcomesList}>
            <div className={styles.outcomeItem}>
              <h3 className={styles.outcomeTitle}>Aplicaciones claras y funcionales</h3>
              <p className={styles.outcomeText}>
                Desarrollo aplicaciones web rápidas, responsivas y pensadas para usarse de forma simple y fluida.
              </p>
            </div>
            <div className={styles.outcomeItem}>
              <h3 className={styles.outcomeTitle}>Código mantenible</h3>
              <p className={styles.outcomeText}>
                Trabajo con código limpio, organizado y fácil de escalar, siguiendo buenas prácticas actuales.
              </p>
            </div>
            <div className={styles.outcomeItem}>
              <h3 className={styles.outcomeTitle}>Buen rendimiento</h3>
              <p className={styles.outcomeText}>
                Cuido la performance, la accesibilidad y la experiencia general para que el producto funcione bien en contextos reales.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Si te interesa mi trabajo o estás trabajando en una idea</h2>
            <p className={styles.ctaText}>
              podés escribirme y lo vemos.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Escribime
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Branding() {
  return (
    <div className={styles.branding}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1600"
              alt="ux-ui"
              fill
              priority
              className={styles.image}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>Diseño UX/UI</h1>
            <p className={styles.subtitle}>
              Diseño interfaces digitales claras, intuitivas y centradas en las personas.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className={styles.intro}>
          <div className={styles.introContent}>
            <p className={styles.introText}>
              El diseño no es solo cómo se ve, sino cómo funciona y cómo se siente.

              Trabajo en la creación de interfaces que combinan estética y funcionalidad,
              pensadas para ser claras, accesibles y fáciles de usar. Desde la idea inicial
              hasta prototipos de alta fidelidad, busco que cada decisión tenga sentido y propósito.
            </p>
          </div>
        </section>

        {/* Process Section */}
        <section className={styles.process}>
          <h2 className={styles.sectionTitle}>El Proceso</h2>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>01</div>
              <h3 className={styles.stepTitle}>Exploración</h3>
              <p className={styles.stepText}>
                Comienzo entendiendo el problema, el contexto y las necesidades del usuario.
                Analizo ideas, objetivos y posibles soluciones desde una mirada estratégica.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>02</div>
              <h3 className={styles.stepTitle}>Definición</h3>
              <p className={styles.stepText}>
                Organizo la información y defino la estructura de la interfaz.
                Trabajo en flujos, arquitectura y primeras ideas que guían el diseño.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>03</div>
              <h3 className={styles.stepTitle}>Diseño</h3>
              <p className={styles.stepText}>
                Desarrollo interfaces visuales cuidando cada detalle: tipografía, color,
                jerarquía y consistencia, siempre con foco en la experiencia del usuario.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>04</div>
              <h3 className={styles.stepTitle}>Prototipo y validación</h3>
              <p className={styles.stepText}>
                Creo prototipos interactivos que permiten visualizar y probar la experiencia.
                Busco que el producto final sea claro, usable y coherente.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className={styles.benefits}>
          <div className={styles.benefitsGrid}>

            <div className={styles.benefitItem}>
              <h3 className={styles.benefitTitle}>Diseño de interfaces</h3>
              <p className={styles.benefitText}>
                Creo pantallas digitales claras, intuitivas y visualmente cuidadas,
                enfocadas en la experiencia del usuario.
              </p>
            </div>

            <div className={styles.benefitItem}>
              <h3 className={styles.benefitTitle}>Wireframes y prototipos</h3>
              <p className={styles.benefitText}>
                Estructuro ideas y desarrollo prototipos interactivos para definir
                flujos y validar experiencias.
              </p>
            </div>

            <div className={styles.benefitItem}>
              <h3 className={styles.benefitTitle}>Sistemas de diseño</h3>
              <p className={styles.benefitText}>
                Organizo componentes, estilos y guías visuales para mantener coherencia
                en productos digitales.
              </p>
            </div>

            <div className={styles.benefitItem}>
              <h3 className={styles.benefitTitle}>Assets digitales</h3>
              <p className={styles.benefitText}>
                Desarrollo recursos visuales listos para implementar en productos web
                y plataformas digitales.
              </p>
            </div>

          </div>
        </section>

        {/* Visual Block */}
        <section className={styles.visualBlock}>
          <div className={styles.visualImage}>
            <Image
              src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200"
              alt="ux-ui work"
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
              <h3 className={styles.outcomeTitle}>Claridad en la interfaz</h3>
              <p className={styles.outcomeText}>
                Diseños pensados para que la navegación sea simple, intuitiva y fácil de entender.
              </p>
            </div>
            <div className={styles.outcomeItem}>
              <h3 className={styles.outcomeTitle}>Coherencia visual</h3>
              <p className={styles.outcomeText}>
                Interfaces consistentes donde cada elemento tiene un propósito y se integra de forma natural.
              </p>
            </div>
            <div className={styles.outcomeItem}>
              <h3 className={styles.outcomeTitle}>Funcionalidad real</h3>
              <p className={styles.outcomeText}>
                Soluciones que no solo se ven bien, sino que funcionan correctamente en contextos reales.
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

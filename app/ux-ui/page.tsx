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
            <h1 className={styles.title}>Diseño</h1>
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
          <h2 className={styles.sectionTitle}>Servicios ⭐</h2>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>01</div>
              <h3 className={styles.stepTitle}>Branding & Rebranding</h3>
              <p className={styles.stepText}>
                Creo o renuevo la identidad visual de tu marca para que conecte con las personas correctas. Desde el concepto hasta el sistema gráfico, desarrollo una identidad coherente, memorable y preparada para crecer junto a tu negocio.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>02</div>
              <h3 className={styles.stepTitle}>Naming</h3>
              <p className={styles.stepText}>
                Encuentro el nombre ideal para tu marca o proyecto. Busco opciones estratégicas, originales y fáciles de recordar, alineadas con la personalidad, el público y los objetivos de tu emprendimiento.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>03</div>
              <h3 className={styles.stepTitle}>Packaging</h3>
              <p className={styles.stepText}>
                Diseño envases que comunican el valor de tu producto desde el primer vistazo. Combino funcionalidad y estética para crear experiencias que destacan en el punto de venta y fortalecen la identidad de la marca.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>04</div>
              <h3 className={styles.stepTitle}>Ilustración</h3>
              <p className={styles.stepText}>
                Desarrollo ilustraciones personalizadas para darle una identidad única a tu proyecto. Ya sea para marcas, productos, redes sociales o material editorial, creo piezas originales que comunican de forma creativa y diferencial.
              </p>
            </div>
          </div>
        </section>


        {/* Visual Block */}
        <section className={styles.visualBlock}>
          <div className={styles.visualImage}>
            <Image
              src="/images/work/ikigai/ikigai-show-1.png"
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

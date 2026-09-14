import Image from 'next/image';
import styles from './page.module.css';

export default function About() {
  return (
    <div className={styles.about}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Conoceme un poco más</p>
            <h1 className={styles.title}>Sobre Mí </h1>
          </div>
        </section>

        {/* Main Content */}
        <section className={styles.content}>
          <div className={styles.imageSection}>
            <div className={styles.portrait}>
              <Image
                src="/images/personal/milagros-lasschar-img.jpeg"
                alt="Portrait"
                fill
                className={styles.portraitImage}
                sizes="(max-width: 968px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className={styles.textSection}>
            <div className={styles.textBlock}>
              <h2 className={styles.heading}>Mi Historia</h2>
              <p className={styles.paragraph}>
                Me llamo Milagros Belén Lasschar, nací en 1999 en Isidro Casanova (La Matanza) y soy desarrolladora web semi senior con conocimientos en UX/UI, Salesforce, diseño gráfico e inteligencia artificial generativa.
                Mi camino no fue lineal. Después de terminar la secundaria con orientación en comunicación social, periodismo y publicidad, comencé el CBC en diseño de indumentaria en la UBA. Aunque me apasionaba, no pude continuar por la dificultad de costear los materiales.
                Tiempo después encontré otro camino en el turismo rural, una carrera que conectaba con algo que siempre me interesó: el clima, la flora, la fauna y la diversidad de Argentina. Esa etapa me enseñó a observar, a entender el contexto y a prestar atención a los detalles.
                En 2020, durante la pandemia, tuve mi primer acercamiento a la programación al comenzar a estudiar en la UTN. Al principio no estaba convencida, pero con el tiempo descubrí una nueva forma de diseñar: más lógica y estructurada, pero igual de creativa. Luego profundicé en desarrollo web en ADA IT Women y también incorporé conocimientos en Salesforce.
                Hoy combino desarrollo y diseño para crear experiencias digitales claras, funcionales y estéticamente cuidadas. Trabajo de forma independiente en proyectos web, landing pages y diseño, y sigo capacitándome constantemente. Uno de mis últimos estudios fue en diseño gráfico a través del Gobierno de la Ciudad de Buenos Aires.
                Fuera de lo profesional, me interesa la cultura asiática, el anime, los videojuegos y los eventos de tecnología, donde busco aprender y conectar con otras personas. También disfruto viajar por Argentina, con el objetivo de conocer todas sus provincias y seguir descubriendo la riqueza natural del país.
              </p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.heading}>Filosofía</h2>
              <p className={styles.paragraph}>
                Vengo de un camino donde aprendí a mirar los detalles.
                Hoy aplico esa misma forma de observar al diseño y al desarrollo, buscando crear experiencias digitales que se sientan naturales, claras y bien pensadas.
              </p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.heading}>Visión Creativa</h2>
              <p className={styles.paragraph}>
                Me atraen las interfaces simples, donde cada elemento tiene su lugar.
                Creo en el valor del espacio, en los detalles y en lo bien pensado. Busco que cada experiencia digital se sienta clara, natural y coherente, sin necesidad de sobrecargar.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className={styles.values}>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}>Sensibilidad</h3>
            <p className={styles.valueText}>
              Diseñar pensando en cómo se siente usar el producto
            </p>
          </div>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}>Organización</h3>
            <p className={styles.valueText}>
              Cuidado en lo visual y en cada interacción
            </p>
          </div>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}>Pensamiento crítico</h3>
            <p className={styles.valueText}>
              Analizo decisiones de diseño y desarrollo con criterio
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

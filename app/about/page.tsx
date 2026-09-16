import Image from 'next/image';
import styles from './page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

export default function About() {
  return (
    <div className={styles.about}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}><TranslatedText es="Conoceme un poco más" en="Get to know me" /></p>
            <h1 className={styles.title}><TranslatedText es="Sobre Mí" en="About me" /></h1>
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
              <h2 className={styles.heading}><TranslatedText es="Mi Historia" en="My story" /></h2>
              <p className={styles.paragraph}><TranslatedText es="Me llamo Milagros Belén Lasschar, nací en 1999 en Isidro Casanova (La Matanza) y soy desarrolladora web semi senior con conocimientos en UX/UI, Salesforce, diseño gráfico e inteligencia artificial generativa. Mi camino no fue lineal. Después de terminar la secundaria con orientación en comunicación social, periodismo y publicidad, comencé el CBC en diseño de indumentaria en la UBA. Aunque me apasionaba, no pude continuar por la dificultad de costear los materiales. Tiempo después encontré otro camino en el turismo rural, una carrera que conectaba con algo que siempre me interesó: el clima, la flora, la fauna y la diversidad de Argentina. Esa etapa me enseñó a observar, a entender el contexto y a prestar atención a los detalles. En 2020, durante la pandemia, tuve mi primer acercamiento a la programación al comenzar a estudiar en la UTN. Al principio no estaba convencida, pero con el tiempo descubrí una nueva forma de diseñar: más lógica y estructurada, pero igual de creativa. Luego profundicé en desarrollo web en ADA IT Women y también incorporé conocimientos en Salesforce. Hoy combino desarrollo y diseño para crear experiencias digitales claras, funcionales y estéticamente cuidadas. Trabajo de forma independiente en proyectos web, landing pages y diseño, y sigo capacitándome constantemente. Uno de mis últimos estudios fue en diseño gráfico a través del Gobierno de la Ciudad de Buenos Aires. Fuera de lo profesional, me interesa la cultura asiática, el anime, los videojuegos y los eventos de tecnología, donde busco aprender y conectar con otras personas. También disfruto viajar por Argentina, con el objetivo de conocer todas sus provincias y seguir descubriendo la riqueza natural del país." en="My name is Milagros Belén Lasschar. I was born in 1999 in Isidro Casanova, Buenos Aires, and I am a mid-level web developer with knowledge of UX/UI, Salesforce, graphic design, and generative artificial intelligence. My path has not been linear. After finishing high school with a focus on social communication, journalism, and advertising, I started studying fashion design at the University of Buenos Aires. Although I loved it, I could not continue because of the cost of materials. Later, I found another path in rural tourism, a field connected to things I had always been interested in: weather, flora, fauna, and Argentina’s diversity. That stage taught me to observe, understand context, and pay attention to detail. In 2020, during the pandemic, I had my first approach to programming when I started studying at UTN. Over time, I discovered a new way to design: more logical and structured, but just as creative. I later deepened my web development studies at ADA IT Women and learned Salesforce as well. Today I combine development and design to create clear, functional, carefully crafted digital experiences. I work independently on websites, landing pages, and design projects, while continuing to learn. Outside work, I am interested in Asian culture, anime, video games, and technology events, where I learn and connect with others. I also enjoy traveling around Argentina and discovering the country’s natural richness." /></p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.heading}><TranslatedText es="Filosofía" en="Philosophy" /></h2>
              <p className={styles.paragraph}><TranslatedText es="Vengo de un camino donde aprendí a mirar los detalles. Hoy aplico esa misma forma de observar al diseño y al desarrollo, buscando crear experiencias digitales que se sientan naturales, claras y bien pensadas." en="My path taught me to notice the details. Today I bring that same way of observing to design and development, creating digital experiences that feel natural, clear, and intentional." /></p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.heading}><TranslatedText es="Visión Creativa" en="Creative vision" /></h2>
              <p className={styles.paragraph}><TranslatedText es="Me atraen las interfaces simples, donde cada elemento tiene su lugar. Creo en el valor del espacio, en los detalles y en lo bien pensado. Busco que cada experiencia digital se sienta clara, natural y coherente, sin necesidad de sobrecargar." en="I am drawn to simple interfaces where every element has its place. I believe in the value of space, details, and thoughtful decisions. I want every digital experience to feel clear, natural, and coherent without unnecessary clutter." /></p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className={styles.values}>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}><TranslatedText es="Sensibilidad" en="Sensitivity" /></h3>
            <p className={styles.valueText}><TranslatedText es="Diseñar pensando en cómo se siente usar el producto" en="Designing with the product experience in mind" /></p>
          </div>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}><TranslatedText es="Organización" en="Organization" /></h3>
            <p className={styles.valueText}><TranslatedText es="Cuidado en lo visual y en cada interacción" en="Care in every visual detail and interaction" /></p>
          </div>
          <div className={styles.valueItem}>
            <h3 className={styles.valueTitle}><TranslatedText es="Pensamiento crítico" en="Critical thinking" /></h3>
            <p className={styles.valueText}><TranslatedText es="Analizo decisiones de diseño y desarrollo con criterio" en="I evaluate design and development decisions thoughtfully" /></p>
          </div>
        </section>
      </div>
    </div>
  );
}

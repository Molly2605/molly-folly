import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
/*import LumyChat from "@/components/LumyChat";*/

const portfolioImages = [
  "/images/work/latitud-sur/latitud-sur-preview.png",
  "/images/work/ikigai/ikigai-preview.png",
  "/images/personal/portfolio-img.png",
  "/images/work/maev-ia/maev-ia-preview.png",
];

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/personal/portada-desarrollo-web-1.png"
            alt="portada-desarrollo"
            fill
            priority
            className={styles.image}
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Milagros Belén
            <br />
            <span className={styles.italic}>Lasschar.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Frontend Developer & UX/UI Designer
          </p>
          <div className={styles.cvButtons}>
            <a href="/cv/cv-frontend-milagros-lasschar-ats.pdf" className={styles.cvButton} download="cv-frontend-milagros-lasschar-ats.pdf">
              Descargar CV Frontend
            </a>
            <a href="/cv/cv-graphic-design-milagros-lasschar-ats.pdf" className={styles.cvButton} download="cv-graphic-design-milagros-lasschar-ats.pdf">
              Descargar CV UX/UI
            </a>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className={styles.servicesPreview}>
        <div className={styles.serviceCard}>
          <Link href="/ux-ui" className={styles.serviceLink}>
            <div className={styles.serviceImage}>
              <Image
                src="/images/personal/portada-diseño-1.png"
                alt="portada-desarrollo"
                fill
                priority
                className={styles.image}
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Diseño</h2>
              <p className={styles.serviceDescription}>
                Diseño interfaces digitales con Figma, Adobe Illustrator, Photoshop y CorelDRAW.
                Me enfoco en crear experiencias que se sientan naturales, claras y visualmente cuidadas,
                combinando estética y funcionalidad en cada detalle.
              </p>
              <span className={styles.serviceLinkText}>Ver más →</span>
            </div>
          </Link>
        </div>

        <div className={styles.serviceCard}>
          <Link href="/developer" className={styles.serviceLink}>
            <div className={styles.serviceImage}>
              <Image
                src="/images/personal/portada-desarrollo-web-1.png"
                alt="portada-desarrollo"
                fill
                priority
                className={styles.image}
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>Desarrollo Web</h2>
              <p className={styles.serviceDescription}>
                Desarrollo experiencias digitales modernas con React, Next.js y TypeScript.
                Busco que cada interfaz no solo se vea bien, sino que funcione de forma fluida, clara y eficiente.
                Trabajo con código limpio, responsive y enfocado en performance, accesibilidad y usabilidad real.
              </p>
              <span className={styles.serviceLinkText}>Ver más →</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className={styles.portfolioPreview}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Proyectos seleccionados</h2>
          <Link href="/portfolio" className={styles.viewAll}>
            todos →
          </Link>
        </div>

        <div className={styles.portfolioGrid}>
          {portfolioImages.map((image, index) => (
            <Link
              key={index}
              href="/portfolio"
              className={styles.portfolioItem}
            >
              <div className={styles.portfolioImage}>
                <Image
                  src={image}
                  alt={`Proyecto ${index + 1}`}
                  fill
                  className={styles.image}
                  style={{ objectFit: "cover" }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>
            Si conectaste con lo que hago, me encantaría saber de vos.
          </h2>
          <p className={styles.ctaText}>
            Podés escribirme por cualquier consulta, idea o proyecto en el que creas que puedo aportar.
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Escribime
          </Link>
        </div>
      </section>

      {/* <LumyChat /> */}

    </div>

  );
}

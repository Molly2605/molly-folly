import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
/*import LumyChat from "@/components/LumyChat";*/

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1600"
            alt="Editorial hero image"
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
            Fullstack Developer & UX/UI Designer
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className={styles.servicesPreview}>
        <div className={styles.serviceCard}>
          <Link href="/ux-ui" className={styles.serviceLink}>
            <div className={styles.serviceImage}>
              <Image
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800"
                alt="ux-ui"
                fill
                className={styles.image}
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className={styles.serviceContent}>
              <h2 className={styles.serviceTitle}>UX/UI</h2>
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
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
                alt="Fullstack Developer"
                fill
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
          {[1, 2, 3, 4].map((item) => (
            <Link key={item} href="/portfolio" className={styles.portfolioItem}>
              <div className={styles.portfolioImage}>
                <Image
                  src={`https://images.unsplash.com/photo-${item === 1 ? "1467232004584-a241de8bcf5d" : item === 2 ? "1561070791-2526d30994b5" : item === 3 ? "1467232004584-a241de8bcf5d" : "1498050108023-c5249f4df085"}?w=600`}
                  alt={`Portfolio item ${item}`}
                  fill
                  className={styles.image}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.portfolioOverlay}>
                <h3 className={styles.portfolioTitle}>Proyecto {item}</h3>
                <p className={styles.portfolioCategory}>Brand Identity</p>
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
      

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Si conectaste con lo que hago, me encantaría saber de vos.</h2>
          <p className={styles.ctaText}>
            Podés escribirme por cualquier consulta, idea o proyecto en el que creas que puedo aportar.
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Escribime
          </Link>
        </div>
      </section>
    </div>

  );
}

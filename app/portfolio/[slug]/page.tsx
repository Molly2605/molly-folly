import Image from 'next/image';
import Link from 'next/link';
import styles from './project.module.css';

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <main className={styles.project}>
      <div className={styles.container}>
        
        {/* Back button */}
        <Link
          href="/portfolio"
          className={styles.backButton}
        >
          ← Volver al portfolio
        </Link>

        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.category}>
              Development
            </p>

            <h1 className={styles.title}>
              {params.slug
                .replace(/-/g, ' ')
                .toUpperCase()}
            </h1>

            <p className={styles.description}>
              Proyecto enfocado en una
              experiencia digital moderna,
              responsive y funcional.
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80"
              alt="Hero project image"
              fill
              className={styles.image}
            />
          </div>
        </section>

        {/* Overview */}
        <section className={styles.overview}>
          <div className={styles.sidebar}>
            <div>
              <span>Role</span>
              <p>Frontend Developer</p>
            </div>

            <div>
              <span>Timeline</span>
              <p>2 meses</p>
            </div>

            <div>
              <span>Tools</span>
              <p>
                Next.js
                <br />
                TypeScript
                <br />
                Figma
              </p>
            </div>
          </div>

          <div className={styles.content}>
            <h2>Sobre el proyecto</h2>

            <p>
              Este proyecto fue diseñado
              con el objetivo de crear una
              experiencia intuitiva,
              moderna y optimizada para
              múltiples dispositivos.
            </p>

            <p>
              El enfoque principal estuvo
              en performance, UX y diseño
              responsive.
            </p>
          </div>
        </section>

        {/* Challenge */}
        <section className={styles.section}>
          <h2>El desafío</h2>

          <p>
            El principal reto fue crear una
            experiencia clara y atractiva
            manteniendo buena performance
            y escalabilidad.
          </p>
        </section>

        {/* Process */}
        <section className={styles.section}>
          <h2>Proceso</h2>

          <div className={styles.process}>
            <div>Research</div>
            <div>Wireframes</div>
            <div>UI Design</div>
            <div>Development</div>
          </div>
        </section>

        {/* Gallery */}
        <section className={styles.gallery}>
          <div className={styles.galleryItem}>
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
              alt="Dashboard preview"
              fill
              className={styles.image}
            />
          </div>

          <div className={styles.galleryItem}>
            <Image
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&q=80"
              alt="Mobile preview"
              fill
              className={styles.image}
            />
          </div>

          <div className={styles.galleryItem}>
            <Image
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80"
              alt="Development process"
              fill
              className={styles.image}
            />
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <a href="#">
            Ver proyecto live
          </a>

          <a href="#">
            Github
          </a>
        </section>
      </div>
    </main>
  );
}
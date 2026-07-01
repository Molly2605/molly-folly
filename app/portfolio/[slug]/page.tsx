import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { portfolioItems } from '../data';

import styles from './project.module.css';

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = portfolioItems.find(
    (item) => item.slug === params.slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className={styles.project}>
      <div className={styles.container}>

        <Link
          href="/portfolio"
          className={styles.backButton}
        >
          ← Volver al portfolio
        </Link>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.category}>
              {project.category}
            </p>

            <h1 className={styles.title}>
              {project.title}
            </h1>

            <p className={styles.description}>
              {project.description}
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className={styles.image}
            />
          </div>
        </section>

        <section className={styles.overview}>
          <div className={styles.sidebar}>
            <div>
              <span>Role</span>
              <p>{project.role}</p>
            </div>

            <div>
              <span>Timeline</span>
              <p>{project.timeline}</p>
            </div>

            <div>
              <span>Tools</span>

              <p>
                {project.tools.map(tool => (
                  <span key={tool}>
                    {tool}
                    <br />
                  </span>
                ))}
              </p>
            </div>
          </div>

          <div className={styles.content}>
            <h2>Sobre el proyecto</h2>

            <p>{project.description}</p>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Galería</h2>

          <div className={styles.gallery}>
            {project.gallery.map((image, index) => (
              <div
                key={index}
                className={styles.galleryItem}
              >
                <Image
                  src={image}
                  alt={`${project.title} ${index + 1}`}
                  fill
                  className={styles.image}
                />
              </div>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver proyecto live
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Github
          </a>
        </section>

      </div>
    </main>
  );
}
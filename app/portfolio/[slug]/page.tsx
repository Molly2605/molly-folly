import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { portfolioItems } from '../data';
import styles from './project.module.css';

type ProjectPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return portfolioItems.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = portfolioItems.find((item) => item.slug === params.slug);
  return { title: project?.title ?? 'Proyecto no encontrado', description: project?.description };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = portfolioItems.find((item) => item.slug === params.slug);
  if (!project) notFound();

  const categories = Array.isArray(project.category) ? project.category.join(' · ') : project.category;

  return (
    <main className={styles.project}>
      <div className={styles.container}>
        <Link href="/portfolio" className={styles.backButton}>← Volver al portfolio</Link>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.category}>{categories}</p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.description}>{project.description}</p>
          </div>
          <div className={styles.heroImage}>
            <Image src={project.heroImage} alt={`Vista principal del proyecto ${project.title}`} fill priority sizes="(max-width: 1200px) 100vw, 1200px" className={styles.image} />
          </div>
        </section>

        <section className={styles.overview}>
          <aside className={styles.sidebar} aria-label="Detalles del proyecto">
            <div><span>Rol</span><ul>{project.role.map((role) => <li key={role}>{role}</li>)}</ul></div>
            <div><span>Duración</span><p>{project.timeline}</p></div>
            <div><span>Herramientas</span><ul>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
          </aside>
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
                key={`${image}-${index}`}
                className={`${styles.galleryItem} ${index === project.gallery.length - 1 && project.lastGalleryImageIsBranding !== false ? styles.brandingImage : ''}`}
              >
                <Image src={image} alt={`${project.title}: detalle ${index + 1}`} fill sizes="(max-width: 1200px) 100vw, 1200px" className={styles.image} />
              </div>
            ))}
          </div>
        </section>

        {(project.live || project.github) && (
          <section className={styles.cta} aria-label="Enlaces del proyecto">
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Ver proyecto ↗</a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Ver código ↗</a>}
          </section>
        )}
      </div>
    </main>
  );
}

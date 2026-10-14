import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { portfolioItems } from '../data';
import styles from './project.module.css';
import { TranslatedText } from '@/components/LanguageProvider';
import ProjectCarousel from '@/components/ProjectCarousel';
import HomeReveal from '@/components/HomeReveal';

type ProjectPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return portfolioItems.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = portfolioItems.find((item) => item.slug === params.slug);
  return { title: project?.title ?? 'Project not found', description: project?.descriptionEn ?? project?.description };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = portfolioItems.find((item) => item.slug === params.slug);
  if (!project) notFound();

  const categories = Array.isArray(project.category) ? project.category : [project.category];
  const pageImages = [
    project.hideProjectHeroImage ? undefined : project.heroImage,
    ...project.gallery,
    ...(project.brandManual ?? []),
    ...(project.caseStudy ?? []),
  ].filter((image): image is string => Boolean(image));

  return (
    <HomeReveal images={pageImages}>
      <main className={styles.project}>
      <div className={styles.container}>
        <Link href="/portfolio" className={styles.backButton}>← <TranslatedText es="Volver al portfolio" en="Back to portfolio" /></Link>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.category}>
              {categories.map((category, index) => (
                <span key={category}>
                  {index > 0 && ' · '}
                  <TranslatedText
                    es={category === 'UX/UI' ? 'Diseño' : 'Desarrollo'}
                    en={category === 'UX/UI' ? 'Design' : 'Development'}
                  />
                </span>
              ))}
            </p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.description}><TranslatedText es={project.description} en={project.descriptionEn ?? project.description} /></p>
          </div>
          {!project.hideProjectHeroImage && (
            <div className={styles.heroImage}>
              <Image src={project.heroImage} alt={`Vista principal del proyecto ${project.title}`} fill priority sizes="(max-width: 1200px) 100vw, 1200px" className={styles.image} />
            </div>
          )}
        </section>

        <section className={styles.overview}>
          <aside className={styles.sidebar} aria-label="Project details">
            <div><span><TranslatedText es="Rol" en="Role" /></span><ul>{project.role.map((role) => <li key={role}>{role}</li>)}</ul></div>
            <div><span><TranslatedText es="Duración" en="Timeline" /></span><p>{project.timeline}</p></div>
            <div><span><TranslatedText es="Herramientas" en="Tools" /></span><ul>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
          </aside>
          <div className={styles.content}>
            <h2><TranslatedText es="Sobre el proyecto" en="About the project" /></h2>
            <p><TranslatedText es={project.description} en={project.descriptionEn ?? project.description} /></p>
          </div>
        </section>

        {project.brandManual && (
          <section className={styles.section} aria-labelledby="brand-manual-title">
            <div className={styles.sectionHeader}>
              <p className={styles.eyebrow}>{project.title}</p>
              <h2 id="brand-manual-title"><TranslatedText es="Manual de marca" en="Brand manual" /></h2>
            </div>
            <ProjectCarousel images={project.brandManual} title={project.title} label="Manual de marca" />
          </section>
        )}

        {project.caseStudy && (
          <section className={styles.section} aria-labelledby="case-study-title">
            <div className={styles.sectionHeader}>
              <p className={styles.eyebrow}>UX/UI</p>
              <h2 id="case-study-title"><TranslatedText es="Caso de estudio" en="Case study" /></h2>
            </div>
            <ProjectCarousel images={project.caseStudy} title={project.title} label="Caso de estudio UX/UI" />
          </section>
        )}

        {project.gallery.length > 0 && (
          <section className={styles.section}>
            <h2><TranslatedText es="Galería" en="Gallery" /></h2>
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
        )}

        {(project.live || project.github) && (
          <section className={styles.cta} aria-label="Project links">
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"><TranslatedText es="Ver proyecto" en="View project" /> ↗</a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><TranslatedText es="Ver código" en="View code" /> ↗</a>}
          </section>
        )}
      </div>
      </main>
    </HomeReveal>
  );
}

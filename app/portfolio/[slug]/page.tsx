import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Nunito } from 'next/font/google';
import { getProjectSkillGroups, portfolioItems } from '../data';
import styles from './project.module.css';
import { TranslatedText } from '@/components/LanguageProvider';
import ProjectCarousel from '@/components/ProjectCarousel';
import HomeReveal from '@/components/HomeReveal';

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' });

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolioItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);
  return { title: project?.title ?? 'Project not found', description: project?.descriptionEn ?? project?.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);
  if (!project) notFound();

  const categories = Array.isArray(project.category) ? project.category : [project.category];
  const projectLinks = (
    <>
      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"><TranslatedText es={project.liveLabelEs ?? 'Ver proyecto'} en={project.liveLabelEn ?? 'View project'} /></a>}
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><TranslatedText es="Ver código" en="View code" /></a>}
    </>
  );

  return (
    <HomeReveal>
      <div className={`${styles.project} ${project.galleryLayout === 'two-columns' ? styles.twoColumnGalleryProject : ''} ${project.galleryLayout === 'moca-grid' ? styles.mocaGalleryProject : ''}`}>
      <div className={styles.container}>
        <div className={styles.topBar}>
          <Link href="/portfolio" className={styles.backButton}>← <TranslatedText es="Volver al portfolio" en="Back to portfolio" /></Link>
          {(project.live || project.github) && (
            <nav className={`${styles.cta} ${styles.topCta}`} aria-label="Project links">
              {projectLinks}
            </nav>
          )}
        </div>
        <section className={`${styles.hero} ${project.heroImage ? styles.heroWithImage : ''}`}>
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
            {project.heroImage && (
              <div className={styles.heroRole}>
                <span><TranslatedText es="Rol" en="Role" /></span>
                <ul>{project.role.map((role) => <li key={role}>{role}</li>)}</ul>
              </div>
            )}
          </div>
          {project.heroImage && (
            <div className={styles.heroImage}>
              <Image src={project.heroImage} alt={project.heroImageAlt ?? ''} fill priority sizes="(max-width: 640px) 100vw, (max-width: 1200px) 40vw, 520px" />
            </div>
          )}
        </section>

        {(!project.heroImage || project.timeline || project.tools.length > 0) && <section className={styles.overview}>
          <aside className={styles.sidebar} aria-label="Project details">
            {!project.heroImage && <div><span><TranslatedText es="Rol" en="Role" /></span><ul>{project.role.map((role) => <li key={role}>{role}</li>)}</ul></div>}
            {project.timeline && <div><span><TranslatedText es="Duración" en="Timeline" /></span><p>{project.timeline}</p></div>}
            {project.tools.length > 0 && (
              <section className={styles.skillGroups} aria-label="Project skills">
                {getProjectSkillGroups(project.tools).map((group) => (
                  <div className={styles.skillGroup} key={group.key}>
                    <h3 className={styles.skillGroupTitle}><TranslatedText es={group.titleEs} en={group.titleEn} /></h3>
                    <ul className={styles.skillTags}>
                      {group.skills.map((skill) => <li className={styles.skillTag} key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                ))}
              </section>
            )}
          </aside>
        </section>}

        {project.brandManual && (
          <section className={styles.section} aria-labelledby="brand-manual-title">
            <div className={styles.sectionHeader}>
              <h2 id="brand-manual-title"><TranslatedText es="Manual de marca" en="Brand manual" /></h2>
            </div>
            <ProjectCarousel images={project.brandManual} title={project.title} label="Manual de marca" />
          </section>
        )}

        {project.presentation && (
          <section className={styles.section} aria-labelledby="presentation-title">
            <div className={styles.sectionHeader}>
              <h2 id="presentation-title"><TranslatedText es="Presentación del proyecto" en="Project presentation" /></h2>
            </div>
            <ProjectCarousel images={project.presentation} title={project.title} label="Presentación del proyecto" />
          </section>
        )}

        {project.caseStudy && (
          <section className={styles.section} aria-labelledby="case-study-title">
            <div className={styles.sectionHeader}>
              <h2 id="case-study-title"><TranslatedText es="Caso de estudio" en="Case study" /></h2>
            </div>
            <ProjectCarousel images={project.caseStudy} title={project.title} label="Caso de estudio UX/UI" />
          </section>
        )}

        {project.storySections?.map((section, sectionIndex) => (
          <section className={`${styles.storySection} ${section.layout === 'columns' ? styles.storySectionColumns : ''} ${section.image ? styles.storySectionWithImage : ''}`} key={section.titleEs} aria-labelledby={`project-story-${sectionIndex}`}>
            <h2 id={`project-story-${sectionIndex}`} className={styles.storyTitle}>
              <TranslatedText es={section.titleEs} en={section.titleEn} />
            </h2>
            <div className={`${styles.storyCopy} ${section.layout === 'columns' ? styles.storyCopyColumns : ''} ${section.layout === 'cards' ? styles.storyCopyCards : ''}`}>
              {section.bodyEs.split(/\n\s*\n/).map((paragraph, paragraphIndex) => (
                section.layout === 'cards' ? (
                  <article className={styles.storyCard} key={paragraphIndex}>
                    <span className={styles.storyCardNumber}>{paragraphIndex + 1}</span>
                    <p><TranslatedText es={paragraph} en={section.bodyEn.split(/\n\s*\n/)[paragraphIndex] ?? paragraph} /></p>
                  </article>
                ) : (
                  <p key={paragraphIndex}>
                    <TranslatedText es={paragraph} en={section.bodyEn.split(/\n\s*\n/)[paragraphIndex] ?? paragraph} />
                  </p>
                )
              ))}
            </div>
            {section.image && (
              <div className={styles.storyImage}>
                <Image src={section.image} alt={section.imageAlt ?? ''} fill sizes="(max-width: 640px) 100vw, (max-width: 1200px) 40vw, 420px" />
              </div>
            )}
          </section>
        ))}

        {project.typographySpecimens && (
          <section className={styles.typographySection} aria-labelledby="typography-title">
            <h2 id="typography-title" className={styles.storyTitle}><TranslatedText es="Tipografía" en="Typography" /></h2>
            <div className={styles.typographyGrid}>
              {project.typographySpecimens.map((specimen) => (
                <article className={`${styles.typographyCard} ${specimen.family === 'Nunito' ? `${styles.nunitoTypographyCard} ${nunito.variable}` : styles.puffinTypographyCard}`} key={specimen.family}>
                  <h3>{specimen.family}</h3>
                  <p className={styles.typographyWeight}>{specimen.weight}</p>
                  <div className={`${styles.glyphLines} ${specimen.family === 'Nunito' ? styles.nunitoGlyphLines : styles.puffinGlyphLines}`}>
                    {specimen.lines.map((line, index) => <p key={index}>{line}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {project.gallery.length > 0 && (
          <section className={`${styles.section} ${project.galleryLayout === 'moca-grid' ? styles.mocaGallerySection : ''}`}>
            <h2><TranslatedText es="Identidad visual" en="Visual identity" /></h2>
          <div className={styles.gallery}>
            {project.gallery.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className={`${styles.galleryItem} ${index === project.gallery.length - 1 && project.lastGalleryImageIsBranding !== false ? styles.brandingImage : ''}`}
              >
                <Image
                  src={image}
                  alt={project.galleryAlt?.[index] ?? `${project.title}: detalle ${index + 1}`}
                  fill
                  sizes={project.galleryLayout === 'moca-grid'
                    ? index <= 2
                      ? '(max-width: 640px) 100vw, (max-width: 1200px) 33vw, 400px'
                      : index <= 4
                        ? '(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 600px'
                        : index <= 6
                        ? '(max-width: 640px) 100vw, (max-width: 900px) 100vw, (max-width: 1200px) 83vw, 1000px'
                        : '100vw'
                    : '(max-width: 1200px) 100vw, 1200px'}
                  className={styles.image}
                />
              </div>
            ))}
          </div>
          </section>
        )}

        {(project.live || project.github) && (
          <section className={styles.cta} aria-label="Project links">
            {projectLinks}
          </section>
        )}
      </div>
      </div>
    </HomeReveal>
  );
}

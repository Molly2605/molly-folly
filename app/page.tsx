import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HomeReveal from '@/components/HomeReveal';
import HomeCallToAction from '@/components/HomeCallToAction';
import { TranslatedText } from '@/components/LanguageProvider';
import { blogPosts, getBlogCategory } from './about/blog/data';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: "Milagros Belén Lasschar | Software Developer y Diseñadora UX/UI",
  description:
    "Milagros Belén Lasschar es Software Developer y diseñadora UX/UI, con experiencia como Salesforce CRM Administrator y Salesforce Developer. Especializada en React, Next.js y productos digitales.",
};

const services = [
  {
    href: '/design',
    title: 'Diseño',
    titleEn: 'Design',
    category: '01 / PRODUCTO & UX/UI',
    categoryEn: '01 / PRODUCT & UX/UI',
    tags: [
      { es: 'Diseño UX/UI', en: 'UX/UI Design' },
      { es: 'Sistemas de diseño', en: 'Design systems' },
      { es: 'Branding e identidad', en: 'Branding & identity' },
      { es: 'Prototipado', en: 'Prototyping' },
    ],
    description:
      'Diseño interfaces claras y cuidadas que unen estética, accesibilidad y objetivos de negocio.',
    descriptionEn:
      'I design clear, thoughtful interfaces that bring together aesthetics, accessibility, and business goals.',
  },
  {
    href: '/software-developer',
    title: 'Desarrollo de software',
    titleEn: 'Software development',
    category: '02 / DESARROLLO FRONT-END',
    categoryEn: '02 / FRONT-END DEVELOPMENT',
    tags: [
      { es: 'React & Next.js', en: 'React & Next.js' },
      { es: 'TypeScript', en: 'TypeScript' },
      { es: 'Tailwind CSS', en: 'Tailwind CSS' },
      { es: 'Performance & SEO', en: 'Performance & SEO' },
    ],
    description:
      'Transformo ideas y diseños en experiencias modernas con React, Next.js y TypeScript.',
    descriptionEn:
      'I turn ideas and designs into modern experiences with React, Next.js, and TypeScript.',
  },
];

const projects = [
  { href: '/portfolio/latitud-sur', image: '/images/work/latitud-sur/latitud-sur-preview.png', title: 'LATITUD SUR', category: 'UX/UI · Desarrollo', categoryEn: 'UX/UI · Development' },
  { href: '/portfolio/ikigai', image: '/images/work/ikigai/ikigai-show-preview.png', title: 'IKIGAI', category: 'Branding · UX/UI', categoryEn: 'Branding · UX/UI' },
  { href: '/portfolio/keynova', image: '/images/work/keynova/keynova-preview.png', title: 'KEYNOVA', category: 'Desarrollo web', categoryEn: 'Web development' },
];

const blogTranslations: Record<string, { title: string; excerpt: string }> = {
  'certificado-google-build-dynamic-interfaces-ui-websites': { title: 'Google Certificate: Build Dynamic User Interfaces (UI) for Websites', excerpt: 'On December 8, I completed Google’s Build Dynamic User Interfaces (UI) for Websites certificate, deepening my skills in interface design and user experience.' },
  'certificado-google-ux-design': { title: 'Certification: Google UX Design Foundations', excerpt: 'I completed Google’s Foundations of User Experience (UX) Design certification, strengthening my skills in user research, design thinking, and human-centered design.' },
  'encuentro-openai-agentes-ia-umet': { title: 'Event: OpenAI Build Week', excerpt: 'A day to explore the latest OpenAI developments, connect with the tech community, and keep learning about artificial intelligence.' },
};

export default function Home() {
  return (
    <HomeReveal>
      <div className={styles.home}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroFrame}>
            <Image
              src="/images/personal/gif-leafs-optimized.gif"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 95vw"
              className={styles.heroBackground}
              unoptimized
              aria-hidden="true"
            />
            <div className={styles.heroScrim} aria-hidden="true" />
            <div className={styles.heroContent}>
              <div className={styles.heroCopy}>
                <h1 id="hero-title" className={styles.heroTitle} data-heading="hero">
                  <span className={styles.normalName}>
                    <span className={styles.visuallyHidden}>Milagros Belén Lasschar</span>
                    <Image src="/images/personal/full-name-curive.png" alt="" width={1200} height={600} priority sizes="(max-width: 768px) 88vw, 900px" className={styles.fullName} aria-hidden="true" />
                  </span>
                  <span className={styles.argentinaName}>
                    <span className={styles.nameFirst}>Milagros Belén</span>{' '}
                    <span className={styles.italic}>Lasschar.</span>
                  </span>
                </h1>
                <p className={styles.heroSubtitle}><TranslatedText
                  es="¡Hola! ¡Bienvenida/o! Me llaman Molly.
                 Soy Software Developer y diseñadora UX/UI, con experiencia como Administradora CRM Salesforce y Salesforce Developer.

Además de mi trabajo profesional, acá comparto proyectos, aprendizajes, ideas y cosas que voy creando o ayudando a resolver para diferentes personas en el día a día."
                  en="Hi! Welcome! They call me Molly.

I'm a Software Developer and UX/UI Designer, with experience as a Salesforce CRM Administrator and Salesforce Developer.

Besides my professional work, I share projects, things I'm learning, ideas, and things I create or help different people solve in my day-to-day life."
                /></p>
                <div className={styles.heroActions}>
                  <Link href="/portfolio" className={styles.primaryButton}><TranslatedText es="Explorar proyectos" en="Explore projects" /></Link>
                  <Link href="/contact" className={styles.textButton}><TranslatedText es="Hablemos" en="Let’s talk" /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.editorialShowcase} aria-label="Proyectos y blog / Projects and blog" data-scroll-reveal>
          <div className={styles.projectPanel}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 id="selected-projects" className={styles.sectionTitle}><TranslatedText es="Proyectos seleccionados" en="Selected projects" /></h2>
                <p className={styles.projectsIntro}><TranslatedText es="Una selección de proyectos y diseños donde las ideas cobran vida, combinando creatividad, estrategia y atención al detalle para crear experiencias visuales con identidad propia." en="A selection of projects and designs where ideas come to life, combining creativity, strategy, and attention to detail to create visual experiences with a distinctive identity." /></p>
              </div>
              <Link href="/portfolio" className={styles.viewAll}><TranslatedText es="Ver todos" en="View all" /></Link>
            </div>
            <div className={styles.portfolioGrid}>
              {projects.map((project) => (
                <Link key={project.href} href={project.href} className={styles.portfolioItem}>
                  <div className={styles.portfolioImage}>
                    <Image src={project.image} alt={`Project ${project.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                    <div className={styles.portfolioOverlay}><h3 className={styles.portfolioTitle}>{project.title}</h3></div>
                  </div>
                  <div className={styles.projectCaption}>
                    <h3 className={styles.projectName}>{project.title}</h3>
                    <p className={styles.portfolioCategory}><TranslatedText es={project.category} en={project.categoryEn} /></p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.blogPanel}>
            <div className={styles.blogVisual} aria-hidden="true">
              <Image src="/images/personal/pink-flowers.png" alt="" fill sizes="(max-width: 768px) 100vw, 42vw" className={styles.image} />
            </div>
            <div className={styles.blogContent}>
              <div className={styles.sectionHeader}>
                <div>
                  <h2 id="blog-title" className={styles.sectionTitle}><TranslatedText es="Blog" en="Blog" /></h2>
                  <p className={styles.blogIntro}><TranslatedText es="Ideas, procesos y aprendizajes sobre diseño, desarrollo web y la vida de una creadora digital." en="Ideas, processes, and learnings about design, web development, and life as a digital creator." /></p>
                </div>
                <Link href="/blog" className={styles.viewAll}><TranslatedText es="Ver blog" en="View blog" /></Link>
              </div>
              <div className={styles.blogGrid}>
                {blogPosts.slice(0, 2).map((post, index) => {
                  const category = getBlogCategory(post);
                  return (
                    <Fragment key={post.slug}>
                      {index > 0 && <hr className={styles.blogDivider} aria-hidden="true" />}
                      <Link href={`/blog/${post.slug}`} className={styles.blogPost}>
                        <span className={styles.blogTag} data-category={category}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
                        <p className={styles.blogDate}>{post.date}</p><h3><TranslatedText es={post.title} en={blogTranslations[post.slug]?.title ?? post.title} /></h3><p><TranslatedText es={post.excerpt} en={blogTranslations[post.slug]?.excerpt ?? post.excerpt} /></p><span className={styles.readArticle}><TranslatedText es="Leer artículo" en="Read article" /></span>
                      </Link>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section className={styles.servicesPreview} aria-label="¿Qué hago? / What I do" data-scroll-reveal>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}><TranslatedText es="¿Qué hago?" en="What I do" /></h2>
              <p className={styles.servicesIntro}>
                <TranslatedText
                  es="Trabajo en equipos de producto y tecnología, combinando diseño UX/UI y desarrollo de software para crear experiencias digitales."
                  en="I work with product and technology teams, combining UX/UI design and software development to build digital experiences."
                />
              </p>
            </div>
          </div>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.href} data-scroll-reveal>
              <Link href={service.href} className={styles.serviceLink}>
                <div className={styles.serviceContent}>
                  <span className={styles.serviceEyebrow}>
                    <span className={styles.serviceIcon} aria-hidden="true">{service.href === '/design' ? '✳' : '</>'}</span>
                    <TranslatedText es={service.category} en={service.categoryEn} />
                  </span>
                  <h2 className={styles.serviceTitle} data-heading="script-title"><TranslatedText es={service.title} en={service.titleEn} /></h2>
                  <p className={styles.serviceDescription}><TranslatedText es={service.description} en={service.descriptionEn} /></p>
                  <ul className={styles.serviceTags} aria-label="Áreas y tecnologías">
                    {service.tags.map((tag) => <li className={styles.serviceTag} key={tag.es}><TranslatedText es={tag.es} en={tag.en} /></li>)}
                  </ul>
                  <span className={styles.serviceLinkText}><TranslatedText es="Conocer más" en="Learn more" /><span aria-hidden="true"> →</span></span>
                </div>
              </Link>
            </article>
          ))}
        </section>

        <HomeCallToAction />
      </div>
    </HomeReveal>
  );
}

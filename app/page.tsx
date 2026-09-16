import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomeReveal from '@/components/HomeReveal';
import { TranslatedText } from '@/components/LanguageProvider';
import { blogPosts, getBlogCategory } from './about/blog/data';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Desarrolladora web y UX/UI Designer',
  description: 'Milagros Belén Lasschar diseña y desarrolla experiencias digitales claras, rápidas y accesibles.',
};

const services = [
  { href: '/ux-ui', image: '/images/personal/portada-diseño-ux.png', title: 'Diseño UX/UI', titleEn: 'UX/UI Design', description: 'Diseño interfaces claras y cuidadas que unen estética, accesibilidad y objetivos de negocio.', descriptionEn: 'I design clear, thoughtful interfaces that bring together aesthetics, accessibility, and business goals.' },
  { href: '/developer', image: '/images/personal/portada-programacion-front.png', title: 'Desarrollo web', titleEn: 'Web development', description: 'Transformo ideas y diseños en experiencias modernas con React, Next.js y TypeScript.', descriptionEn: 'I turn ideas and designs into modern experiences with React, Next.js, and TypeScript.' },
];

const projects = [
  { href: '/portfolio/latitud-sur', image: '/images/work/latitud-sur/latitud-sur-preview.png', title: 'Latitud Sur', category: 'UX/UI · Desarrollo', categoryEn: 'UX/UI · Development' },
  { href: '/portfolio/ikigai', image: '/images/work/ikigai/ikigai-preview.png', title: 'Ikigai', category: 'Branding · UX/UI' },
  { href: '/portfolio/mi-primer-portfolio-web', image: '/images/personal/portfolio-img.png', title: 'Portfolio 2023', category: 'Diseño · Desarrollo', categoryEn: 'Design · Development' },
  { href: '/portfolio/keynova', image: '/images/work/keynova/keynova-preview.png', title: 'Keynova', category: 'Desarrollo web', categoryEn: 'Web development' },
];

const blogTranslations: Record<string, { title: string; excerpt: string }> = {
  'certificado-google-ux-design': { title: 'Certification: Google UX Design Foundations', excerpt: 'I completed Google’s Foundations of User Experience (UX) Design certification, strengthening my skills in user research, design thinking, and human-centered design.' },
  'encuentro-openai-agentes-ia-umet': { title: 'Event: OpenAI Build Week', excerpt: 'A day to explore the latest OpenAI developments, connect with the tech community, and keep learning about artificial intelligence.' },
};

const homeImages = [...services.map(({ image }) => image), ...projects.map(({ image }) => image)];

export default function Home() {
  return (
    <HomeReveal images={homeImages}>
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><TranslatedText es="Diseñadora gráfica UX/UI · Software Developer" en="UX/UI Graphic Designer · Software Developer" /></p>
            <h1 id="hero-title" className={styles.heroTitle}><span className={styles.nameFirst}>Milagros Belén</span> <span className={styles.italic}>Lasschar.</span></h1>
            <p className={styles.heroSubtitle}><TranslatedText es="Soy Milagros Lasschar. Diseño y desarrollo experiencias digitales claras, memorables y pensadas para crecer." en="I’m Milagros Lasschar. I design and develop clear, memorable digital experiences built to grow." /></p>
            <div className={styles.heroActions}>
              <Link href="/portfolio" className={styles.primaryButton}><TranslatedText es="Explorar proyectos" en="Explore projects" /> <span aria-hidden="true">↗</span></Link>
              <Link href="/contact" className={styles.textButton}><TranslatedText es="Hablemos" en="Let’s talk" /> <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.servicesPreview} aria-label="Servicios / Services">
        {services.map((service) => (
          <article className={styles.serviceCard} key={service.href}>
            <Link href={service.href} className={styles.serviceLink}>
              <div className={styles.serviceImage}><Image src={service.image} alt="" fill sizes="(max-width: 968px) 100vw, 50vw" className={styles.image} /></div>
              <div className={styles.serviceContent}>
                <p className={styles.eyebrow}><TranslatedText es="Servicios" en="Services" /></p>
                <h2 className={styles.serviceTitle}><TranslatedText es={service.title} en={service.titleEn} /></h2>
                <p className={styles.serviceDescription}><TranslatedText es={service.description} en={service.descriptionEn} /></p>
                <span className={styles.serviceLinkText}><TranslatedText es="Conocer más" en="Learn more" /> <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <section className={styles.portfolioPreview} aria-labelledby="selected-projects">
        <div className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>Portfolio</p><h2 id="selected-projects" className={styles.sectionTitle}><TranslatedText es="Proyectos seleccionados" en="Selected projects" /></h2></div>
          <Link href="/portfolio" className={styles.viewAll}><TranslatedText es="Ver todos" en="View all" /> <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.portfolioGrid}>
          {projects.map((project) => (
            <Link key={project.href} href={project.href} className={styles.portfolioItem}>
              <div className={styles.portfolioImage}><Image src={project.image} alt={`Project ${project.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} /></div>
              <div className={styles.portfolioOverlay}><h3 className={styles.portfolioTitle}>{project.title}</h3><p className={styles.portfolioCategory}><TranslatedText es={project.category} en={project.categoryEn ?? project.category} /></p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.blogPreview} aria-labelledby="blog-title">
        <div className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>Blog</p><h2 id="blog-title" className={styles.sectionTitle}><TranslatedText es="Eventos, formación y más" en="Events, learning, and more" /></h2></div>
          <Link href="/about/blog" className={styles.viewAll}><TranslatedText es="Ver blog" en="View blog" /> <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.blogGrid}>
          {blogPosts.slice(0, 2).map((post) => {
            const category = getBlogCategory(post);
            return (
            <Link key={post.slug} href={`/about/blog/${post.slug}`} className={styles.blogPost}>
              <span className={styles.blogTag} data-category={category}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
              <p className={styles.blogDate}>{post.date}</p><h3><TranslatedText es={post.title} en={blogTranslations[post.slug]?.title ?? post.title} /></h3><p><TranslatedText es={post.excerpt} en={blogTranslations[post.slug]?.excerpt ?? post.excerpt} /></p><span><TranslatedText es="Leer artículo" en="Read article" /> <span aria-hidden="true">→</span></span>
            </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="contact-heading">
        <div className={styles.ctaContent}>
          <p className={styles.ctaEyebrow}><TranslatedText es="¿Tenés un desafío?" en="Have a challenge?" /></p>
          <h2 id="contact-heading" className={styles.ctaTitle}><TranslatedText es="Hablemos de tu próximo proyecto." en="Let’s talk about your next project." /></h2>
          <p className={styles.ctaText}><TranslatedText es="Estoy disponible para oportunidades de desarrollo web, UX/UI y colaboraciones freelance." en="I’m available for web development, UX/UI, and freelance collaboration opportunities." /></p>
          <Link href="/contact" className={styles.ctaButton}><TranslatedText es="Contactarme" en="Contact me" /></Link>
        </div>
      </section>
    </div>
    </HomeReveal>
  );
}

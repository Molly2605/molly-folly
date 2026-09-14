import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomeReveal from '@/components/HomeReveal';
import { blogPosts, getBlogCategory } from './about/blog/data';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Desarrolladora web y UX/UI Designer',
  description: 'Milagros Belén Lasschar diseña y desarrolla experiencias digitales claras, rápidas y accesibles.',
};

const services = [
  { href: '/ux-ui', image: '/images/personal/portada-diseño-ux.png', title: 'Diseño UX/UI', description: 'Diseño interfaces claras y cuidadas que unen estética, accesibilidad y objetivos de negocio.' },
  { href: '/developer', image: '/images/personal/portada-programacion-front.png', title: 'Desarrollo web', description: 'Transformo ideas y diseños en experiencias modernas con React, Next.js y TypeScript.' },
];

const projects = [
  { href: '/portfolio/latitud-sur', image: '/images/work/latitud-sur/latitud-sur-preview.png', title: 'Latitud Sur', category: 'UX/UI · Desarrollo' },
  { href: '/portfolio/ikigai', image: '/images/work/ikigai/ikigai-preview.png', title: 'Ikigai', category: 'Branding · UX/UI' },
  { href: '/portfolio/mi-primer-portfolio-web', image: '/images/personal/portfolio-img.png', title: 'Portfolio 2023', category: 'Diseño · Desarrollo' },
  { href: '/portfolio/keynova', image: '/images/work/keynova/keynova-preview.png', title: 'Keynova', category: 'Desarrollo web' },
];

const homeImages = [...services.map(({ image }) => image), ...projects.map(({ image }) => image)];

export default function Home() {
  return (
    <HomeReveal images={homeImages}>
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Diseñadora gráfica UX/UI · Software Developer</p>
            <h1 id="hero-title" className={styles.heroTitle}><span className={styles.nameFirst}>Milagros Belén</span> <span className={styles.italic}>Lasschar.</span></h1>
            <p className={styles.heroSubtitle}>Soy Milagros Lasschar. Diseño y desarrollo experiencias digitales claras, memorables y pensadas para crecer.</p>
            <div className={styles.heroActions}>
              <Link href="/portfolio" className={styles.primaryButton}>Explorar proyectos <span aria-hidden="true">↗</span></Link>
              <Link href="/contact" className={styles.textButton}>Hablemos <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.servicesPreview} aria-label="Servicios">
        {services.map((service) => (
          <article className={styles.serviceCard} key={service.href}>
            <Link href={service.href} className={styles.serviceLink}>
              <div className={styles.serviceImage}><Image src={service.image} alt="" fill sizes="(max-width: 968px) 100vw, 50vw" className={styles.image} /></div>
              <div className={styles.serviceContent}>
                <p className={styles.eyebrow}>Servicios</p>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDescription}>{service.description}</p>
                <span className={styles.serviceLinkText}>Conocer más <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <section className={styles.portfolioPreview} aria-labelledby="selected-projects">
        <div className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>Portfolio</p><h2 id="selected-projects" className={styles.sectionTitle}>Proyectos seleccionados</h2></div>
          <Link href="/portfolio" className={styles.viewAll}>Ver todos <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.portfolioGrid}>
          {projects.map((project) => (
            <Link key={project.href} href={project.href} className={styles.portfolioItem}>
              <div className={styles.portfolioImage}><Image src={project.image} alt={`Proyecto ${project.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} /></div>
              <div className={styles.portfolioOverlay}><h3 className={styles.portfolioTitle}>{project.title}</h3><p className={styles.portfolioCategory}>{project.category}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.blogPreview} aria-labelledby="blog-title">
        <div className={styles.sectionHeader}>
          <div><p className={styles.eyebrow}>Blog</p><h2 id="blog-title" className={styles.sectionTitle}>Eventos, formación y más</h2></div>
          <Link href="/about/blog" className={styles.viewAll}>Ver blog <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.blogGrid}>
          {blogPosts.slice(0, 2).map((post) => {
            const category = getBlogCategory(post);
            return (
            <Link key={post.slug} href={`/about/blog/${post.slug}`} className={styles.blogPost}>
              <span className={styles.blogTag} data-category={category}>{category}</span>
              <p className={styles.blogDate}>{post.date}</p><h3>{post.title}</h3><p>{post.excerpt}</p><span>Leer artículo <span aria-hidden="true">→</span></span>
            </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="contact-heading">
        <div className={styles.ctaContent}>
          <p className={styles.ctaEyebrow}>¿Tenés un desafío?</p>
          <h2 id="contact-heading" className={styles.ctaTitle}>Hablemos de tu próximo proyecto.</h2>
          <p className={styles.ctaText}>Estoy disponible para oportunidades de desarrollo web, UX/UI y colaboraciones freelance.</p>
          <Link href="/contact" className={styles.ctaButton}>Contactarme</Link>
        </div>
      </section>
    </div>
    </HomeReveal>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomeReveal from '@/components/HomeReveal';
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
    image: '/images/personal/portada-disign-graphic.png',
    hoverImage: '/images/personal/hover-portada-design.jpg',
    title: 'Diseño',
    titleEn: 'Design',
    description:
      'Diseño interfaces claras y cuidadas que unen estética, accesibilidad y objetivos de negocio.',
    descriptionEn:
      'I design clear, thoughtful interfaces that bring together aesthetics, accessibility, and business goals.',
  },
  {
    href: '/software-developer',
    image: '/images/personal/portada-software-dev.png',
    hoverImage: '/images/personal/hover-portada-dev.jpg',
    title: 'Software development',
    titleEn: 'Software development',
    description:
      'Transformo ideas y diseños en experiencias modernas con React, Next.js y TypeScript.',
    descriptionEn:
      'I turn ideas and designs into modern experiences with React, Next.js, and TypeScript.',
  },
];

const projects = [
  { href: '/portfolio/latitud-sur', image: '/images/work/latitud-sur/latitud-sur-preview.png', title: 'LATITUD SUR', category: 'UX/UI · Desarrollo', categoryEn: 'UX/UI · Development' },
  { href: '/portfolio/ikigai', image: '/images/work/ikigai/ikigai-show-preview.png', title: 'IKIGAI', category: 'Branding · UX/UI' },
  { href: '/portfolio/keynova', image: '/images/work/keynova/keynova-preview.png', title: 'KEYNOVA', category: 'Desarrollo web', categoryEn: 'Web development' },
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
        <section className={styles.hero} aria-labelledby="hero-title" data-scroll-reveal>
          <div className={styles.heroGlow} aria-hidden="true" />
          <Image
            src="/images/personal/holographic-whale.svg"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 70vw"
            className={styles.marineVisual}
            aria-hidden="true"
          />
          <div className={styles.heroContent}>
            <div className={styles.heroCopy}>
              <h1 id="hero-title" className={styles.heroTitle} data-heading="hero">
                <span className={styles.normalName}>
                  <span className={styles.nameLine}>
                    <span className={styles.nameMilagros}>Milagros</span>
                    <span className={styles.nameBelén}>Belén</span>
                  </span>
                  <span className={styles.nameSurnameRow}>
                    <span className={styles.nameLasschar}><span className={styles.nameInitial}>L</span><span className={styles.nameAsschar}>asschar.</span></span>
                  </span>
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
        </section>

        <section className={styles.servicesPreview} aria-label="¿Qué hago? / What I do" data-scroll-reveal>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle} data-heading="script-title"><TranslatedText es="¿Qué hago?" en="What I do" /></h2>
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
                <div className={styles.serviceImage}>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 968px) 100vw, 50vw"
                    className={`${styles.image} ${styles.imageDefault}`}
                  />

                  <Image
                    src={service.hoverImage}
                    alt=""
                    fill
                    sizes="(max-width: 968px) 100vw, 50vw"
                    className={`${styles.image} ${styles.imageHover}`}
                    aria-hidden="true"
                  />
                </div>
                <div className={styles.serviceContent}>
                  <h2 className={styles.serviceTitle} data-heading="script-title"><TranslatedText es={service.title} en={service.titleEn} /></h2>
                  <p className={styles.serviceDescription}><TranslatedText es={service.description} en={service.descriptionEn} /></p>
                  <span className={styles.serviceLinkText}><TranslatedText es="Conocer más" en="Learn more" /> <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </article>
          ))}
        </section>

        <section className={styles.portfolioPreview} aria-labelledby="selected-projects" data-scroll-reveal>
          <div className={styles.sectionHeader}>
            <div><h2 id="selected-projects" className={styles.sectionTitle} data-heading="script-title"><TranslatedText es="Proyectos seleccionados" en="Selected projects" /></h2></div>
            <Link href="/portfolio" className={styles.viewAll}><TranslatedText es="Ver todos" en="View all" /> <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.portfolioGrid}>
            {projects.map((project) => (
              <Link key={project.href} href={project.href} className={styles.portfolioItem}>
                <div className={styles.portfolioImage}>
                  <Image src={project.image} alt={`Project ${project.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                  <div className={styles.portfolioOverlay}><h3 className={styles.portfolioTitle}>{project.title}</h3></div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.blogPreview} aria-labelledby="blog-title" data-scroll-reveal>
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="blog-title" className={styles.sectionTitle} data-heading="script-title"><TranslatedText es="Blog" en="Blog" /></h2>
              <p className={styles.blogIntro}><TranslatedText es="Un espacio donde comparto eventos, mi recorrido profesional y todo lo que voy aprendiendo en el camino." en="A space where I share events, my professional journey, and everything I learn along the way." /></p>
            </div>
            <Link href="/blog" className={styles.viewAll}><TranslatedText es="Ver blog" en="View blog" /> <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.blogGrid}>
            {blogPosts.slice(0, 2).map((post) => {
              const category = getBlogCategory(post);
              return (
                <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.blogPost}>
                  <span className={styles.blogTag} data-category={category}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
                  <p className={styles.blogDate}>{post.date}</p><h3><TranslatedText es={post.title} en={blogTranslations[post.slug]?.title ?? post.title} /></h3><p><TranslatedText es={post.excerpt} en={blogTranslations[post.slug]?.excerpt ?? post.excerpt} /></p><span className={styles.readArticle}><TranslatedText es="Leer artículo" en="Read article" /> <span aria-hidden="true">→</span></span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="contact-heading" data-scroll-reveal>
          <div className={styles.ctaContent}>
            <p className={styles.ctaEyebrow}><TranslatedText es="¿Buscás sumar talento a tu equipo?" en="Are you looking to grow your team?" /></p>
            <h2 id="contact-heading" className={styles.ctaTitle}><TranslatedText es="Me interesa crecer junto a equipos de tecnología." en="I’m looking to grow with technology teams." /></h2>
            <p className={styles.ctaText}><TranslatedText es="Estoy abierta a oportunidades laborales en desarrollo de software, diseño UX/UI y productos digitales." en="I’m open to employment opportunities in software development, UX/UI design, and digital products." /></p>
            <Link href="/contact" className={styles.ctaButton}><TranslatedText es="Contactarme" en="Contact me" /></Link>
          </div>
        </section>
      </div>
    </HomeReveal>
  );
}

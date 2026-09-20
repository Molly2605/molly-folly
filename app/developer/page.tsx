
import type { Metadata } from 'next';

import ServicePage, {
  type ServicePageContent,
} from '@/components/ServicePage';

// SEO específico de la página /developer
export const metadata: Metadata = {
  title: {
    absolute: 'Software Developer | Milagros Belén Lasschar',
  },
  description:
    'Conocé mi experiencia como Software Developer con React, Next.js y TypeScript, desarrollo de productos digitales, APIs y automatización.',
};

const content: ServicePageContent = {
  title: 'Desarrollo web',
  titleEn: 'Web development',

  subtitle:
    'Experiencias de desarrollo web modernas, accesibles y rápidas con React, Next.js y TypeScript.',

  subtitleEn:
    'Modern, accessible, fast web experiences with React, Next.js, and TypeScript.',

  heroImage: '/images/personal/portada-programacion-front.png',

  introduction:
    'Transformo ideas y diseños en productos digitales claros, funcionales y mantenibles. Cuido el rendimiento, la accesibilidad y los detalles que hacen que una interfaz se sienta sólida.',

  introductionEn:
    'I turn ideas and designs into clear, functional, maintainable digital products. I care about performance, accessibility, and the details that make an interface feel solid.',

  services: [
    {
      title: 'Sitios web',
      titleEn: 'Websites',
      description:
        'Sitios responsivos y optimizados para marcas, emprendimientos y portfolios.',
      descriptionEn:
        'Responsive, optimized websites for brands, businesses, and portfolios.',
      note: 'Ideal para una presencia online profesional.',
      noteEn: 'Ideal for a professional online presence.',
    },

    {
      title: 'Landing pages',
      description:
        'Páginas enfocadas en un objetivo concreto, con jerarquía visual y conversiones en mente.',
      descriptionEn:
        'Pages focused on a specific goal, with visual hierarchy and conversion in mind.',
      note: 'Ideal para campañas y lanzamientos.',
      noteEn: 'Ideal for campaigns and launches.',
    },

    {
      title: 'Desarrollo web a medida',
      titleEn: 'Custom web development',
      description:
        'Interfaces personalizadas con React y Next.js, listas para escalar junto a tu producto.',
      descriptionEn:
        'Custom React and Next.js interfaces ready to scale with your product.',
      note: 'Ideal para startups y aplicaciones web.',
      noteEn: 'Ideal for startups and web applications.',
    },

    {
      title: 'Mejoras continuas',
      titleEn: 'Continuous improvements',
      description:
        'Corrección de bugs, nuevas secciones y mejoras de experiencia, rendimiento o accesibilidad.',
      descriptionEn:
        'Bug fixes, new sections, and experience, performance, or accessibility improvements.',
      note: 'Ideal para productos en producción.',
      noteEn: 'Ideal for products in production.',
    },
  ],

  capabilities: [
    {
      title: 'React y Next.js',
      description:
        'Componentes reutilizables y renderizado eficiente para una web veloz y encontrable.',
      descriptionEn:
        'Reusable components and efficient rendering for a fast, discoverable web.',
    },

    {
      title: 'TypeScript',
      description:
        'Tipado estático para código más seguro, mantenible y escalable.',
      descriptionEn:
        'Static typing for safer, more maintainable, scalable code.',
    },

    {
      title: 'CSS moderno',
      titleEn: 'Modern CSS',
      description:
        'Interfaces responsive y consistentes con CSS Modules y sistemas de diseño.',
      descriptionEn:
        'Responsive, consistent interfaces with CSS Modules and design systems.',
    },

    {
      title: 'UX/UI',
      description:
        'Decisiones de implementación que respetan a las personas y los objetivos del producto.',
      descriptionEn:
        'Implementation decisions that respect people and product goals.',
    },
  ],

  showcaseImage: '/images/work/latitud-sur/latitud-sur-show-2.png',

  showcaseAlt: 'Interfaz desarrollada para Latitud Sur',

  showcaseAltEn: 'Interface developed for Latitud Sur',

  outcomes: [
    {
      title: 'Interfaces claras',
      titleEn: 'Clear interfaces',
      description:
        'Flujos simples y responsivos que se sienten naturales.',
      descriptionEn:
        'Simple, responsive flows that feel natural.',
    },

    {
      title: 'Código mantenible',
      titleEn: 'Maintainable code',
      description:
        'Estructura ordenada, reusable y lista para evolucionar.',
      descriptionEn:
        'An organized, reusable structure ready to evolve.',
    },

    {
      title: 'Rendimiento real',
      titleEn: 'Real performance',
      description:
        'Foco en accesibilidad, SEO y velocidad de carga.',
      descriptionEn:
        'A focus on accessibility, SEO, and loading speed.',
    },
  ],
};

export default function Developer() {
  return <ServicePage content={content} />;
}
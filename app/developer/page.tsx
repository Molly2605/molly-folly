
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
  title: 'Software Development',
  titleEn: 'Software Development',

  subtitle:
    'Desarrollo de productos y soluciones digitales con React, Next.js y TypeScript, combinando rendimiento, accesibilidad y una experiencia de usuario cuidada.',

  subtitleEn:
    'Software development for digital products and solutions with React, Next.js, and TypeScript, combining performance, accessibility, and thoughtful user experience.',

  heroImage: '/images/personal/portada-programacion-front.png',

  introduction:
    'Como Software Developer, desarrollo productos y soluciones digitales con React, Next.js y TypeScript. Trabajo desde los requerimientos hasta la implementación de interfaces, integración con APIs, testing y mejora continua, cuidando la accesibilidad, el rendimiento y la experiencia de usuario.',

  introductionEn:
    'As a Software Developer, I build digital products and solutions with React, Next.js, and TypeScript. I work from requirements through interface implementation, API integration, testing, and continuous improvement, with a focus on accessibility, performance, and user experience.',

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
      title: 'Desarrollo de software a medida',
      titleEn: 'Custom software development',
      description:
        'Desarrollo interfaces y soluciones personalizadas con React, Next.js y TypeScript, pensadas para evolucionar junto al producto.',
      descriptionEn:
        'I build custom interfaces and software solutions with React, Next.js, and TypeScript, designed to evolve with the product.',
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
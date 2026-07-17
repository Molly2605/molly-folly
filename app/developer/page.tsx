import ServicePage, { type ServicePageContent } from '@/components/ServicePage';

const content: ServicePageContent = {
  title: 'Desarrollo web',
  subtitle: 'Experiencias de desarrollo web modernas, accesibles y rápidas con React, Next.js y TypeScript.',
  heroImage: '/images/personal/portada-programacion-front.png',
  introduction: 'Transformo ideas y diseños en productos digitales claros, funcionales y mantenibles. Cuido el rendimiento, la accesibilidad y los detalles que hacen que una interfaz se sienta sólida.',
  services: [
    { title: 'Sitios web', description: 'Sitios responsivos y optimizados para marcas, emprendimientos y portfolios.', note: 'Ideal para una presencia online profesional.' },
    { title: 'Landing pages', description: 'Páginas enfocadas en un objetivo concreto, con jerarquía visual y conversiones en mente.', note: 'Ideal para campañas y lanzamientos.' },
    { title: 'Desarrollo web a medida', description: 'Interfaces personalizadas con React y Next.js, listas para escalar junto a tu producto.', note: 'Ideal para startups y aplicaciones web.' },
    { title: 'Mejoras continuas', description: 'Corrección de bugs, nuevas secciones y mejoras de experiencia, rendimiento o accesibilidad.', note: 'Ideal para productos en producción.' },
  ],
  capabilities: [
    { title: 'React y Next.js', description: 'Componentes reutilizables y renderizado eficiente para una web veloz y encontrable.' },
    { title: 'TypeScript', description: 'Tipado estático para código más seguro, mantenible y escalable.' },
    { title: 'CSS moderno', description: 'Interfaces responsive y consistentes con CSS Modules y sistemas de diseño.' },
    { title: 'UX/UI', description: 'Decisiones de implementación que respetan a las personas y los objetivos del producto.' },
  ],
  showcaseImage: '/images/work/latitud-sur/latitud-sur-show-2.png',
  showcaseAlt: 'Interfaz desarrollada para Latitud Sur',
  outcomes: [
    { title: 'Interfaces claras', description: 'Flujos simples y responsivos que se sienten naturales.' },
    { title: 'Código mantenible', description: 'Estructura ordenada, reusable y lista para evolucionar.' },
    { title: 'Rendimiento real', description: 'Foco en accesibilidad, SEO y velocidad de carga.' },
  ],
};

export default function Developer() { return <ServicePage content={content} />; }

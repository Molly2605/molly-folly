import type { Metadata } from 'next';
import ServicePage, { type ServicePageContent } from '@/components/ServicePage';

export const metadata: Metadata = {
  title: 'Diseño',
  alternates: { canonical: '/diseno' },
};

const content: ServicePageContent = {
  variant: 'design',
  title: 'Diseño',
  titleEn: 'Design',
  subtitle: '',
  subtitleEn: '',
  heroImage: '/images/personal/portada-disign-graphic.png',
  heroImageNormal: '/images/personal/gif-pink-flowers-optimized.gif',
  introduction: 'El diseño no es solo cómo se ve: es cómo funciona y cómo se siente. Creo sistemas visuales e interfaces con propósito, accesibles y fáciles de usar.',
  introductionEn: 'Design is not only how something looks: it is how it works and feels. I create purposeful, accessible, easy-to-use visual systems and interfaces.',
  services: [
    { title: 'Branding y rebranding', titleEn: 'Branding and rebranding', description: 'Identidades coherentes y memorables, preparadas para crecer con cada marca.', descriptionEn: 'Coherent, memorable identities ready to grow with each brand.' },
    { title: 'Naming', description: 'Nombres estratégicos, originales y fáciles de recordar, alineados con cada objetivo.', descriptionEn: 'Strategic, original, memorable names aligned with each goal.' },
    { title: 'Packaging', description: 'Envases que expresan el valor de un producto desde el primer contacto.', descriptionEn: 'Packaging that expresses a product’s value from the first contact.' },
    { title: 'Ilustración', titleEn: 'Illustration', description: 'Piezas originales para aportar una voz visual distintiva a cada proyecto.', descriptionEn: 'Original pieces that give each project a distinctive visual voice.' },
  ],
  showcaseImage: '/images/work/ikigai/ikigai-manual-marca-11.png',
  showcaseAlt: 'Trabajo de identidad visual para Ikigai',
  showcaseAltEn: 'Visual identity work for Ikigai',
  outcomes: [
    { title: 'Claridad', description: 'Navegación simple y decisiones que se entienden con facilidad.', descriptionEn: 'Simple navigation and decisions that are easy to understand.' },
    { title: 'Coherencia', titleEn: 'Consistency', description: 'Un sistema visual donde cada elemento cumple una función.', descriptionEn: 'A visual system where every element serves a purpose.' },
    { title: 'Funcionalidad', titleEn: 'Functionality', description: 'Soluciones que se ven bien y funcionan en situaciones reales.', descriptionEn: 'Solutions that look good and work in real situations.' },
  ],
};

export default function DesignPage() {
  return <ServicePage content={content} />;
}

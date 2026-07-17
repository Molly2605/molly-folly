import ServicePage, { type ServicePageContent } from '@/components/ServicePage';

const content: ServicePageContent = {
  title: 'Diseño UX/UI',
  subtitle: 'Interfaces digitales claras, intuitivas y centradas en las personas.',
  heroImage: '/images/personal/portada-diseño-ux.png',
  introduction: 'El diseño no es solo cómo se ve: es cómo funciona y cómo se siente. Creo sistemas visuales e interfaces con propósito, accesibles y fáciles de usar.',
  services: [
    { title: 'Branding y rebranding', description: 'Identidades coherentes y memorables, preparadas para crecer con cada marca.' },
    { title: 'Naming', description: 'Nombres estratégicos, originales y fáciles de recordar, alineados con cada objetivo.' },
    { title: 'Packaging', description: 'Envases que expresan el valor de un producto desde el primer contacto.' },
    { title: 'Ilustración', description: 'Piezas originales para aportar una voz visual distintiva a cada proyecto.' },
  ],
  showcaseImage: '/images/work/ikigai/ikigai-show-1.png',
  showcaseAlt: 'Trabajo de identidad visual para Ikigai',
  outcomes: [
    { title: 'Claridad', description: 'Navegación simple y decisiones que se entienden con facilidad.' },
    { title: 'Coherencia', description: 'Un sistema visual donde cada elemento cumple una función.' },
    { title: 'Funcionalidad', description: 'Soluciones que se ven bien y funcionan en situaciones reales.' },
  ],
};

export default function UxUi() { return <ServicePage content={content} />; }

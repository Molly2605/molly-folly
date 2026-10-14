export type PortfolioCategory = 'UX/UI' | 'Development';

export interface PortfolioItem {
    id: number;
    slug: string;
    title: string;
    category: PortfolioCategory | PortfolioCategory[];
    previewImage: string;
    heroImage: string;
    gallery: string[];
    description: string;
    descriptionEn?: string;
    role: string[];
    timeline: string;
    tools: string[];
    live?: string;
    github?: string;
    lastGalleryImageIsBranding?: boolean;
    brandManual?: string[];
    caseStudy?: string[];
    hideProjectHeroImage?: boolean;
}

export const portfolioItems: PortfolioItem[] = [

    {
        id: 5,
        slug: 'keynova',
        title: 'KEYNOVA',
        category: 'Development',

        previewImage:
            '/images/work/keynova/keynova-preview.png',

        heroImage:
            '/images/work/keynova/keynova-show1.png',

        gallery: [
            '/images/work/keynova/keynova-show2.png',
            '/images/work/keynova/keynova-show3.png',
            '/images/work/keynova/keynova-showbranding.png',
        ],

        description:
            'Diseñé y desarrollé un sitio web responsive priorizando una experiencia de usuario simple e intuitiva. Organicé la información de forma estratégica e incorporé accesos directos a WhatsApp y un formulario de contacto para facilitar la comunicación con el vendedor, mejorando la accesibilidad a los canales de contacto y favoreciendo la conversión de visitantes en potenciales clientes.',
        descriptionEn:
            'I designed and developed a responsive website focused on a simple, intuitive user experience. I organized the information strategically and added WhatsApp and contact form shortcuts to improve communication with the seller, make contact channels more accessible, and help convert visitors into potential customers.',

        role: ['Web Developer', 'UX/UI Designer', 'Web Designer'],

        timeline: '2 meses',

        tools: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS 4 + PostCSS',
            'Framer Motion',
            'Lucide React',
            'Next/Image y Next/Link',
            'Corel Draw',
            'Git',
            'GitHub',
            'Responsive Design',
            'Netlify',
        ],

        live: 'https://keynova-biometricas.netlify.app/',

        github: 'https://github.com/Molly2605/keynova',
    },

    {
        id: 2,
        slug: 'ikigai',
        title: 'IKIGAI',
        category: 'UX/UI',

        previewImage:
            '/images/work/ikigai/ikigai-show-preview.png',

        heroImage:
            '/images/work/ikigai/ikigai-show-preview.png',

        gallery: [],

        hideProjectHeroImage: true,

        brandManual: [
            '/images/work/ikigai/ikigai-manual-marca-1.png',
            '/images/work/ikigai/ikigai-manual-marca-2.png',
            '/images/work/ikigai/ikigai-manual-marca-3.png',
            '/images/work/ikigai/ikigai-manual-marca-4.png',
            '/images/work/ikigai/ikigai-manual-marca-5.png',
            '/images/work/ikigai/ikigai-manual-marca-6.png',
            '/images/work/ikigai/ikigai-manual-marca-7.png',
            '/images/work/ikigai/ikigai-manual-marca-8.png',
            '/images/work/ikigai/ikigai-manual-marca-9.png?v=2',
            '/images/work/ikigai/ikigai-manual-marca-10.png',
            '/images/work/ikigai/ikigai-manual-marca-11.png',
            '/images/work/ikigai/ikigai-manual-marca-12.png',
            '/images/work/ikigai/ikigai-manual-marca-13.png',
        ],

        description:
            'Desarrollé el rebranding completo de la identidad visual de la marca, creando un nuevo sistema gráfico, variantes del logotipo, packaging y piezas para redes sociales. El proyecto permitió modernizar la imagen de la tienda, mejorar la coherencia visual de la marca y fortalecer su presencia tanto en medios digitales como impresos.',
        descriptionEn:
            'I developed a complete rebrand of the visual identity, creating a new graphic system, logo variations, packaging, and social media assets. The project modernized the store image, improved visual consistency, and strengthened the brand across digital and print media.',

        role: ['UX/UI Designer', 'Brand Designer', 'Graphic Designer', 'Visual Identity Designer'],

        timeline: '1 semana',

        tools: [
            'Corel Draw',
            'Adobe Illustrator',
            'Adobe Photoshop',
            'Adobe InDesign',
            'Mockups',
            'Packaging Design',
            'CMYK Print Preparation',
        ],
    },

    {
        id: 3,
        slug: 'mi-primer-portfolio-web',
        title: 'PRIMER PORTFOLIO',
        category: 'Development',

        previewImage:
            '/images/personal/portfolio-img.png',

        heroImage:
            '/images/personal/portfolio-show-1.png',

        gallery: [
            '/images/personal/portfolio-show-2.png',
            '/images/personal/portfolio-show-3.png',
            '/images/personal/portfolio-show-branding.png',
        ],

        description:
            'Diseñé y desarrollé mi primer portfolio profesional para presentar mis proyectos, habilidades y experiencia de forma clara y atractiva. Me encargué de la identidad visual, la experiencia de usuario y la implementación web, creando una plataforma responsive que fortaleció mi marca personal y mejoró la presentación de mi perfil ante recruiters y clientes.',
        descriptionEn:
            'I designed and developed my first professional portfolio to present my projects, skills, and experience clearly and attractively. I handled the visual identity, user experience, and web implementation, creating a responsive platform that strengthened my personal brand and improved how I presented my profile to recruiters and clients.',

        role: ['Web Developer', 'UX/UI Designer', 'Brand Designer'],

        timeline: '2 semanas',

        tools: [
            'HTML',
            'Tailwind CSS',
            'React',
            'Next.js',
            'JavaScript',
            'Framer Motion',
            'Git',
            'Github',
            'Netlify',
            'GitHub Copilot',
            'Responsive Design',
        ],

        live: 'https://mililasschar-portfolio.netlify.app/',

        github: 'https://github.com/Molly2605/demo-portfolio',
    },

    {
        id: 1,
        slug: 'latitud-sur',
        title: 'LATITUD SUR',
        category: ['UX/UI', 'Development'],

        // Imagen de la grilla
        previewImage:
            '/images/work/latitud-sur/latitud-sur-preview.png',

        // Imagen grande de la portada
        heroImage:
            '/images/work/latitud-sur/latitud-sur-show-1.png',

        // Galería
        gallery: [
            '/images/work/latitud-sur/latitud-sur-show-2.png',
            '/images/work/latitud-sur/latitud-sur-show-3.png',
            '/images/work/latitud-sur/latitud-sur-show-branding.png',
        ],

        description:
            'Diseñé y desarrollé la experiencia UX/UI de un CRM para una agencia de viajes, además de liderar el equipo de desarrollo web y administrar la configuración de Salesforce. Definí flujos de usuario, arquitectura de la información y automatizaciones para optimizar los procesos internos, logrando una plataforma más intuitiva, eficiente y alineada con las necesidades del negocio.',
        descriptionEn:
            'I designed and developed the UX/UI experience for a travel agency CRM, led the web development team, and managed the Salesforce configuration. I defined user flows, information architecture, and automations to optimize internal processes and create a more intuitive, efficient platform aligned with business needs.',

        role: [
            'UX/UI Designer', 'Web Developer', 'CRM Salesforce Administrator', 'Salesforce Developer', 'Team Leader',
        ],

        timeline: '2 meses',

        tools: [
            'Figma',
            'Illustrator',
            'Photoshop',
            'FigJam',
            'Salesforce CRM',
            'Lightning Experience',
            'Salesforce Flows',
            'Custom Objects',
            'HTML',
            'CSS',
            'JavaScript',
            'Trello',
            'Scrum',
            'Google Workspace',
        ],

        live: 'https://molly2605.github.io/Latitud-Sur/',

        github: 'https://github.com/Molly2605/Latitud-Sur',
    },

    {
        id: 4,
        slug: 'e-commerce',
        title: 'SHOP ADA',
        category: 'Development',

        previewImage:
            '/images/work/e-shop/shop-img.png',

        heroImage:
            '/images/work/e-shop/shop-preview-1.png',

        gallery: [
            '/images/work/e-shop/shop-preview-2.png',
            '/images/work/e-shop/shop-img.png',
            '/images/work/e-shop/shop-show-branding.png',
        ],

        description:
            'Desarrollé una aplicación de e-commerce completamente funcional con autenticación de usuarios, carrito de compras y gestión de productos. El proyecto simuló un flujo real de compra, permitiéndome aplicar buenas prácticas de desarrollo web y crear una experiencia de usuario intuitiva, responsive y orientada a la conversión.',
        descriptionEn:
            'I developed a fully functional e-commerce application with user authentication, a shopping cart, and product management. The project simulated a real purchase flow, allowing me to apply web development best practices and create an intuitive, responsive, conversion-focused experience.',

        role: ['Web Developer', 'UX/UI Designer',],

        timeline: '1 meses',

        tools: [
            'React',
            'React Hooks',
            'Chakra UI',
            'Firebase',
            'Firestore',
            'Firebase Authentication',
            'Next.js',
            'JavaScript',
            'Tailwind CSS',
            'React Router DOM',
            'Context API',
            'GitHub',
            'Responsive Design',
        ],

        live: 'https://e-commerce-molly.netlify.app/',

        github: 'https://github.com/Molly2605/e-commerce-ada',
    },

    {
        id: 6,
        slug: 'ia-maev',
        title: 'IA:MÆV',
        category: 'UX/UI',

        previewImage:
            '/images/work/maev-ia/maev-preview.png',

        heroImage:
            '/images/work/maev-ia/manual-de-marca-maev-1.png',

        gallery: [],

        lastGalleryImageIsBranding: false,
        brandManual: [
            '/images/work/maev-ia/manual-de-marca-maev-1.png',
            '/images/work/maev-ia/manual-de-marca-maev-2.png',
            '/images/work/maev-ia/manual-de-marca-maev-3.png',
            '/images/work/maev-ia/manual-de-marca-maev-4.png',
            '/images/work/maev-ia/manual-de-marca-maev-5.png',
            '/images/work/maev-ia/manual-de-marca-maev-6.png',
            '/images/work/maev-ia/manual-de-marca-maev-7.png',
            '/images/work/maev-ia/manual-de-marca-maev-8.png',
            '/images/work/maev-ia/manual-de-marca-maev-9.png',
            '/images/work/maev-ia/manual-de-marca-maev-10.png',
            '/images/work/maev-ia/manual-de-marca-maev-11.png',
            '/images/work/maev-ia/manual-de-marca-maev-12.png',
            '/images/work/maev-ia/manual-de-marca-maev-13.png',
        ],

        description:
            'IA:MÆV es un caso de estudio de UX/UI enfocado en el diseño de una aplicación móvil impulsada por inteligencia artificial para ayudar a los usuarios a elegir outfits personalizados según su estilo, ocasión y clima. El proyecto abarcó todo el proceso de diseño centrado en el usuario, desde la investigación y definición del problema hasta el prototipado, validación con usuarios y creación de un Design System.',
        descriptionEn:
            'IA:MÆV is a UX/UI case study focused on designing an AI-powered mobile app that helps users choose personalized outfits based on their style, occasion, and weather. The project covered the complete user-centered design process, from research and problem definition to prototyping, user validation, and the creation of a design system.',


        role: [
            'UX Research',
            'UX Designer',
            'UI Designer',
            'Product Designer',
        ],

        timeline: '2 meses',

        tools: [
            'Figma',
            'FigJam',
            'Design Thinking',
            'Desk Research',
            'Benchmarking',
            'User Interviews',
            'User Personas',
            'Empathy Maps',
            'Point of View (POV)',
            'Information Architecture',
            'Card Sorting',
            'Optimal Workshop',
            'User Flows',
            'Wireframing',
            'Interactive Prototyping',
            'Usability Testing',
            'Heuristic Evaluation',
            'Atomic Design',
            'Design System',
            'UI Kit',
        ],

        live: 'https://www.figma.com/proto/Pqq85SCqXK72M3C13MnWVR/Asistente-de-moda-AI?node-id=2-2&t=mgsMpodkCsD3O2FZ-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    },

];

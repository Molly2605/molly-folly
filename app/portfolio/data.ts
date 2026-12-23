export type PortfolioCategory = 'UX/UI' | 'Development';

export interface PortfolioItem {
    id: number;
    slug: string;
    title: string;
    category: PortfolioCategory | PortfolioCategory[];
    previewImage: string;
    heroImage?: string;
    heroImageAlt?: string;
    gallery: string[];
    description: string;
    descriptionEn?: string;
    role: string[];
    timeline?: string;
    tools: string[];
    live?: string;
    liveLabelEs?: string;
    liveLabelEn?: string;
    github?: string;
    lastGalleryImageIsBranding?: boolean;
    brandManual?: string[];
    caseStudy?: string[];
    presentation?: string[];
    galleryLayout?: 'two-columns' | 'moca-grid';
    galleryAlt?: string[];
    storySections?: { titleEs: string; titleEn: string; bodyEs: string; bodyEn: string; image?: string; imageAlt?: string; layout?: 'columns' | 'cards' }[];
    typographySpecimens?: { family: string; weight: string; lines: string[] }[];
}

export type ProjectSkillGroup = {
    key: string;
    titleEs: string;
    titleEn: string;
    skills: string[];
};

const skillGroupDefinitions = [
    { key: 'design', titleEs: 'Diseño y UX', titleEn: 'Design & UX', skills: ['figma', 'figjam', 'illustrator', 'adobe illustrator', 'photoshop', 'adobe photoshop', 'adobe indesign', 'corel draw', 'mockups', 'packaging design', 'cmyk print preparation', 'design thinking', 'desk research', 'benchmarking', 'user interviews', 'user personas', 'empathy maps', 'point of view (pov)', 'information architecture', 'card sorting', 'optimal workshop', 'user flows', 'wireframing', 'interactive prototyping', 'usability testing', 'heuristic evaluation', 'atomic design', 'design system', 'ui kit'] },
    { key: 'languages', titleEs: 'Lenguajes', titleEn: 'Languages', skills: ['html', 'css', 'javascript', 'typescript'] },
    { key: 'frameworks', titleEs: 'Frameworks y librerías', titleEn: 'Frameworks & libraries', skills: ['react', 'react hooks', 'next.js', 'next/image y next/link', 'tailwind css', 'tailwind css 4 + postcss', 'framer motion', 'lucide react', 'chakra ui', 'react router dom', 'context api'] },
    { key: 'platforms', titleEs: 'Plataformas y servicios', titleEn: 'Platforms & services', skills: ['salesforce crm', 'lightning experience', 'salesforce flows', 'custom objects', 'firebase', 'firestore', 'firebase authentication', 'netlify'] },
    { key: 'ai', titleEs: 'Inteligencia artificial', titleEn: 'Artificial intelligence', skills: ['github copilot'] },
    { key: 'workflow', titleEs: 'Control de versiones y gestión', titleEn: 'Version control & project management', skills: ['git', 'github', 'trello', 'scrum', 'google workspace'] },
    { key: 'practices', titleEs: 'Prácticas de desarrollo', titleEn: 'Development practices', skills: ['responsive design'] },
    { key: 'other', titleEs: 'Otras tecnologías y métodos', titleEn: 'Other technologies & methods', skills: [] },
] as const;

export function getProjectSkillGroups(skills: string[]): ProjectSkillGroup[] {
    const groups = skillGroupDefinitions.map(({ key, titleEs, titleEn }) => ({
        key,
        titleEs,
        titleEn,
        skills: [] as string[],
    }));

    for (const skill of skills) {
        const definitionIndex = skillGroupDefinitions.findIndex(({ skills: names }) =>
            names.some((name) => name === skill.toLowerCase()),
        );
        groups[definitionIndex === -1 ? groups.length - 1 : definitionIndex].skills.push(skill);
    }

    return groups.filter((group) => group.skills.length > 0);
}

export const portfolioItems: PortfolioItem[] = [

    {
        id: 9,
        slug: 'moca',
        title: 'MOCA',
        category: 'UX/UI',
        previewImage: '/images/work/moca/moca-preview-portfolio.jpg',
        heroImage: '/images/work/moca/moca-show-2.jpg',
        heroImageAlt: 'Ilustraciones de la mascota Tanuki de MOCA con bebidas y postres',
        gallery: [
            '/images/work/moca/moca-matcha-polvo-optimized.jpg',
            '/images/work/moca/moca-brand-mockup.jpg',
            '/images/work/moca/moca-cafeteria.jpg',
            '/images/work/moca/moca-cartel-calle.jpg',
            '/images/work/moca/moca-matcha-packaging.jpg',
            '/images/work/moca/moca-piezas-instagram.png',
            '/images/work/moca/moca-colores.jpg',
        ],
        lastGalleryImageIsBranding: false,
        galleryAlt: [
            'Producto de matcha en polvo de MOCA',
            'Mockups de papelería y piezas gráficas de MOCA',
            'Diseño interior de la cafetería MOCA',
            'Cartel de MOCA aplicado en la calle',
            'Packaging de matcha en polvo de MOCA',
            'Piezas de contenido para Instagram de MOCA',
            'Paleta de color de la identidad de MOCA',
        ],
        galleryLayout: 'moca-grid',
        description: 'Identidad de marca para MOCA, una cafetería contemporánea especializada en matcha.',
        descriptionEn: 'Brand identity for MOCA, a contemporary café specializing in matcha.',
        storySections: [
            {
                titleEs: 'Overview',
                titleEn: 'Overview',
                bodyEs: 'MOCA es una cafetería contemporánea especializada en matcha, que combina bebidas, café, té y pastelería en una propuesta fresca y actual.\n\nSu identidad fusiona referencias del folclore japonés con una estética moderna y urbana. A través del verde como color distintivo, una mascota propia y recursos ilustrativos, construye un universo visual lúdico, cercano y reconocible.',
                bodyEn: 'MOCA is a contemporary café specializing in matcha, bringing together drinks, coffee, tea, and pastries in a fresh, modern offering.\n\nIts identity blends Japanese folklore references with a modern, urban aesthetic. A distinctive green palette, original mascot, and illustrations create a playful, approachable, and recognizable visual world.',
                layout: 'columns',
            },
            {
                titleEs: 'Concepto de marca',
                titleEn: 'Brand concept',
                bodyEs: 'El nombre MOCA surge de una reinterpretación de «Mocha», una bebida asociada al mundo del café. Su escritura se simplifica para crear un nombre breve y distintivo.\n\nLa identidad toma al matcha como protagonista, incorporando sus tonos verdes como referencia cromática. Como elemento diferencial, se elige al Tanuki, una criatura del folclore japonés asociada con la buena fortuna y la prosperidad. Su rostro reemplaza la letra «O» del logotipo y se convierte en la mascota de la marca.\n\nEl sistema gráfico se completa con ilustraciones de bebidas, café, matcha, tortas y postres, construyendo una identidad fresca, cercana y con personalidad propia.',
                bodyEn: 'The name MOCA comes from a reinterpretation of “Mocha,” a drink associated with coffee culture. Its spelling is simplified to create a short, distinctive name.\n\nMatcha takes center stage in the identity, informing its green color palette. The Tanuki, a creature from Japanese folklore associated with good fortune and prosperity, gives the brand a distinctive character. Its face replaces the letter “O” in the logo and becomes the brand mascot.\n\nIllustrations of drinks, coffee, matcha, cakes, and desserts complete the graphic system, creating a fresh, approachable identity with a personality of its own.',
                layout: 'cards',
            },
        ],
        typographySpecimens: [
            {
                family: 'Nunito',
                weight: 'Black / Bold',
                lines: [
                    'A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z',
                    'a b c d e f g h i j k l m n ñ o p q r s t u v w x y z',
                    '0 1 2 3 4 5 6 7 8 9',
                    `. , ; : ¿ ? ¡ ! " ' ( ) @ # $ & / \\ * ^ ~`,
                ],
            },
            {
                family: 'Puffin Display',
                weight: 'Black / Bold',
                lines: [
                    'a b c d e f g h i j k l m n ñ o p q r s t u v w x y z',
                    '0 1 2 3 4 5 6 7 8 9',
                    `. , ; : ¿ ? ¡ ! " ' ( ) @ # $ & / \\ * ^ ~`,
                ],
            },
        ],
        role: ['Diseñadora gráfica', 'Branding e identidad visual', 'Estrategia de marca: voz, visión y valores'],
        tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    },

    {
        id: 8,
        slug: 'steam-girls',
        title: 'STEAM Girls',
        category: 'UX/UI',
        previewImage: '/images/work/steam-girls/steam-girls-banner-preview.jpg',
        gallery: [
            '/images/work/steam-girls/stand-steam-girls.jpg',
            '/images/work/steam-girls/steam-girls-banner-1.jpg',
            '/images/work/steam-girls/steam-girls-banner-2.jpg',
            '/images/work/steam-girls/steam-girls-banner-3.jpg',
            '/images/work/steam-girls/steam-girls-banner-4.jpeg',
            '/images/work/steam-girls/steam-girls-banner-5.jpeg',
        ],
        galleryLayout: 'two-columns',
        lastGalleryImageIsBranding: false,
        description: 'Para STEAM Girls, mi comunidad, diseñé un banner para acompañar su presentación en distintos eventos y ayudar a dar visibilidad a la comunidad en esos espacios. STEAM Girls busca acompañar e impulsar a más mujeres y feminidades en tecnología mediante la formación, el networking, la empleabilidad y la colaboración.',
        descriptionEn: 'For STEAM Girls, my community, I designed a banner for its presence at different events, helping the community stand out in those spaces. STEAM Girls supports and empowers more women and gender-diverse people in technology through learning, networking, employment opportunities, and collaboration.',
        role: ['Co-fundadora', 'Diseñadora gráfica'],
        tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    },

    {
        id: 7,
        slug: 'legion-lunari',
        title: 'Legion Lunari',
        category: 'UX/UI',

        previewImage:
            '/images/work/legion-lunari/legion-lunari-preview.png',

        gallery: [],

        description:
            'Proyecto de diseño gráfico e identidad visual para Legion Lunari. La presentación reúne las piezas visuales desarrolladas para el proyecto.',
        descriptionEn:
            'A graphic design and visual identity project for Legion Lunari. The presentation brings together the visual pieces created for the project.',
/*  */
        role: ['Graphic Designer', 'Visual Identity Designer'],

        tools: ['Adobe Illustrator', 'Adobe Photoshop'],

        live: 'https://legionlunari.org/',
        liveLabelEs: 'Ver web',
        liveLabelEn: 'View website',

        presentation: [
            '/images/work/legion-lunari/legion-lunari-presentation-1.png',
            '/images/work/legion-lunari/legion-lunari-presentation-2.png',
            '/images/work/legion-lunari/legion-lunari-presentation-3.png',
            '/images/work/legion-lunari/legion-lunari-presentation-4.png',
            '/images/work/legion-lunari/legion-lunari-presentation-5.png',
            '/images/work/legion-lunari/legion-lunari-presentation-6.png',
            '/images/work/legion-lunari/legion-lunari-presentation-7.png',
            '/images/work/legion-lunari/legion-lunari-presentation-8.png',
            '/images/work/legion-lunari/legion-lunari-presentation-9.png',
            '/images/work/legion-lunari/legion-lunari-presentation-10.png',
            '/images/work/legion-lunari/legion-lunari-presentation-11.png',
            '/images/work/legion-lunari/legion-lunari-presentation-12.png',
        ],
    },

    {
        id: 6,
        slug: 'ia-maev',
        title: 'IA:MÆV',
        category: 'UX/UI',

        previewImage:
            '/images/work/maev-ia/maev-preview.png',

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

    {
        id: 5,
        slug: 'keynova',
        title: 'KEYNOVA',
        category: 'Development',

        previewImage:
            '/images/work/keynova/keynova-preview.png',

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

        gallery: [],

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

];

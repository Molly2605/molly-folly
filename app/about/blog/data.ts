export type BlogCategory = 'Formación' | 'Eventos' | 'Trabajos';

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image?: string;
  imageFit?: 'contain';
  imageRatio?: 'dynamicInterfaces' | 'googleUx' | 'aiHero';
  date: string;
  linkedinUrl?: string;
  subtitle?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'certificado-google-build-dynamic-interfaces-ui-websites',
    title: 'Certificación: Build Dynamic User Interfaces (UI) for Websites de Google',
    excerpt: 'El 8 de diciembre completé el certificado Build Dynamic User Interfaces (UI) for Websites de Google. Sigo profundizando mis conocimientos en diseño de interfaces y experiencia de usuario para crear experiencias digitales más dinámicas, intuitivas y centradas en las personas.',
    content: `El 8 de diciembre completé el certificado **Build Dynamic User Interfaces (UI) for Websites de Google**.

Sigo profundizando mis conocimientos en diseño de interfaces y experiencia de usuario, incorporando nuevas herramientas y habilidades para crear experiencias digitales más dinámicas, intuitivas y centradas en las personas.

¡A seguir aprendiendo y creciendo!`,
    image: '/images/certificates/build-dynamic-interfaces-websites.png',
    imageFit: 'contain',
    imageRatio: 'dynamicInterfaces',
    date: '8 de diciembre',
    linkedinUrl: 'https://lnkd.in/p/dprm-c7K',
  },
  {
    slug: 'steam-girls-community-partner-nerdearla',
    title: 'STEAM Girls Community Partner de Nerdearla',
    subtitle: '¡Seguimos creciendo y generando nuevas oportunidades para nuestra comunidad! 💜',
    excerpt: 'STEAM Girls participó como Community Partner de Nerdearla, impulsando la participación, visibilidad y conexión de nuestra comunidad en el ecosistema tecnológico.',
    content: `Nos alegra compartir que **STEAM Girls participó como Community Partner de Nerdearla**, uno de los eventos más importantes del ecosistema tecnológico, que reúne a profesionales, estudiantes y entusiastas de la tecnología.

En el marco de esta edición, el sábado 26 de septiembre, **Marilyn Cayo**, integrante de nuestra comunidad, brindó una charla en **CCKonex**, donde presentó la comunidad **AWS Student Builder Group UNDAV**, compartiendo su experiencia e iniciativa dentro del ecosistema tecnológico.

Nos llena de orgullo ver a las integrantes de STEAM Girls participando en estos espacios, compartiendo sus conocimientos, impulsando proyectos y ganando visibilidad dentro de la industria IT.

Creemos que generar conexiones, acompañar el talento y dar lugar a nuevas voces es fundamental para seguir construyendo una comunidad más colaborativa e inclusiva.

💜 **¡Felicitaciones, Marilyn, por este espacio y por representar el talento que forma parte de nuestra comunidad!**

Este es solo uno de los tantos pasos que queremos dar desde STEAM Girls para seguir impulsando a más mujeres y feminidades en tecnología.

¡Gracias a Nerdearla por abrirnos las puertas y permitirnos ser parte de esta experiencia! 🚀`,
    image: '/images/blog/steam-girls-nerdearla.jpeg',
    date: '2026',
    linkedinUrl: 'https://lnkd.in/p/dyzd7wMV',
  },


  {
    slug: 'steam-girls',
    title: 'STEAM Girls',
    subtitle: 'Nace oficialmente una comunidad para impulsar a más mujeres en tecnología',
    excerpt: 'Nace oficialmente STEAM Girls, una comunidad para acompañar, impulsar y generar oportunidades para más mujeres y feminidades en tecnología.',
    content: `Hoy quiero compartir una noticia que me hace mucha ilusión: **se creó oficialmente STEAM Girls, una comunidad de la que tengo el orgullo de ser una de sus fundadoras.** 💜

STEAM Girls nace con un propósito muy claro: **acompañar, impulsar y generar oportunidades para que más mujeres y feminidades puedan ingresar, crecer y desarrollarse profesionalmente en el mundo de la tecnología.**

Creemos que el camino hacia la industria IT no tiene por qué recorrerse en soledad. Por eso, buscamos construir una comunidad donde podamos aprender, compartir conocimientos, conectar con otras personas, visibilizar talentos y generar nuevas oportunidades.

🌱 **¿Qué buscamos construir en STEAM Girls?**

Queremos crear un espacio abierto tanto para quienes están dando sus primeros pasos en tecnología como para quienes ya forman parte de la industria y buscan seguir creciendo.

Entre nuestros principales objetivos se encuentran:

- 💻 **Formación:** compartir recursos educativos, talleres, charlas y herramientas que impulsen el aprendizaje.
- 🤝 **Networking:** generar conexiones entre mujeres, profesionales, empresas y referentes del ecosistema tecnológico.
- 🚀 **Empleabilidad:** acercar oportunidades laborales, acompañar la inserción en la industria y ayudar a potenciar los perfiles profesionales.
- ✨ **Visibilidad:** dar a conocer los proyectos, conocimientos, experiencias y logros de las integrantes de la comunidad.
- 💜 **Colaboración:** construir una red en la que podamos apoyarnos, compartir experiencias y crear nuevas iniciativas juntas.

🌎 **Una comunidad que crece a través de la colaboración**

STEAM Girls no busca ser solamente un espacio para compartir información, sino también una red de acompañamiento, aprendizaje y crecimiento colectivo.

Queremos impulsar proyectos, organizar eventos, desarrollar actividades de formación, generar alianzas con empresas y otras comunidades, y crear espacios donde cada integrante tenga la posibilidad de aportar y encontrar nuevas oportunidades.

Creemos en el talento que existe dentro del ecosistema tecnológico y en la importancia de generar espacios que permitan hacerlo visible.

💜 **Un nuevo capítulo en mi recorrido profesional**

Ser parte de la fundación de STEAM Girls representa para mí una oportunidad de contribuir a la construcción de algo que va más allá de lo individual.

Me entusiasma poder formar parte de un proyecto que busca generar conexiones, abrir puertas y acompañar a más mujeres y feminidades en sus propios caminos dentro de la tecnología.

Este es apenas el comienzo de un proyecto que queremos hacer crecer con compromiso, colaboración y muchas ganas de crear.

**Porque impulsar a una mujer en tecnología es abrir una puerta. Construir una comunidad es abrir muchas más.** 💜

🚀 ¡Bienvenidas a STEAM Girls!`,
    image: '/images/blog/steam-girls.jpeg',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/company/steam-girls/posts/',
  },

  {
    slug: 'certificado-google-ux-design',
    title: 'Certificación: Google UX Design Foundations',
    excerpt: 'Completé la certificación Foundations of User Experience (UX) Design de Google, fortaleciendo mis conocimientos en investigación de usuarios, design thinking y diseño centrado en las personas.',
    content: `
      Finalicé la certificación Foundations of User Experience (UX) Design de Google, donde profundicé en los fundamentos del diseño de experiencia de usuario y el proceso de diseño centrado en el usuario.
  
      Durante el curso reforcé conceptos como investigación de usuarios, empatía, design thinking, accesibilidad, wireframes, prototipos y el proceso de diseño para crear productos digitales útiles, intuitivos e inclusivos.

      Esta certificación representa un nuevo paso en mi crecimiento profesional como UX/UI Designer y reafirma mi compromiso con el aprendizaje continuo y la creación de experiencias digitales que aporten valor a las personas.`,
    image: '/images/certificates/google-ux-design.png',
    imageFit: 'contain',
    imageRatio: 'googleUx',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7490844791149355008/',
  },

  {
    slug: 'encuentro-openai-agentes-ia-umet',
    title: 'Evento: OpenAI Build Week',
    excerpt: 'Una jornada para conocer las últimas novedades de OpenAI, compartir con la comunidad tecnológica y seguir aprendiendo sobre inteligencia artificial.',
    content: `El 14 de julio de 2026 tuve la oportunidad de asistir a un encuentro sobre inteligencia artificial realizado en la Universidad Metropolitana para la Educación y el Trabajo (UMET), donde profesionales, estudiantes y entusiastas de la tecnología nos reunimos para conocer las últimas novedades del ecosistema de OpenAI.

  Durante la jornada se presentaron las nuevas capacidades de ChatGPT y la evolución de los agentes de inteligencia artificial, explorando cómo estas herramientas están transformando la manera en que trabajamos, desarrollamos productos y automatizamos procesos.

  Además de las charlas, el evento fue una excelente oportunidad para compartir ideas con otras personas de la comunidad tecnológica, intercambiar experiencias y conocer diferentes perspectivas sobre el presente y el futuro de la IA.

  Uno de los momentos más destacados para mí fue escuchar a Maximiliano Firtman quien se mostró muy cercano y predispuesto a compartir su experiencia con la comunidad.

  También hubo beneficios exclusivos para quienes asistimos al encuentro, haciendo de la jornada una experiencia aún más enriquecedora.

  Me llevé nuevas ideas, aprendizajes y mucha motivación para seguir explorando cómo integrar la inteligencia artificial en mis procesos de diseño UX/UI, desarrollo web y automatización, siempre con un enfoque centrado en las personas y en la creación de productos digitales de valor.`,
    image: '/images/blog/openai-umet-2026.jpg',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_openai-chatgpt-ai-activity-7483658394734714880-N5iV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'bootcamp-ai-hero-jump-ia',
    title: 'AI Hero: incorporando inteligencia artificial a mis procesos de diseño y desarrollo',
    excerpt: 'Una experiencia de formación en inteligencia artificial, automatización y nuevas formas de potenciar proyectos digitales.',
    content: `Finalicé el bootcamp AI Hero de JUMP, una experiencia de formación en inteligencia artificial, automatización y creación de nuevos flujos de trabajo potenciados por IA, impulsada por Media Chicas, Banco Galicia y Jump Educación. 🚀

  Si bien ya utilizaba herramientas de inteligencia artificial en mi trabajo diario, decidí sumarme al programa con el objetivo de profundizar en cómo construir sistemas de trabajo más eficientes y aplicar la IA de forma estratégica en proyectos digitales.

  Durante el recorrido exploré herramientas y metodologías como n8n, Make, asistentes personalizados, automatizaciones, técnicas de prompting y diseño de flujos de trabajo con inteligencia artificial.

  Como desafío final, desarrollé por primera vez una landing page utilizando Lovable, explorando nuevas formas de combinar inteligencia artificial, UX/UI y desarrollo web para transformar ideas en soluciones digitales de manera más ágil.

  Esta experiencia reforzó una idea que forma parte de mi forma de trabajar: la IA no reemplaza el proceso creativo ni el pensamiento estratégico, sino que puede convertirse en una herramienta para potenciar la creatividad, mejorar procesos y permitirnos enfocarnos en resolver problemas de mayor valor.

  Me llevo nuevas herramientas y perspectivas para seguir integrando inteligencia artificial dentro de mis procesos de diseño, desarrollo y creación de experiencias digitales.`,
    image: '/images/certificates/bootcamp-certificated-galicia.ia-hero.png',
    imageFit: 'contain',
    imageRatio: 'aiHero',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_inteligenciaartificial-ai-automation-activity-7473153760307920897-ymdU?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'laburatorio-fundacion-banco-nacion-ia-ux-ui',
    title: 'Compartiendo mi experiencia en tecnología, UX/UI e inteligencia artificial en Laburatorio',
    excerpt: 'Una experiencia donde pude compartir mi camino en tecnología, mi trabajo con desarrollo web, UX/UI e inteligencia artificial.',
    content: `El 12 de mayo tuve la oportunidad de participar en Laburatorio, un encuentro organizado por Fundación Banco Nación, enfocado en conectar personas con oportunidades de primeros empleos en tecnología y logística.

  Fue una jornada muy especial donde pude conocer empresas, proyectos y personas que están dando sus primeros pasos dentro de la industria tecnológica, compartiendo un espacio de aprendizaje, inspiración y conexión profesional. 🚀

  Además, tuve la oportunidad de ser entrevistada en vivo para compartir mi experiencia personal: quién soy, cómo construí mi camino dentro de la tecnología y cómo combino el diseño UX/UI con el desarrollo web y las herramientas de inteligencia artificial en mis procesos de trabajo. 💻🤖

  Durante la charla pude contar cómo la tecnología y la IA pueden convertirse en aliadas para potenciar la creatividad, optimizar procesos y encontrar nuevas formas de resolver problemas, siempre teniendo como eje principal a las personas usuarias.

  También compartí algo que considero fundamental dentro de mi rol como diseñadora UX/UI: crear experiencias digitales accesibles, intuitivas y humanas.

  Hablamos sobre la importancia de diseñar interfaces claras, con estructuras simples, tipografías legibles, colores adecuados y una navegación pensada para que cualquier persona pueda interactuar con un producto digital, incluso quienes no tienen una relación cercana con la tecnología.

  Uno de mis mayores aprendizajes en este camino fue entender que diseñar tecnología no se trata solamente de crear algo visualmente atractivo, sino de construir herramientas que acompañen, faciliten y mejoren la experiencia de las personas.

  Me llevo la alegría de haber podido compartir mi recorrido y ser parte de un espacio que impulsa a quienes están comenzando su camino en la industria IT. ✨`,
    image: '/images/blog/laburatorio.jpg',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_laburatorio-uxui-womenintech-activity-7460339627728502784-7LGM?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'women-in-tech-argentina-2026',
    title: 'Women in Tech Argentina 2026: comunidad, liderazgo e inspiración',
    excerpt: 'Una jornada de reflexión y aprendizaje sobre diversidad, liderazgo y el impacto de las mujeres en la industria tecnológica.',
    content: `Tuve la oportunidad de participar en la 4.ª edición de Women in Tech Argentina 2026, un evento organizado por Géneras que busca impulsar la inclusión y visibilización del talento femenino dentro del sector tecnológico. 💜

  El encuentro se realizó en el Centro Argentino de Ingenieros (CAI) y reunió a más de 400 mujeres y feminidades en una jornada llena de charlas, workshops y conversaciones sobre el presente y futuro del mundo laboral y tecnológico.

  Fue un espacio muy enriquecedor donde se abordaron temas como liderazgo, diversidad, inclusión y los desafíos que seguimos atravesando para construir una industria tecnológica más abierta y representativa.

  Uno de los momentos que más me impactó fue escuchar a Micaela Sánchez Malcolm y Ana María Baiardi Quesnel, quienes compartieron reflexiones sobre la importancia de hacernos escuchar, ocupar espacios y seguir impulsando entornos seguros donde más personas puedan desarrollarse dentro de la tecnología.

  Además, fue una alegría enorme compartir esta experiencia junto a amigas y compañeras de la comunidad STEM.

  Estos encuentros refuerzan mi motivación por seguir creciendo en tecnología, conectando con otras personas, aprendiendo constantemente y formando parte de una comunidad que impulsa nuevas oportunidades para quienes están construyendo su camino en la industria.`,
    image: '/images/blog/generas-woman.jpg',
    date: '2026',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_womenintech-womenempowerment-leadership-activity-7460336482390556672-I5u_?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },


  {
    slug: 'devopsdays-buenos-aires-2025',
    title: 'Mi experiencia en DevOpsDays Buenos Aires 2025',
    excerpt: 'Un encuentro de tecnología, comunidad y aprendizaje sobre DevOps, automatización y seguridad en la industria IT.',
    content: `El 10 de abril tuve la oportunidad de asistir a la primera edición de DevOpsDays Buenos Aires en Argentina, un evento que reunió a profesionales, estudiantes y personas apasionadas por la tecnología.

  Fue una experiencia muy enriquecedora, llena de aprendizaje, comunidad y networking. Pude conocer nuevas perspectivas sobre el mundo DevOps, escuchar experiencias de profesionales de la industria y descubrir cómo distintas áreas de tecnología trabajan en conjunto para crear soluciones más eficientes y seguras. 🚀

  Durante el evento participé de charlas relacionadas con DevOps, seguridad, automatización y cultura tecnológica. Entre ellas, disfruté especialmente las presentaciones de Rossana Suarez y J. Manuel Briseño, quien compartió su experiencia en Cybersecurity, DevSecOps y liderazgo en LATAM desde su rol en GitHub.

  Más allá de los conocimientos técnicos, me llevo la importancia de seguir aprendiendo, conectar con comunidades tecnológicas y entender cómo las diferentes disciplinas se complementan dentro del desarrollo de productos digitales.`,
    image: '/images/blog/devops.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_devopsdays-devops-techcommunity-activity-7460332864899993600-JVmh?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dAn',
  },

  {
    slug: '7-aniversario-mujeres-en-ux-valtech',
    title: '7° aniversario de +Mujeres en UX Argentina: comunidad, liderazgo y aprendizaje',
    excerpt: 'Un encuentro de inspiración y reflexión sobre liderazgo, vulnerabilidad y el rol de las comunidades en tecnología.',
    content: `Tuve la oportunidad de participar del 7° aniversario de +Mujeres en UX Argentina en las oficinas de Valtech, un encuentro que reunió a profesionales, estudiantes y personas apasionadas por la experiencia de usuario y la tecnología. 💜

  +Mujeres en UX es una comunidad que impulsa la inclusión del talento femenino y de disidencias, generando espacios seguros donde compartir experiencias, aprender y crecer profesionalmente.

  Durante la jornada tuvimos la oportunidad de conversar sobre temas que muchas veces quedan fuera de los espacios laborales: nuestras inseguridades, los desafíos del camino profesional y esas creencias limitantes que aparecen al compararnos con otras personas. Fue muy valioso descubrir que muchas compartimos miedos similares y recordar la importancia de acompañarnos dentro de la comunidad.

  Una de las charlas que más disfruté fue la de Mercedes Lara, quien nos presentó el modelo de las “3 P” de Julie Zhuo: Personas, Procesos y Propósito.

  Este modelo propone entender el liderazgo desde tres pilares fundamentales: trabajar con las personas desde la empatía, construir procesos alineados y tener claridad sobre el propósito que guía a los equipos.

  Me llevé una reflexión muy importante: liderar no significa tener todas las respuestas, sino poder mostrarse humano, reconocer errores, escuchar activamente y generar espacios donde otras personas también puedan crecer.

  La vulnerabilidad, lejos de ser una debilidad, puede convertirse en una herramienta de liderazgo cuando permite construir relaciones basadas en la confianza y la transparencia.

  También fue una alegría compartir este encuentro junto a mis compañeras de STEM.`,
    image: '/images/blog/mas-mujeres.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_stemup-activity-7414733791077851136-EtpL?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'proyecto-nexus-salesforce-latitud-sur',
    title: 'Proyecto Nexus: transformación digital con Salesforce',
    excerpt: 'Un proyecto grupal donde aplicamos Salesforce para optimizar procesos, automatizar tareas y mejorar la gestión de clientes de una agencia de viajes.',
    content: `Como parte de mi formación como Administradora CRM Salesforce, tuve la oportunidad de participar en un proyecto final de consultoría donde aplicamos los conocimientos adquiridos para resolver una problemática de negocio real.

  Junto a mi equipo, Proyecto Nexus, desarrollamos una propuesta para una consultora B2B enfocada en la transformación digital de PyMEs mediante el ecosistema Salesforce.

  Nuestro caso de estudio fue “Latitud Sur”, una agencia de viajes que buscaba evolucionar hacia una gestión de clientes 360° y optimizar sus procesos mediante automatización e inteligencia artificial.

  A partir del análisis de sus necesidades, diseñamos una solución basada en diferentes herramientas de Salesforce:

  💻 Visión 360° y estructura de datos inteligente: centralizamos la información de clientes y diseñamos una estructura de datos más organizada mediante objetos personalizados, permitiendo una mejor gestión y personalización de las interacciones.

  💻 Automatización con Salesforce Flow: implementamos flujos automatizados para alertas de pagos y seguimiento de confirmaciones de reservas y vuelos, reduciendo tareas manuales y mejorando la eficiencia operativa.

  💻 Agentforce e inteligencia artificial: incorporamos funcionalidades de IA mediante respuestas sugeridas y clasificación de casos para potenciar la productividad de los agentes y mejorar la atención al cliente.

  Este proyecto me permitió comprender cómo una herramienta CRM puede transformar procesos de negocio, mejorar la experiencia de los usuarios y conectar tecnología con necesidades reales de las organizaciones.

  Fue una experiencia muy enriquecedora que fortaleció mis conocimientos en Salesforce, análisis de procesos y trabajo colaborativo dentro de un equipo multidisciplinario.`,
    image: '/images/blog/nexus.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/tomas-casco_salesforce-salesforceadmin-crm-ugcPost-7400333137307836417-gQQF?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'experiencia-formacion-salesforce-fundacion-pescar',
    title: 'Mi experiencia formándome en Salesforce y presentando un proyecto real',
    excerpt: 'Un proceso de aprendizaje, desafíos y crecimiento profesional dentro del ecosistema Salesforce.',
    content: `Luego de varios meses de estudio y preparación, tuve la oportunidad de formarme en CRM Salesforce a través de Fundación Pescar. Fue una experiencia que me permitió conocer una nueva área dentro del mundo tecnológico, combinando conocimientos de negocio, procesos y herramientas digitales.

  Como parte de la formación, junto a mi equipo desarrollamos un proyecto grupal basado en una problemática real, donde tuvimos que analizar necesidades, pensar una solución y aplicarla utilizando el ecosistema Salesforce.

  Durante la presentación final tuve el honor de ser elegida como moderadora del evento. Para mí fue un desafío muy importante: preparé la introducción de los proyectos, acompañé la dinámica del encuentro y trabajé mucho en mi comunicación para poder asumir ese rol con confianza.

  Fue una experiencia que me permitió salir de mi zona de confort, fortalecer mi capacidad de liderazgo y animarme a ocupar nuevos espacios dentro del ámbito tecnológico. 

  También fue una gran oportunidad poder presentar frente a Silvia Tenazinha, junto a profesionales, mentores y voluntarios que nos acompañaron durante todo el proceso compartiendo sus conocimientos y experiencias.

  Junto a mi equipo, Proyecto NEXUS, desarrollamos una propuesta para una consultora tecnológica B2B enfocada en la transformación digital de PyMEs mediante Salesforce.

  Nuestro caso de éxito, “Latitud Sur”, consistió en acompañar a una agencia de viajes en la optimización de sus procesos de ventas, marketing y posicionamiento de marca.

  Esta experiencia me dejó grandes aprendizajes: entender la importancia de los procesos centrados en las personas, trabajar en equipo, comunicar soluciones tecnológicas y seguir creciendo en la intersección entre diseño, tecnología y negocio. `,
    image: '/images/blog/salesforce-mili.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_buen-d%C3%ADa-espero-se-encuentren-muy-bien-activity-7399451734852431873-NKUZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'dia-mujer-programadora-sap-ada',
    title: 'Celebrando el Día de la Mujer Programadora junto a Ada ITW y SAP',
    excerpt: 'Un encuentro de aprendizaje, comunidad e inspiración para seguir impulsando la participación de mujeres en tecnología.',
    content: 'Tuve la oportunidad de celebrar el Día de la Mujer Programadora en las oficinas de SAP junto a alumnas y egresadas de Ada ITW. Fue un encuentro muy especial que reunió a más de 70 mujeres de distintos lugares del país, con el objetivo de compartir experiencias, aprender y seguir fortaleciendo la comunidad tecnológica. Cada 8 de octubre se conmemora esta fecha en honor a Ada Lovelace, reconocida como la primera programadora de la historia. Su legado representa la importancia de la innovación, la creatividad y la participación de las mujeres en el desarrollo de la tecnología. Durante la jornada pudimos participar de una capacitación técnica, intercambiar conocimientos y conocer distintas experiencias de mujeres que están construyendo su camino dentro de la industria IT. Más allá del aprendizaje, me llevo la motivación de seguir creciendo, la importancia de formar parte de comunidades que acompañan y el valor de compartir espacios donde la tecnología se construye de manera más diversa e inclusiva. Estoy muy agradecida con Diana Osorio Rojas, directora de Ada ITW, y Sofía Arroyos Diomede por la invitación, y con Joel Elias Rodriguez y su equipo técnico por compartir sus conocimientos y acompañarnos durante esta experiencia 💜',
    image: '/images/blog/ada-sap.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_celebr%C3%A9-el-d%C3%ADa-de-la-mujer-programadora-activity-7383997306175524864-Eciw?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'nerdearla-2025',
    title: 'Mi experiencia en Nerdearla 2025',
    excerpt: 'Una jornada de aprendizaje, comunidad e inspiración junto a mis compañeros becarios de Salesforce.',
    content: 'Tuve la oportunidad de asistir a Nerdearla 2025 junto a mis compañeros de la beca de Salesforce. Fue una experiencia muy enriquecedora donde pude asistir a charlas sobre tecnología, conocer distintas perspectivas de la industria y compartir el día con personas que también están construyendo su camino profesional. Más allá de los aprendizajes técnicos, me llevo la motivación de seguir creciendo, la importancia de formar parte de la comunidad IT y el valor de compartir estas experiencias con un equipo tan comprometido.',
    image: '/images/blog/nerdearla.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_nerdearla-networking-team-activity-7377877274601287680--QSH?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },

  {
    slug: 'Beca-salesforce-argentina',
    title: 'Primer día en las oficinas de Salesforce Argentina',
    excerpt: 'Una experiencia que me permitió conocer de cerca el mundo CRM y la cultura de Salesforce.',
    content: 'Como becaria de Salesforce, tuve la oportunidad de visitar por primera vez las oficinas de Salesforce Argentina. Fue una experiencia que me permitió conocer de cerca el ambiente de trabajo, recorrer sus espacios y vivir la cultura de una empresa que admiro. Además, conocer personalmente a Silvia Tenazinha hizo que ese día fuera aún más especial. Salí de la visita con mucha inspiración, nuevos aprendizajes y la motivación de seguir desarrollándome profesionalmente en el mundo de la tecnología.',
    image: '/images/blog/salesforce.jpg',
    date: '2025',
    linkedinUrl: 'https://www.linkedin.com/posts/milagros-lasschar-web-designer_hola-a-todos-y-todas-el-d%C3%ADa-de-ayer-tuve-activity-7374432112411754497-Jal5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADXL_esBh38m59a2-ftKuM1os7jJ47Xm6dA',
  },
];

const categoryBySlug: Record<string, BlogCategory> = {
  'certificado-google-build-dynamic-interfaces-ui-websites': 'Formación',
  'steam-girls-community-partner-nerdearla': 'Eventos',
  'steam-girls': 'Eventos',
  'certificado-google-ux-design': 'Formación',
  'encuentro-openai-agentes-ia-umet': 'Eventos',
  'bootcamp-ai-hero-jump-ia': 'Formación',
  'laburatorio-fundacion-banco-nacion-ia-ux-ui': 'Eventos',
  'women-in-tech-argentina-2026': 'Eventos',
  'devopsdays-buenos-aires-2025': 'Eventos',
  '7-aniversario-mujeres-en-ux-valtech': 'Eventos',
  'proyecto-nexus-salesforce-latitud-sur': 'Trabajos',
  'experiencia-formacion-salesforce-fundacion-pescar': 'Formación',
  'dia-mujer-programadora-sap-ada': 'Eventos',
  'nerdearla-2025': 'Eventos',
  'Beca-salesforce-argentina': 'Formación',
};

const linkedInProfileUrl = 'https://www.linkedin.com/in/milagros-lasschar-web-designer/';

export const getBlogCategory = (post: BlogPost): BlogCategory => categoryBySlug[post.slug] ?? 'Trabajos';

export const getLinkedInUrl = (post: BlogPost) => post.linkedinUrl ?? linkedInProfileUrl;

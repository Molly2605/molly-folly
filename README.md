# Molly Folly | Portfolio de Milagros Belén Lasschar

Sitio web profesional y portafolio personal de **Milagros Belén Lasschar**, Software Developer y diseñadora UX/UI. El proyecto presenta sus trabajos, experiencia, formación, certificaciones, publicaciones y servicios en una experiencia responsive, accesible y optimizada para buscadores.

**Sitio publicado:** https://milagros-lasschar-portfolio.netlify.app

## Contenido

- [Acerca del proyecto](#acerca-del-proyecto)
- [Funcionalidades](#funcionalidades)
- [Secciones del sitio](#secciones-del-sitio)
- [Tecnologías](#tecnologias)
- [Requisitos](#requisitos)
- [Instalación](#instalacion)
- [Variables de entorno](#variables-de-entorno)
- [Comandos disponibles](#comandos-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Despliegue](#despliegue)
- [Calidad, SEO y accesibilidad](#calidad-seo-y-accesibilidad)
- [Contacto](#contacto)

## Acerca del proyecto

Molly Folly funciona como una plataforma central para mostrar el perfil profesional de Milagros y sus capacidades en:

- Desarrollo web con React, Next.js y TypeScript.
- Diseño UX/UI, investigación de usuarios y prototipado.
- Branding, identidad visual, ilustración y packaging.
- Desarrollo Salesforce CRM.
- Automatización e inteligencia artificial.
- Formación continua, cursos y certificaciones.

La aplicación utiliza el App Router de Next.js y combina datos locales con componentes reutilizables para mantener una navegación rápida y una estructura fácil de ampliar.

## Funcionalidades

- Sitio responsive con enfoque mobile-first.
- Navegación multisección y rutas dinámicas para proyectos y artículos.
- Portfolio organizado por proyectos individuales.
- Casos de estudio con imágenes, procesos y herramientas utilizadas.
- Blog técnico y profesional.
- Sección de educación y certificaciones.
- Versiones bilingües de contenido en español e inglés.
- Formulario de contacto conectado con Resend.
- Herramientas de accesibilidad.
- Modo de contenido para Argentina.
- Metadatos SEO, Open Graph y datos estructurados con Schema.org.
- Sitemap y carga optimizada de imágenes.
- Animaciones, transiciones y componentes visuales adaptados a la identidad del portfolio.

## Secciones del sitio

| Ruta | Descripción |
| --- | --- |
| `/` | Presentación principal, servicios destacados y trabajos seleccionados |
| `/about` | Trayectoria profesional, intereses y perfil personal |
| `/about/education` | Estudios, capacitaciones y certificaciones |
| `/portfolio` | Listado de proyectos y casos de trabajo |
| `/portfolio/[slug]` | Detalle individual de cada proyecto |
| `/blog` | Índice de artículos |
| `/blog/[slug]` | Artículo completo |
| `/contact` | Formulario de contacto |
| `/software-developer` | Perfil y servicios de desarrollo de software |
| `/developer` | Servicios de desarrollo con tecnologías web |
| `/ux-ui` | Servicios de diseño UX/UI |
| `/diseno` | Servicios de diseño gráfico |
| `/design` | Versión inglesa de los servicios de diseño |
| `/privacy` | Política de privacidad |
| `/terms` | Términos y condiciones |

## Tecnologías

- **Framework:** Next.js 15 con App Router
- **Lenguaje:** TypeScript
- **UI:** React 18
- **Estilos:** CSS Modules y Tailwind CSS
- **Fuentes:** Inter, Manrope, Montserrat y Playfair Display
- **Email:** Resend
- **Despliegue:** Netlify y AWS Amplify
- **Control de versiones:** Git y GitHub

## Requisitos

- Node.js 18 o superior
- npm 9 o superior
- Una API key de Resend si se quiere probar el envío de mensajes

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/Molly2605/molly-folly.git
cd molly-folly
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo local `.env.local` en la raíz del proyecto:

```env
RESEND_API_KEY=tu_clave_secreta_de_resend
```

Reemplaza el texto de ejemplo en tu archivo local; nunca pegues una clave real en este README ni en un archivo que vayas a versionar.

4. Inicia el servidor de desarrollo:

```bash
npm run dev
```

5. Abre http://localhost:3000 en el navegador.

## Variables de entorno

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `RESEND_API_KEY` | Sí, para enviar mensajes desde el formulario | Clave privada de Resend que utiliza la API de contacto en el servidor |

### Seguridad de credenciales

- Usa `.env.local` para el desarrollo local. Este archivo está excluido de Git.
- En producción, configura `RESEND_API_KEY` en el panel de variables de entorno de Netlify o AWS Amplify; no la incluyas en el código ni en el repositorio.
- Mantén la clave solo en el servidor. No uses el prefijo `NEXT_PUBLIC_` para esta variable: las variables con ese prefijo pueden exponerse al navegador.
- Si una clave se subió a GitHub o se compartió públicamente, revócala y genera una nueva en Resend de inmediato. Borrar el valor del archivo o del commit más reciente no invalida una clave expuesta ni la elimina del historial de Git.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Ejecuta el proyecto en modo desarrollo |
| `npm run build` | Genera el build de producción |
| `npm start` | Inicia el build generado |
| `npm run lint` | Ejecuta las comprobaciones de lint disponibles |

Antes de realizar un despliegue, se recomienda ejecutar:

```bash
npm run lint
npm run build
```

## Estructura del proyecto

```text
app/
  api/contact/       # Endpoint de envío de mensajes
  about/             # Perfil y formación
  blog/              # Contenido y rutas dinámicas del blog
  contact/           # Página y formulario de contacto
  portfolio/         # Datos y casos de estudio del portfolio
  developer/         # Página de desarrollo web
  software-developer/ # Página de desarrollo de software
  ux-ui/             # Servicios UX/UI
  diseno/            # Servicios de diseño
  design/            # Servicios en inglés
  layout.tsx         # Layout global y metadatos
  page.tsx           # Página de inicio
  sitemap.ts         # Generación del sitemap

components/          # Componentes y estilos reutilizables
public/
  cv/                # Currículum
  images/
    blog/            # Imagenes de publicaciones
    certificates/    # Certificados
    personal/        # Recursos personales
    work/            # Imagenes de proyectos
```

## Despliegue

### Netlify

1. Importa el repositorio desde GitHub.
2. Configura `npm run build` como comando de construcción.
3. Configura `RESEND_API_KEY` en las variables de entorno del sitio.
4. Publica la rama principal.

### AWS Amplify

El repositorio incluye `amplify.jsonc` y `amplify.yml` para configurar el despliegue con AWS Amplify.

## Calidad, SEO y accesibilidad

El proyecto mantiene una base orientada a:

- HTML semántico y estructura de encabezados clara.
- Contraste y navegación compatibles con WCAG AA.
- Diseños responsive y componentes adaptados a pantallas pequeñas.
- Metadatos por página y datos estructurados.
- Imágenes optimizadas con los recursos nativos de Next.js.
- Tipografías con `display: swap`.
- Sitemap para facilitar la indexación.
- Código modular y componentes reutilizables.
- Rendimiento, estabilidad y experiencia de usuario.

## Contacto

- **LinkedIn:** https://www.linkedin.com/in/milagros-lasschar-software-developer/
- **GitHub:** https://github.com/Molly2605
- **Portfolio:** https://milagros-lasschar-portfolio.netlify.app

## Licencia

Este proyecto es privado y de uso propietario. No se autoriza su reutilización comercial ni la distribución de su contenido sin permiso.

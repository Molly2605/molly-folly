import Image from 'next/image';
import styles from './page.module.css';

const certificates = [
    {
        id: 8,
        title: 'IA HERO Bootcamp',
        institution: 'BANCO GALICIA | JUMP EDUCACION | MEDIA CHICAS',
        year: '2026',
        image: '/images/certificates/bootcamp-certificated-IA-HERO.png',
    },
    {
        id: 7,
        title: 'SEO Para IA y Google',
        institution: 'BIG SCHOOL',
        year: '2026',
        image: '/images/certificates/certificado-milagros-lasschar-seo.jpg',
    },
    {
        id: 6,
        title: 'Formación Análisis de datos',
        institution: 'UNICORN ACADEMY',
        year: '2023',
        image: '/images/certificates/unicorn-academy-data-analysis.png',
    },
    {
        id: 5,
        title: 'Admin CRM Salesforce',
        institution: 'SALESFORCE',
        year: '2023',
        image: '/images/certificates/usal-certificate-salesforce.jpg',
    },
    {
        id: 4,
        title: 'Desarrollo Web',
        institution: 'ADA IT WOMEN',
        year: '2024-2025',
        image: '/images/certificates/adaitw-certificate-frontend.jpg',
    },
    {
        id: 3,
        title: 'Diseño UX/UI',
        institution: 'ADA IT WOMEN',
        year: '2024',
        image: '/images/certificates/adaitw-certificate-ux-ui.jpg',
    },
    {
        id: 2,
        title: 'Advertising Essentials',
        institution: 'PINTEREST',
        year: '2024',
        image: '/images/certificates/pinterest-certificate-1.jpg',
    },
    {
        id: 1,
        title: 'Diplomatura en programación Fullstack',
        institution: 'UNIVERSIDAD TECNOLÓGICA NACIONAL',
        year: '2020-2021',
        image: '/images/certificates/utn-certificate-fullstack.jpg',
    },
];

export default function Education() {
    return (
        <div className={styles.education}>
            <div className={styles.container}>

                {/* Header */}
                <section className={styles.header}>
                    <h1 className={styles.title}>Formación</h1>
                    <p className={styles.subtitle}>
                        Diplomaturas y Certificaciones que construyen mi perfil profesional
                    </p>
                </section>

                {/* Grid */}
                <section className={styles.grid}>
                    {certificates.map((cert) => (
                        <div key={cert.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={cert.image}
                                    alt={cert.title}
                                    fill
                                    className={styles.image}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                                />
                            </div>

                            <div className={styles.info}>
                                <h3 className={styles.cardTitle}>{cert.title}</h3>
                                <p className={styles.cardMeta}>
                                    {cert.institution} — {cert.year}
                                </p>
                            </div>
                        </div>
                    ))}
                </section>

            </div>
        </div>
    );
}

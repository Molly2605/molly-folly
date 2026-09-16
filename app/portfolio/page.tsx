'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { portfolioItems } from './data';
import { useLanguage } from '@/components/LanguageProvider';

export default function Portfolio() {
  const { locale } = useLanguage();
  const [filter, setFilter] = useState<'All' | 'UX/UI' | 'Development'>('All');

  const categories = ['All', 'UX/UI', 'Development'] as const;

  const filteredItems =
    filter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) =>
        (Array.isArray(item.category) ? item.category : [item.category]).includes(filter)
      );

  return (
    <div className={styles.portfolio}>
      <div className={styles.container}>

        {/* Header */}
        <section className={styles.header}>
          <p className={styles.eyebrow}>{locale === 'en' ? 'Selected work' : 'Selección de trabajos'}</p>
          <h1 className={styles.title}>
            Portfolio
          </h1>

          <p className={styles.subtitle}>
            {locale === 'en' ? 'Design and web development projects' : 'Proyectos de diseño y desarrollo web'}
          </p>
        </section>

        {/* Filters */}
        <section className={styles.filters} aria-label={locale === 'en' ? 'Project filters' : 'Filtros de proyectos'}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${filter === category
                  ? styles.active
                  : ''
                }`}
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
            >
              {category === 'All' ? (locale === 'en' ? 'All' : 'Todos') : category === 'Development' ? (locale === 'en' ? 'Development' : 'Desarrollo') : category}
            </button>
          ))}
        </section>

        {/* Grid */}
        <section className={styles.grid} aria-live="polite">
          {filteredItems.map((item) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.slug}`}
              className={styles.item}
            >
              <div className={styles.imageContainer}>
                <Image
                  src={item.previewImage}
                  alt={item.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 968px) 50vw, 33vw"
                />

                <div className={styles.overlay}>
                  <h3 className={styles.itemTitle}>
                    {item.title}
                  </h3>

                  <p className={styles.itemCategory}>
                    {item.category}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}

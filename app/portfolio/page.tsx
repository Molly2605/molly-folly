'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

const portfolioItems = [
  {
    id: 1,
    slug: 'latitud-sur',
    title: 'Latitud Sur',
    category: 'Development',
    image: '/images/work/latitud-sur/latitud-sur-preview.png',
  },
  {
    id: 10,
    slug: 'ikigai',
    title: 'Ikigai',
    category: 'ux/ui',
    image: '/images/work/ikigai/ikigai-preview.png',
  },
  {
    id: 2,
    slug: 'mi-primer-portfolio-web',
    title: 'Mi primer PORTFOLIO WEB',
    category: 'Development',
    image: '/images/personal/portfolio-img.png',
  },
  {
    id: 3,
    slug: 'e-commerce',
    title: 'E-COMMERCE',
    category: 'Development',
    image: '/images/work/e-shop/shop-img.png',
  },
  {
    id: 4,
    slug: 'keynova',
    title: 'KEYNOVA',
    category: 'Development',
    image: '/images/work/keynova/keynova-img.png',
  },
  {
    id: 5,
    slug: 'ia-maev',
    title: 'IA:maev',
    category: 'UX/UI',
    image: '/images/work/maev-ia/maev-img.png',
  },
  {
    id: 6,
    slug: 'vesper',
    title: 'Vesper',
    category: 'Development',
    image: '/images/work/latitud-sur/latitud-img.png',
  },
  {
    id: 7,
    slug: 'atlas',
    title: 'Atlas',
    category: 'UX/UI',
    image: '/images/work/latitud-sur/latitud-img.png',
  },
  {
    id: 8,
    slug: 'zenith',
    title: 'Zenith',
    category: 'Development',
    image: '/images/work/latitud-img.png',
  },
  {
    id: 9,
    slug: 'zenith-2',
    title: 'Zenith',
    category: 'Development',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'UX/UI', 'Development'];

  const filteredItems =
    filter === 'All'
      ? portfolioItems
      : portfolioItems.filter(
        (item) => item.category === filter
      );

  return (
    <div className={styles.portfolio}>
      <div className={styles.container}>

        {/* Header */}
        <section className={styles.header}>
          <h1 className={styles.title}>
            Portfolio
          </h1>

          <p className={styles.subtitle}>
            Proyectos de UX/UI y desarrollo web
          </p>
        </section>

        {/* Filters */}
        <section className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${filter === category
                  ? styles.active
                  : ''
                }`}
              onClick={() =>
                setFilter(category)
              }
            >
              {category}
            </button>
          ))}
        </section>

        {/* Grid */}
        <section className={styles.grid}>
          {filteredItems.map((item) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.slug}`}
              className={styles.item}
            >
              <div className={styles.imageContainer}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.image}
                  style={{
                    objectFit: 'contain'
                  }}
                />

                <div className={styles.overlay}>
                  <h3 className={styles.itemTitle}>
                    {item.title}
                  </h3>

                  <p
                    className={
                      styles.itemCategory
                    }
                  >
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
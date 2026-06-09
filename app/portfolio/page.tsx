'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

const portfolioItems = [
  {
    id: 1,
    title: 'Latitud Sur',
    category: 'Development',
     image: '/images/latitud-img.png',
  },
  {
    id: 2,
    title: 'Mi primer PORTFOLIO WEB',
    category: 'Development',
    image: '/images/portfolio-img.png',
  },
  {
    id: 3,
    title: 'E-COMMERCE',
    category: 'Development',
    image: '/images/shop-img.png',
  },
  {
    id: 4,
    title: 'KEYNOVA',
    category: 'Development',
    image: '/images/keynova-img.png',
  },
  {
    id: 5,
    title: 'IA:maev ',
    category: 'UX/UI',
    image: '/images/maev-img.png',
  },
  {
    id: 6,
    title: 'Vesper',
    category: 'Development',
    image: '/images/latitud-img.png',
  },
  {
    id: 7,
    title: 'Atlas',
    category: 'UX/UI',
    image: '/images/latitud-img.png',
  },
  {
    id: 8,
    title: 'Zenith',
    category: 'Development',
    image: '/images/latitud-img.png',
  },
    {
    id: 9,
    title: 'Zenith',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'UX/UI', 'Development'];

  const filteredItems =
    filter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  return (
    <div className={styles.portfolio}>
      <div className={styles.container}>
        
        {/* Header */}
        <section className={styles.header}>
          <h1 className={styles.title}>Portfolio</h1>
          <p className={styles.subtitle}>
            Proyectos de UX/UI y desarrollo web
          </p>
        </section>

        {/* Filters */}
        <section className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${
                filter === category ? styles.active : ''
              }`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </section>

        {/* Grid */}
        <section className={styles.grid}>
          {filteredItems.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.imageContainer}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.image}
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemCategory}>{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}
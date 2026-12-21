'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { blogPosts, getBlogCategory, type BlogCategory } from '@/app/about/blog/data';
import styles from '@/app/about/blog/page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

export default function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'Todos'>('Todos');
  const categories: Array<BlogCategory | 'Todos'> = ['Todos', 'Formación', 'Eventos', 'Trabajos'];
  const filteredPosts = selectedCategory === 'Todos'
    ? blogPosts
    : blogPosts.filter((post) => getBlogCategory(post) === selectedCategory);

  return (
    <div className={styles.blog}>
      <div className={styles.container}>
        <section className={styles.header}>
          <h1 className={styles.title} data-heading="script-title">Blog</h1>
          <p className={styles.subtitle}><TranslatedText es="Pensamientos sobre diseño y desarrollo web" en="Thoughts on design and web development" /></p>
        </section>
        <div className={styles.filters} role="group" aria-label="Filtrar artículos por categoría">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.filterButton} ${selectedCategory === category ? styles.activeFilter : ''}`}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              <TranslatedText
                es={category}
                en={category === 'Todos' ? 'All' : category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'}
              />
            </button>
          ))}
        </div>
        <section className={styles.list} aria-label="Blog articles">
          {filteredPosts.map((post) => {
            const category = getBlogCategory(post);
            return (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className={styles.post}>
                  {post.image ? (
                    <div className={`${styles.imageWrapper} ${post.imageFit === 'contain' ? styles.containThumbnail : ''}`} data-image-ratio={post.imageRatio}>
                      <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                    </div>
                  ) : (
                    <div className={`${styles.imageWrapper} ${styles.imagePlaceholder}`} aria-hidden="true" />
                  )}
                  <div className={styles.content}>
                    <span className={`${styles.tag} ${styles[`tag${category}`]}`}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
                    <h2 className={styles.postTitle}>{post.title}</h2>
                    <p className={styles.postExcerpt}>{post.excerpt}</p>
                    <span className={styles.postMeta}>{post.date}</span>
                  </div>
                </article>
              </Link>
            );
          })}
        </section>
      </div>
    </div>
  );
}

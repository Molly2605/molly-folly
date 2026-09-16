import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, getBlogCategory } from './data';
import styles from './page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

export default function Blog() {
  return (
    <main className={styles.blog}>
      <div className={styles.container}>
        <section className={styles.header}>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}><TranslatedText es="Pensamientos sobre diseño y desarrollo web" en="Thoughts on design and web development" /></p>
        </section>
        <section className={styles.list} aria-label="Blog articles">
          {blogPosts.map((post) => {
            const category = getBlogCategory(post);
            return (
              <Link key={post.slug} href={`/about/blog/${post.slug}`}>
                <article className={styles.post}>
                  <div className={styles.imageWrapper}>
                    <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                  </div>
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
    </main>
  );
}

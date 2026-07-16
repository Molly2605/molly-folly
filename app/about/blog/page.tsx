import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, getBlogCategory } from './data';
import styles from './page.module.css';

export default function Blog() {
  return (
    <main className={styles.blog}>
      <div className={styles.container}>
        <section className={styles.header}>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}>Pensamientos sobre diseño y desarrollo web</p>
        </section>
        <section className={styles.list} aria-label="Artículos del blog">
          {blogPosts.map((post) => {
            const category = getBlogCategory(post);
            return (
              <Link key={post.slug} href={`/about/blog/${post.slug}`}>
                <article className={styles.post}>
                  <div className={styles.imageWrapper}>
                    <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                  </div>
                  <div className={styles.content}>
                    <span className={`${styles.tag} ${styles[`tag${category}`]}`}>{category}</span>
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

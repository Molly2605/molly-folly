import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

const posts = [
  {
    slug: 'diseno-a-frontend',
    title: 'De diseño a frontend',
    excerpt: 'Mi transición del diseño a la programación.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    date: '2024',
  },
  {
    slug: 'proceso-ux-ui',
    title: 'Mi proceso UX/UI',
    excerpt: 'Cómo paso de idea a interfaz.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    date: '2024',
  },
];

export default function Blog() {
  return (
    <div className={styles.blog}>
      <div className={styles.container}>

        <section className={styles.header}>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}>
            Pensamientos sobre diseño y desarrollo
          </p>
        </section>

        <section className={styles.list}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/about/blog/${post.slug}`}>
              <article className={styles.post}>

                <div className={styles.imageWrapper}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className={styles.image}
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <div className={styles.content}>
                  <h2 className={styles.postTitle}>{post.title}</h2>
                  <p className={styles.postExcerpt}>{post.excerpt}</p>
                  <span className={styles.postMeta}>{post.date}</span>
                </div>

              </article>
            </Link>
          ))}
        </section>

      </div>
    </div>
  );
}
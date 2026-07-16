import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogCategory, getLinkedInUrl } from '../data';
import styles from './page.module.css';

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const category = getBlogCategory(post);

  return (
    <article className={styles.postPage}>
      <Link href="/about/blog" className={styles.backLink}>← Volver al blog</Link>
      <div className={styles.meta}>
        <span className={`${styles.tag} ${styles[`tag${category}`]}`}>{category}</span>
        <span>{post.date}</span>
      </div>
      <h1>{post.title}</h1>
      {post.content.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <a className={styles.linkedinButton} href={getLinkedInUrl(post)} target="_blank" rel="noopener noreferrer">
        Ver en LinkedIn <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

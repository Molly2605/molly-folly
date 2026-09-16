import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogCategory, getLinkedInUrl } from '../data';
import styles from './page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const category = getBlogCategory(post);

  return (
    <article className={styles.postPage}>
      <Link href="/about/blog" className={styles.backLink}>← <TranslatedText es="Volver al blog" en="Back to blog" /></Link>
      <div className={styles.meta}>
        <span className={`${styles.tag} ${styles[`tag${category}`]}`}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
        <span>{post.date}</span>
      </div>
      <h1>{post.title}</h1>
      {post.content.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <a className={styles.linkedinButton} href={getLinkedInUrl(post)} target="_blank" rel="noopener noreferrer">
        <TranslatedText es="Ver en LinkedIn" en="View on LinkedIn" /> <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

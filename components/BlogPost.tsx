import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogCategory, getLinkedInUrl } from '@/app/about/blog/data';
import styles from '@/app/about/blog/[slug]/page.module.css';
import { TranslatedText } from '@/components/LanguageProvider';

export function generateBlogPostParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export default function BlogPost({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const category = getBlogCategory(post);

  return (
    <article className={styles.postPage}>
      <Link href="/blog" className={styles.backLink}>← <TranslatedText es="Volver al blog" en="Back to blog" /></Link>
      <div className={styles.meta}>
        <span className={`${styles.tag} ${styles[`tag${category}`]}`}><TranslatedText es={category} en={category === 'Formación' ? 'Training' : category === 'Eventos' ? 'Events' : 'Work'} /></span>
        <span>{post.date}</span>
      </div>
      <h1>{post.title}</h1>
      {post.subtitle && <p className={styles.subtitle}>{post.subtitle}</p>}
      {post.image ? (
        <div className={styles.featureImage} role="img" aria-label={post.title}>
          <Image src={post.image} alt="" fill sizes="(max-width: 800px) 100vw, 800px" priority />
        </div>
      ) : (
        <div className={`${styles.featureImage} ${styles.imagePlaceholder}`} role="img" aria-label="Espacio reservado para una fotografía" />
      )}
      <div className={styles.articleContent}>
        {post.content.split(/\n\s*\n/).map((block, index) => {
          const lines = block.split('\n').filter(Boolean);
          const isList = lines.every((line) => line.trimStart().startsWith('- '));

          if (isList) {
            return (
              <ul key={index}>
                {lines.map((line, lineIndex) => (
                  <li key={lineIndex}>{renderInline(line.trimStart().slice(2))}</li>
                ))}
              </ul>
            );
          }

          return <p key={index}>{renderInline(lines.join(' '))}</p>;
        })}
      </div>
      <a className={styles.linkedinButton} href={getLinkedInUrl(post)} target="_blank" rel="noopener noreferrer">
        <TranslatedText es="Ver en LinkedIn" en="View on LinkedIn" /> <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function renderInline(text: string) {
  return text.split(/(\*\*.+?\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
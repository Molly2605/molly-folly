import BlogPost, { generateBlogPostParams } from '@/components/BlogPost';

export function generateStaticParams() {
  return generateBlogPostParams();
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  return <BlogPost slug={params.slug} />;
}
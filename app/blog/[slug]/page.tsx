import BlogPost, { generateBlogPostParams } from '@/components/BlogPost';

export function generateStaticParams() {
  return generateBlogPostParams();
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogPost slug={slug} />;
}

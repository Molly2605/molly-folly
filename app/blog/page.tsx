import type { Metadata } from 'next';
import BlogIndex from '@/components/BlogIndex';

export const metadata: Metadata = {
  title: 'Blog',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return <BlogIndex />;
}
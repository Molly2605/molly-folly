import type { Metadata } from 'next';
import DeveloperPage from '../developer/page';

export const metadata: Metadata = {
  title: 'Software Developer',
  description:
    'Conocé mi experiencia como Software Developer con React, Next.js y TypeScript, desarrollo de productos digitales, APIs y automatización.',
  alternates: { canonical: '/software-developer' },
};

export default function SoftwareDeveloper() {
  return <DeveloperPage />;
}
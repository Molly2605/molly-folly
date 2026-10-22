'use client';

import { useEffect, type ReactNode } from 'react';
import styles from './HomeReveal.module.css';

type HomeRevealProps = {
  children: ReactNode;
};

export default function HomeReveal({ children }: HomeRevealProps) {
  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-scroll-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('has-scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-scroll-reveal');
    };
  }, []);

  return <div className={styles.experience}>{children}</div>;
}

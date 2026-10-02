'use client';

import { useEffect, useState, type ReactNode } from 'react';
import styles from './HomeReveal.module.css';

type HomeRevealProps = {
  children: ReactNode;
  images: string[];
};

export default function HomeReveal({ children, images }: HomeRevealProps) {
  const [isReady, setIsReady] = useState(false);

  const setLoadingState = (loading: boolean) => {
    const nextState = loading ? 'true' : 'false';
    document.documentElement.dataset.loading = nextState;
    document.body.dataset.loading = nextState;
  };

  useEffect(() => {
    setLoadingState(true);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsReady(true);
      setLoadingState(false);
      const revealItems = document.querySelectorAll('[data-scroll-reveal]');
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    let isMounted = true;
    const startedAt = performance.now();
    const uniqueImages = [...new Set(images)];
    let curtainTimer: number | undefined;

    const preloadImage = (source: string) => new Promise<void>((resolve) => {
      const image = new window.Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = source;
    });

    Promise.all(uniqueImages.map(preloadImage)).finally(() => {
      const elapsed = performance.now() - startedAt;
      const remainingDelay = Math.max(0, 600 - elapsed);
      window.setTimeout(() => {
        if (isMounted) {
          setIsReady(true);
          curtainTimer = window.setTimeout(() => {
            setLoadingState(false);
          }, 750);
        }
      }, remainingDelay);
    });

    const revealItems = document.querySelectorAll('[data-scroll-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      isMounted = false;
      window.clearTimeout(curtainTimer);
      revealItems.forEach((item) => observer.unobserve(item));
    };
  }, [images]);

  return (
    <div className={`${styles.experience} ${isReady ? styles.ready : ''}`}>
      <div className={styles.loader} aria-hidden={isReady}>
        <div className={`${styles.curtain} ${styles.curtainLeft}`} />
        <div className={`${styles.curtain} ${styles.curtainRight}`} />
        <div className={styles.loaderContent} role="status" aria-live="polite">
          <p className={styles.name}>
            <span className={styles.editorialName}>
              <span className={styles.loaderNameTop}>Milagros Belén</span>
              <span className={styles.loaderSurnameRow}>
                <span className={styles.loaderLasschar}>
                  <span className={styles.loaderL}>L</span>
                  <span className={styles.loaderSurname}>asschar.</span>
                </span>
              </span>
            </span>
            <span className={styles.argentinaName}><span className={styles.nameFirst}>Milagros Belén</span> <span className={styles.nameLast}>Lasschar.</span></span>
          </p>
          <div className={styles.throbber} aria-label="Cargando inicio">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}

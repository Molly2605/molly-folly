'use client';

import { useEffect, useState, type ReactNode } from 'react';
import styles from './HomeReveal.module.css';

type HomeRevealProps = {
  children: ReactNode;
  images: string[];
};

export default function HomeReveal({ children, images }: HomeRevealProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsReady(true);
      return;
    }

    let isMounted = true;
    const startedAt = performance.now();
    const uniqueImages = [...new Set(images)];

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
        if (isMounted) setIsReady(true);
      }, remainingDelay);
    });

    return () => {
      isMounted = false;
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
              <span className={styles.loaderMilagros}>MILAGROS</span>
              <span className={styles.loaderSurnameRow}><span className={styles.loaderB}>B.</span><span className={styles.loaderLasschar}><span className={styles.loaderL}>L</span><span>asschar.</span></span></span>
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

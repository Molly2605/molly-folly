'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './PageLoader.module.css';

export default function PageLoader() {
  const [isReady, setIsReady] = useState(false);
  const isLoading = !isReady;

  useEffect(() => {
    const readyTimer = window.setTimeout(() => setIsReady(true), 250);
    return () => window.clearTimeout(readyTimer);
  }, []);

  return (
    <div className={`${styles.loader} ${isLoading ? '' : styles.ready}`} aria-hidden={!isLoading}>
      <div className={`${styles.curtain} ${styles.curtainLeft}`} />
      <div className={`${styles.curtain} ${styles.curtainRight}`} />
      <div className={styles.loaderContent} role="status" aria-live="polite">
        <Image
          src="/images/personal/full-name-curive.png"
          alt=""
          width={1200}
          height={600}
          priority
          sizes="(max-width: 768px) 72vw, 480px"
          className={styles.loaderName}
        />
        <span className={styles.throbber} aria-label="Cargando página">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}

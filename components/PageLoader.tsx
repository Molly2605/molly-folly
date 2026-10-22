'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './PageLoader.module.css';

function waitForImage(image: HTMLImageElement): Promise<void> {
  image.loading = 'eager';
  return image.decode().then(
    () => undefined,
    () => undefined,
  );
}

function getBackgroundImageUrls() {
  const urls = new Set<string>();
  const urlPattern = /url\((?:"|')?(.*?)(?:"|')?\)/g;

  document.querySelectorAll<HTMLElement>('body *').forEach((element) => {
    const backgroundImage = window.getComputedStyle(element).backgroundImage;
    let match: RegExpExecArray | null;

    while ((match = urlPattern.exec(backgroundImage)) !== null) {
      if (match[1]) urls.add(match[1]);
    }
  });

  return [...urls];
}

function waitForBackgroundImage(source: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new window.Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = source;
  });
}

export default function PageLoader() {
  const [isReady, setIsReady] = useState(false);
  const isLoading = !isReady;

  useEffect(() => {
    let isActive = true;
    let readyTimer: number | undefined;
    const startedAt = performance.now();
    const pageImages = [...document.images];
    const backgroundImages = getBackgroundImageUrls();

    Promise.all([
      ...pageImages.map(waitForImage),
      ...backgroundImages.map(waitForBackgroundImage),
      document.fonts.ready.then(
        () => undefined,
        () => undefined,
      ),
    ]).then(() => {
      const remainingDelay = Math.max(0, 500 - (performance.now() - startedAt));
      readyTimer = window.setTimeout(() => {
        if (isActive) setIsReady(true);
      }, remainingDelay);
    });

    return () => {
      isActive = false;
      window.clearTimeout(readyTimer);
    };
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

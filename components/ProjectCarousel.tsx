'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './ProjectCarousel.module.css';

interface ProjectCarouselProps {
  images: string[];
  title: string;
  label: string;
}

export default function ProjectCarousel({ images, title, label }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;

  if (total === 0) return null;

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? total - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
  };

  return (
    <div className={styles.carousel} aria-roledescription="carousel" aria-label={label}>
      <div className={styles.viewport}>
        {images.map((image, index) => (
          <div className={activeIndex === index ? styles.slideActive : styles.slide} key={image} aria-hidden={activeIndex !== index}>
            <Image
              src={image}
              alt={title + ': ' + label + ' ' + (index + 1)}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className={styles.image}
              priority={index === 0}
            />
          </div>
        ))}
        <button className={styles.navButton + ' ' + styles.previous} type="button" onClick={goToPrevious} aria-label="Ver imagen anterior">
          ‹
        </button>
        <button className={styles.navButton + ' ' + styles.next} type="button" onClick={goToNext} aria-label="Ver imagen siguiente">
          ›
        </button>
      </div>

      <div className={styles.meta} aria-live="polite">
        <span>{activeIndex + 1} / {total}</span>
        <div className={styles.dots} aria-hidden="true">
          {images.map((image, index) => (
            <span key={image + '-dot'} className={activeIndex === index ? styles.dotActive : styles.dot} />
          ))}
        </div>
      </div>

      <div className={styles.thumbs} aria-label="Seleccionar imagen">
        {images.map((image, index) => (
          <button
            className={activeIndex === index ? styles.thumbActive : styles.thumb}
            type="button"
            key={image + '-thumb'}
            onClick={() => setActiveIndex(index)}
            aria-label={'Ver imagen ' + (index + 1) + ' de ' + total}
            aria-current={activeIndex === index}
          >
            <Image src={image} alt="" fill sizes="160px" className={styles.thumbImage} />
          </button>
        ))}
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className="font-serif text-2xl">Milagros Lasschar</span>
        </Link>

        {/* Menu */}
        <div className={styles.menu}>

          {/* Servicios */}
          <div
            className={styles.dropdown}
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className={styles.menuItem}>
              Servicios
              <svg
                className={`${styles.arrow} ${isServicesOpen ? styles.open : ''}`}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 4L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className={`${styles.dropdownMenu} ${isServicesOpen ? styles.open : ''}`}>
              <Link
                href="/ux-ui"
                className={styles.dropdownItem}
                onClick={() => setIsServicesOpen(false)}
              >
                Diseño UX/UI
              </Link>

              <Link
                href="/developer"
                className={styles.dropdownItem}
                onClick={() => setIsServicesOpen(false)}
              >
                Desarrollo Web
              </Link>
            </div>
          </div>

          {/* Sobre Mí */}
          <div
            className={styles.dropdown}
            onMouseEnter={() => setIsAboutOpen(true)}
            onMouseLeave={() => setIsAboutOpen(false)}
          >
            <button className={styles.menuItem}>
              Sobre Mí
              <svg
                className={`${styles.arrow} ${isAboutOpen ? styles.open : ''}`}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 4L6 8L10 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className={`${styles.dropdownMenu} ${isAboutOpen ? styles.open : ''}`}>
              <Link
                href="/about"
                className={styles.dropdownItem}
                onClick={() => setIsAboutOpen(false)}
              >
                Sobre mí
              </Link>

              <Link
                href="/about/education"
                className={styles.dropdownItem}
                onClick={() => setIsAboutOpen(false)}
              >
                Educación
              </Link>

              <Link
                href="/about/blog"
                className={styles.dropdownItem}
                onClick={() => setIsAboutOpen(false)}
              >
                Blog
              </Link>
            </div>
          </div>

          {/* Links normales */}
          <Link href="/portfolio" className={styles.menuItem}>
            Portfolio
          </Link>

          <Link href="/contact" className={styles.menuItem}>
            Contacto
          </Link>

        </div>
      </div>
    </nav>
  );
}
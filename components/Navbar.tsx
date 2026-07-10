'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import Image from 'next/image';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
        setIsServicesOpen(false);
        setIsAboutOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>

        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Image
            src="/images/personal/mollyfolly-logo-ver2.png"
            alt="Milagros Lasschar"
            width={80}
            height={80}
            priority
          />
        </Link>

        {/* Menu */}
        <div className={`${styles.menu} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>

          {/* Servicios */}
          <div
            className={styles.dropdown}
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className={styles.menuItem} onClick={() => setIsServicesOpen(!isServicesOpen)}>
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
                onClick={() => {
                  setIsServicesOpen(false);
                  setIsMobileMenuOpen(false);
                }}
              >
                Diseño
              </Link>

              <Link
                href="/developer"
                className={styles.dropdownItem}
                onClick={() => {
                  setIsServicesOpen(false);
                  setIsMobileMenuOpen(false);
                }}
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
            <button className={styles.menuItem} onClick={() => setIsAboutOpen(!isAboutOpen)}>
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
                onClick={() => {
                  setIsAboutOpen(false);
                  setIsMobileMenuOpen(false);
                }}
              >
                Sobre mí
              </Link>

              <Link
                href="/about/education"
                className={styles.dropdownItem}
                onClick={() => {
                  setIsAboutOpen(false);
                  setIsMobileMenuOpen(false);
                }}
              >
                Formación
              </Link>

              {/* click blog
              <Link
                href="/about/blog"
                className={styles.dropdownItem}
                onClick={() => {
                  setIsAboutOpen(false);
                  setIsMobileMenuOpen(false);
                }}
              >
                Blog
              </Link>*/}

            </div>
          </div>

          {/* Links normales */}
          <Link
            href="/portfolio"
            className={styles.menuItem}
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsServicesOpen(false);
              setIsAboutOpen(false);
            }}
          >
            Portfolio
          </Link>

          <Link
            href="/contact"
            className={styles.menuItem}
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsServicesOpen(false);
              setIsAboutOpen(false);
            }}
          >
            Contacto
          </Link>

        </div>

        {/* Hamburger Menu Button */}
        <button
          className={`${styles.hamburger} ${isMobileMenuOpen ? styles.active : ''}`}
          onClick={() => {
            setIsMobileMenuOpen(!isMobileMenuOpen);
            setIsServicesOpen(false);
            setIsAboutOpen(false);
          }}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
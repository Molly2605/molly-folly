'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { useLanguage } from './LanguageProvider';
import { useArgentinaMode } from '@/components/ArgentinaModeProvider';

type MenuKey = 'services' | 'about' | null;

export default function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { isArgentinaMode, toggleArgentinaMode } = useArgentinaMode();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastDirectionCheckY = window.scrollY;

    const updateNavigation = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 12);

      if (currentScrollY <= 80) {
        setIsNavHidden(false);
        lastDirectionCheckY = currentScrollY;
        return;
      }

      if (isMobileMenuOpen || openMenu) {
        setIsNavHidden(false);
        lastDirectionCheckY = currentScrollY;
        return;
      }

      const scrollDelta = currentScrollY - lastDirectionCheckY;
      if (scrollDelta > 8) {
        setIsNavHidden(true);
        lastDirectionCheckY = currentScrollY;
      } else if (scrollDelta < -8) {
        setIsNavHidden(false);
        lastDirectionCheckY = currentScrollY;
      }
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    return () => window.removeEventListener('scroll', updateNavigation);
  }, [isMobileMenuOpen, openMenu]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  const closeAll = () => {
    setIsMobileMenuOpen(false);
    setOpenMenu(null);
  };

  const toggleMenu = (menu: Exclude<MenuKey, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isNavHidden ? styles.hidden : ''}`} aria-label={locale === 'en' ? 'Main navigation' : 'Navegación principal'}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label={locale === 'en' ? 'Go home' : 'Ir al inicio'} onClick={closeAll}>
          <Image
            src="/images/personal/mollyfolly-logo-ver-pink.png"
            alt="Milagros Belén Lasschar"
            width={64}
            height={64}
            priority
            sizes="64px"
          />
        </Link>

        <div id="mobile-navigation" className={`${styles.menu} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
          <div className={styles.dropdown}>
            <button
              className={styles.menuItem}
              onClick={() => toggleMenu('services')}
              aria-expanded={openMenu === 'services'}
              aria-controls="services-menu"
            >
              {locale === 'en' ? 'What I do' : '¿Qué hago?'} <Chevron open={openMenu === 'services'} />
            </button>
            <div id="services-menu" className={`${styles.dropdownMenu} ${openMenu === 'services' ? styles.open : ''}`}>
              <Link href="/design" className={styles.dropdownItem} onClick={closeAll}>{locale === 'en' ? 'Design' : 'Diseño'}</Link>
              <Link href="/software-developer" className={styles.dropdownItem} onClick={closeAll}>{locale === 'en' ? 'Software development' : 'Software development'}</Link>
            </div>
          </div>

          <div className={styles.dropdown}>
            <button
              className={styles.menuItem}
              onClick={() => toggleMenu('about')}
              aria-expanded={openMenu === 'about'}
              aria-controls="about-menu"
            >
              {locale === 'en' ? 'About' : 'Sobre mí'} <Chevron open={openMenu === 'about'} />
            </button>
            <div id="about-menu" className={`${styles.dropdownMenu} ${openMenu === 'about' ? styles.open : ''}`}>
              <Link href="/about" className={styles.dropdownItem} onClick={closeAll}>{locale === 'en' ? 'About me' : 'Sobre mí'}</Link>
              <Link href="/about/education" className={styles.dropdownItem} onClick={closeAll}>{locale === 'en' ? 'Education' : 'Formación'}</Link>
            </div>
          </div>

          <Link href="/portfolio" className={styles.menuItem} onClick={closeAll}>Portfolio</Link>
          <Link href="/blog" className={`${styles.menuItem} ${pathname.startsWith('/blog') ? styles.menuItemActive : ''}`} onClick={closeAll}>Blog</Link>
          <Link href="/contact" className={styles.menuItem} onClick={closeAll}>{locale === 'en' ? 'Contact' : 'Contacto'}</Link>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.argentinaToggle} ${isArgentinaMode ? styles.argentinaModeActive : ''}`}
            onClick={toggleArgentinaMode}
            aria-label={isArgentinaMode ? 'Desactivar modo argentino' : 'Activar modo argentino'}
            aria-pressed={isArgentinaMode}
          >
            <span>{isArgentinaMode ? 'Modo argentino' : 'Tocá para argentinizar'}</span>
          </button>
          <div className={styles.languageSelector} role="group" aria-label={locale === 'en' ? 'Language selector' : 'Selector de idioma'}>
            <button type="button" className={locale === 'es' ? styles.activeLanguage : ''} onClick={() => setLocale('es')} aria-pressed={locale === 'es'} lang="es">ES</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={locale === 'en' ? styles.activeLanguage : ''} onClick={() => setLocale('en')} aria-pressed={locale === 'en'} lang="en">EN</button>
          </div>

          <button
            className={`${styles.hamburger} ${isMobileMenuOpen ? styles.active : ''}`}
            onClick={() => {
              setIsMobileMenuOpen((open) => !open);
              setOpenMenu(null);
            }}
            aria-label={isMobileMenuOpen ? (locale === 'en' ? 'Close menu' : 'Cerrar menú') : (locale === 'en' ? 'Open menu' : 'Abrir menú')}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`${styles.arrow} ${open ? styles.open : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

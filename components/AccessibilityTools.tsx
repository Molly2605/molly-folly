'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageProvider';
import styles from './AccessibilityTools.module.css';

type TextSize = 'normal' | 'large' | 'larger';
type PaletteId = 'vino-lima' | 'oliva-chicle' | 'terracota-cielo' | 'carbon-turquesa' | 'azul-vainilla';
type SpeechStatus = 'idle' | 'speaking' | 'paused';

const textSizeOptions: TextSize[] = ['normal', 'large', 'larger'];
const colorPalettes: Array<{ id: PaletteId; es: string; en: string }> = [
  { id: 'vino-lima', es: 'Vino & lima', en: 'Wine & lime' },
  { id: 'oliva-chicle', es: 'Oliva & chicle', en: 'Olive & bubblegum' },
  { id: 'terracota-cielo', es: 'Terracota & cielo', en: 'Terracotta & sky' },
  { id: 'carbon-turquesa', es: 'Carbón & turquesa', en: 'Charcoal & turquoise' },
  { id: 'azul-vainilla', es: 'Azul & vainilla', en: 'Blue & vanilla' },
];

function isPaletteId(value: string | null): value is PaletteId {
  return colorPalettes.some((palette) => palette.id === value);
}

function splitIntoChunks(text: string, maxWords = 120) {
  const words = text.split(/\s+/);
  const chunks: string[] = [];

  for (let index = 0; index < words.length; index += maxWords) {
    chunks.push(words.slice(index, index + maxWords).join(' '));
  }

  return chunks;
}

export default function AccessibilityTools() {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>('normal');
  const [palette, setPalette] = useState<PaletteId>('vino-lima');
  const [highContrast, setHighContrast] = useState(false);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [preferenceError, setPreferenceError] = useState('');
  const speechChunks = useRef<string[]>([]);
  const speechIndex = useRef(0);

  useEffect(() => {
    let savedPalette: string | null = null;
    try {
      savedPalette = window.localStorage.getItem('portfolio-color-palette');
    } catch {
      // The default palette still works for this visit if storage is unavailable.
    }

    const nextPalette: PaletteId = isPaletteId(savedPalette) ? savedPalette : 'vino-lima';
    setPalette(nextPalette);
    document.documentElement.dataset.palette = nextPalette;
  }, []);

  useEffect(() => {
    const togglePalettes = () => setIsPaletteOpen((open) => !open);
    window.addEventListener('toggle-palette-selector', togglePalettes);
    return () => window.removeEventListener('toggle-palette-selector', togglePalettes);
  }, []);

  const stopReading = useCallback(() => {
    speechChunks.current = [];
    speechIndex.current = 0;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeechStatus('idle');
  }, []);

  const speakNextChunk = useCallback(() => {
    const chunk = speechChunks.current[speechIndex.current];
    if (!chunk) {
      setSpeechStatus('idle');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = locale === 'en' ? 'en-US' : 'es-AR';
    utterance.onstart = () => setSpeechStatus('speaking');
    utterance.onend = () => {
      speechIndex.current += 1;
      speakNextChunk();
    };
    utterance.onerror = (event) => {
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        setSpeechError(
          locale === 'en'
            ? 'The browser could not read this page aloud.'
            : 'El navegador no pudo leer esta página en voz alta.',
        );
        setSpeechStatus('idle');
      }
    };
    window.speechSynthesis.speak(utterance);
  }, [locale]);

  useEffect(() => {
    let savedSize: string | null = null;
    let savedContrast = false;
    try {
      savedSize = window.localStorage.getItem('portfolio-text-size');
      savedContrast = window.localStorage.getItem('portfolio-high-contrast') === 'true';
    } catch {
      setPreferenceError(
        locale === 'en'
          ? 'Accessibility preferences cannot be saved in this browser.'
          : 'No se pueden guardar las preferencias de accesibilidad en este navegador.',
      );
    }

    const nextSize = textSizeOptions.includes(savedSize as TextSize)
      ? (savedSize as TextSize)
      : 'normal';

    setTextSize(nextSize);
    setHighContrast(savedContrast);
    if (nextSize === 'normal') {
      delete document.documentElement.dataset.textSize;
    } else {
      document.documentElement.dataset.textSize = nextSize;
    }
    if (savedContrast) {
      document.documentElement.dataset.contrast = 'high';
    } else {
      delete document.documentElement.dataset.contrast;
    }
    setSpeechSupported('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
  }, [locale]);

  useEffect(() => {
    stopReading();
    setSpeechError('');
  }, [locale, pathname, stopReading]);

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const changeTextSize = (nextSize: TextSize) => {
    setTextSize(nextSize);
    if (nextSize === 'normal') {
      delete document.documentElement.dataset.textSize;
    } else {
      document.documentElement.dataset.textSize = nextSize;
    }
    try {
      window.localStorage.setItem('portfolio-text-size', nextSize);
      setPreferenceError('');
    } catch {
      setPreferenceError(
        locale === 'en'
          ? 'This text size will only be kept for this visit.'
          : 'Este tamaño de texto se mantendrá solo durante esta visita.',
      );
    }
  };

  const changePalette = (nextPalette: PaletteId) => {
    setPalette(nextPalette);
    document.documentElement.dataset.palette = nextPalette;
    try {
      window.localStorage.setItem('portfolio-color-palette', nextPalette);
      setPreferenceError('');
    } catch {
      setPreferenceError(
        locale === 'en'
          ? 'This palette will only be kept for this visit.'
          : 'Esta paleta se mantendrá solo durante esta visita.',
      );
    }
  };

  const toggleContrast = () => {
    const nextContrast = !highContrast;
    setHighContrast(nextContrast);
    if (nextContrast) {
      document.documentElement.dataset.contrast = 'high';
    } else {
      delete document.documentElement.dataset.contrast;
    }
    try {
      window.localStorage.setItem('portfolio-high-contrast', String(nextContrast));
      setPreferenceError('');
    } catch {
      setPreferenceError(
        locale === 'en'
          ? 'This contrast setting will only be kept for this visit.'
          : 'Este ajuste de contraste se mantendrá solo durante esta visita.',
      );
    }
  };

  const startReading = () => {
    const mainContent = document.getElementById('main-content')?.innerText.trim();
    if (!mainContent) {
      setSpeechError(
        locale === 'en'
          ? 'There is no page content available to read.'
          : 'No hay contenido disponible para leer.',
      );
      return;
    }

    setSpeechError('');
    window.speechSynthesis.cancel();
    speechChunks.current = splitIntoChunks(mainContent);
    speechIndex.current = 0;
    speakNextChunk();
  };

  const isEnglish = locale === 'en';

  return (
    <>
      <a className="skip-link" href="#main-content">
        {isEnglish ? 'Skip to main content' : 'Saltar al contenido principal'}
      </a>

      <div className={styles.tools}>
        <section
          className={`${styles.panel} ${styles.palettePanel}`}
          id="palette-panel"
          aria-labelledby="palette-title"
          hidden={!isPaletteOpen}
        >
          <h2 className={styles.title} id="palette-title">
            {isEnglish ? 'Choose your palette' : 'Elegí tu paleta'}
          </h2>
          <fieldset className={styles.group}>
            <legend className={styles.visuallyHidden}>
              {isEnglish ? 'Available palettes' : 'Paletas disponibles'}
            </legend>
            <div className={styles.paletteOptions}>
              {colorPalettes.map((option) => (
                <button
                  className={styles.paletteButton}
                  key={option.id}
                  type="button"
                  data-palette={option.id}
                  onClick={() => changePalette(option.id)}
                  aria-pressed={palette === option.id}
                >
                  <span className={styles.paletteSwatch} aria-hidden="true" />
                  <span>{isEnglish ? option.en : option.es}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <p className={styles.helpText}>
            {isEnglish
              ? 'Palettes are suspended while high contrast is on.'
              : 'Las paletas quedan suspendidas mientras está activo el alto contraste.'}
          </p>
        </section>

          <section
            className={styles.panel}
            id="accessibility-panel"
            aria-labelledby="accessibility-title"
            hidden={!isOpen}
          >
            <h2 className={styles.title} id="accessibility-title">
              {isEnglish ? 'Accessibility' : 'Accesibilidad'}
            </h2>

            <fieldset className={styles.group}>
              <legend>{isEnglish ? 'Text size' : 'Tamaño del texto'}</legend>
              <div className={styles.textSizeOptions}>
                {textSizeOptions.map((size, index) => (
                  <button
                    className={styles.optionButton}
                    key={size}
                    type="button"
                    onClick={() => changeTextSize(size)}
                    aria-pressed={textSize === size}
                    aria-label={
                      isEnglish
                          ? ['Default text size', 'Larger text', 'Largest text'][index]
                          : ['Tamaño normal', 'Texto más grande', 'Texto mucho más grande'][index]
                    }
                  >
                    {index === 0 ? 'A' : index === 1 ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              className={styles.settingButton}
              type="button"
              onClick={toggleContrast}
              aria-pressed={highContrast}
            >
              {isEnglish ? 'High contrast' : 'Alto contraste'}
              <span aria-hidden="true">{highContrast ? '✓' : ''}</span>
            </button>

            <div className={styles.group}>
              <p className={styles.groupLabel}>
                {isEnglish ? 'Read this page aloud' : 'Leer esta página en voz alta'}
              </p>
              {!speechSupported ? (
                <p className={styles.helpText}>
                  {isEnglish
                    ? 'Speech is not available in this browser.'
                    : 'La lectura en voz alta no está disponible en este navegador.'}
                </p>
              ) : (
                <div className={styles.speechControls}>
                  {speechStatus === 'idle' ? (
                    <button className={styles.settingButton} type="button" onClick={startReading}>
                      {isEnglish ? 'Read aloud' : 'Leer en voz alta'}
                    </button>
                  ) : (
                    <>
                      <button
                        className={styles.settingButton}
                        type="button"
                        onClick={() => {
                          if (speechStatus === 'speaking') {
                            window.speechSynthesis.pause();
                            setSpeechStatus('paused');
                          } else {
                            window.speechSynthesis.resume();
                            setSpeechStatus('speaking');
                          }
                        }}
                      >
                        {speechStatus === 'speaking'
                          ? (isEnglish ? 'Pause' : 'Pausar')
                          : (isEnglish ? 'Continue' : 'Continuar')}
                      </button>
                      <button className={styles.settingButton} type="button" onClick={stopReading}>
                        {isEnglish ? 'Stop' : 'Detener'}
                      </button>
                    </>
                  )}
                  <p className={styles.helpText} aria-live="polite">
                    {speechStatus === 'speaking'
                      ? (isEnglish ? 'Reading aloud.' : 'Leyendo en voz alta.')
                      : speechStatus === 'paused'
                        ? (isEnglish ? 'Reading paused.' : 'Lectura pausada.')
                        : speechError}
                  </p>
                </div>
              )}
            </div>
            <p className={styles.helpText} aria-live="polite">{preferenceError}</p>
          </section>

        <div className={styles.triggers}>
          <button
            className={styles.toggle}
            type="button"
            aria-expanded={isOpen}
            aria-controls="accessibility-panel"
            onClick={() => setIsOpen((open) => !open)}
          >
            <svg
              className={styles.toggleIcon}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="7.5" r="1.5" fill="currentColor" />
              <path
                d="M12 10v5m-4-3 4-2 4 2m-6 7 2-4 2 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {isEnglish ? 'Accessibility' : 'Accesibilidad'}
          </button>
        </div>
      </div>
    </>
  );
}

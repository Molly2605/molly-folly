'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';

type ArgentinaModeContextValue = {
  isArgentinaMode: boolean;
  toggleArgentinaMode: () => void;
};

const ArgentinaModeContext = createContext<ArgentinaModeContextValue | null>(null);

export function ArgentinaModeProvider({ children }: { children: ReactNode }) {
  const isArgentinaMode = false;

  useEffect(() => {
    delete document.documentElement.dataset.theme;
    try {
      window.localStorage.removeItem('portfolio-argentina-mode');
    } catch {
      // The disabled theme remains unavailable when storage is blocked.
    }
  }, []);

  const toggleArgentinaMode = () => {
    // Kept as a no-op so existing internal consumers cannot activate the theme.
  };

  return (
    <ArgentinaModeContext.Provider value={{ isArgentinaMode, toggleArgentinaMode }}>
      {children}
    </ArgentinaModeContext.Provider>
  );
}

export function useArgentinaMode() {
  const context = useContext(ArgentinaModeContext);
  if (!context) throw new Error('useArgentinaMode must be used within ArgentinaModeProvider');
  return context;
}

/* Temporarily disabled former implementation, retained for restoration:
 * const [isArgentinaMode, setIsArgentinaMode] = useState(false);
 * useEffect(() => {
 *   const saved = window.localStorage.getItem('portfolio-argentina-mode') === 'true';
 *   document.documentElement.dataset.theme = saved ? 'argentina' : '';
 *   setIsArgentinaMode(saved);
 * }, []);
 * const toggleArgentinaMode = () => setIsArgentinaMode((active) => {
 *   const next = !active;
 *   document.documentElement.dataset.theme = next ? 'argentina' : '';
 *   window.localStorage.setItem('portfolio-argentina-mode', String(next));
 *   return next;
 * });
 * Argentina-specific styles remain in place in the CSS files.
 */

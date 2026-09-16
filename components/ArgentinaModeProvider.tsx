'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type ArgentinaModeContextValue = {
  isArgentinaMode: boolean;
  toggleArgentinaMode: () => void;
};

const ArgentinaModeContext = createContext<ArgentinaModeContextValue | null>(null);

export function ArgentinaModeProvider({ children }: { children: ReactNode }) {
  const [isArgentinaMode, setIsArgentinaMode] = useState(false);

  useEffect(() => {
    const isSavedModeActive = window.localStorage.getItem('portfolio-argentina-mode') === 'true';
    document.documentElement.dataset.theme = isSavedModeActive ? 'argentina' : '';
    setIsArgentinaMode(isSavedModeActive);
  }, []);

  const toggleArgentinaMode = () => {
    setIsArgentinaMode((isActive) => {
      const nextMode = !isActive;
      document.documentElement.dataset.theme = nextMode ? 'argentina' : '';
      window.localStorage.setItem('portfolio-argentina-mode', String(nextMode));
      return nextMode;
    });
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
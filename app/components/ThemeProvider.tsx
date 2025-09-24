'use client';
import { useState, useEffect, type ReactNode } from 'react';

type Theme = 'default' | 'celo';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('celo');

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return (
    <div className={`theme-${theme}`}>
      {children}
    </div>
  );
}

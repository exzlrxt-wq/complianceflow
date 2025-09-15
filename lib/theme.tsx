import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Variant = 'tech' | 'liquid';

type ThemeContextValue = {
  variant: Variant;
  setVariant: (v: Variant) => void;
  toggleVariant: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(variant: Variant) {
  const root = document.documentElement;
  root.setAttribute('data-variant', variant);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariantState] = useState<Variant>(() => (localStorage.getItem('cf_variant') as Variant) || 'tech');

  useEffect(() => {
    applyTheme(variant);
    localStorage.setItem('cf_variant', variant);
  }, [variant]);

  const value = useMemo<ThemeContextValue>(() => ({
    variant,
    setVariant: (v) => setVariantState(v),
    toggleVariant: () => setVariantState((p) => (p === 'tech' ? 'liquid' : 'tech')),
  }), [variant]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

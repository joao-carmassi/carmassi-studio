import { useCallback, useEffect, useState } from 'react';
import { ThemeToggler, type Resolved, type ThemeSelection } from '@animate-ui/react/primitives/effects/theme-toggler';
import { Button } from '@/components/ui/button';
import { Sun } from '@/components/animate-ui/icons/sun';
import { Moon } from '@/components/animate-ui/icons/moon';

// Same key as the inline script in Layout.astro <head> that sets the class before paint.
export const THEME_KEY = 'theme';
/** Dispatch on window to toggle from elsewhere (e.g. a menu item). */
export const THEME_TOGGLE_EVENT = 'theme:toggle';

// Light is the site default: "system" (no stored choice) resolves to light, not to the OS setting.
const systemTheme = (): Resolved => 'light';

export default function ThemeToggle({ label, className = '' }: { label: string; className?: string }) {
  const [theme, setThemeState] = useState<ThemeSelection>('system');
  const [resolved, setResolved] = useState<Resolved>('light');

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY);
    setThemeState(stored === 'light' || stored === 'dark' ? stored : 'system');
    setResolved(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const setTheme = useCallback((next: ThemeSelection) => {
    const r = next === 'system' ? systemTheme() : next;
    if (next === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, next);
    document.documentElement.classList.toggle('dark', r === 'dark');
    setThemeState(next);
    setResolved(r);
  }, []);

  return (
    <ThemeToggler theme={theme} resolvedTheme={resolved} setTheme={setTheme} direction="ltr">
      {({ resolved: shown, toggleTheme }) => (
        <ToggleButton label={label} className={className} dark={shown === 'dark'} onToggle={() => toggleTheme(shown === 'dark' ? 'light' : 'dark')} />
      )}
    </ThemeToggler>
  );
}

function ToggleButton({ label, className, dark, onToggle }: { label: string; className: string; dark: boolean; onToggle: () => void }) {
  useEffect(() => {
    window.addEventListener(THEME_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(THEME_TOGGLE_EVENT, onToggle);
  }, [onToggle]);
  return (
    <Button variant="ghost" size="icon" aria-label={label} onClick={onToggle} className={className}>
      {dark ? <Moon animateOnHover size={18} /> : <Sun animateOnHover size={18} />}
    </Button>
  );
}

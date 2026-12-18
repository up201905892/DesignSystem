import { useSyncExternalStore } from 'react';
import { MoonIcon, SunIcon } from '@up201905892/icons';
import { IconButton } from '@up201905892/ui';
import { resolveTheme, toggleTheme, type Theme } from './theme';

const darkQuery = '(prefers-color-scheme: dark)';

// The theme lives outside React (the data-theme attribute and the system setting),
// so the button subscribes to both instead of keeping its own copy.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const media = window.matchMedia(darkQuery);
  media.addEventListener('change', onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener('change', onChange);
  };
}

const getTheme = (): Theme =>
  resolveTheme(document.documentElement, window.matchMedia(darkQuery).matches);

// On the server there is no document: render the default theme.
const getServerTheme = (): Theme => 'light';

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  return (
    <IconButton
      variant="secondary"
      // The name stays the same; aria-pressed tells whether the dark theme is on.
      aria-label="Dark theme"
      aria-pressed={theme === 'dark'}
      icon={theme === 'dark' ? <MoonIcon /> : <SunIcon />}
      onClick={() => {
        toggleTheme(
          document.documentElement,
          window.localStorage,
          window.matchMedia(darkQuery).matches,
        );
      }}
    />
  );
}

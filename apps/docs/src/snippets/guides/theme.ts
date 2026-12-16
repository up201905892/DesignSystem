export type Theme = 'light' | 'dark';

// The same key is used by the inline script that avoids the flash of the wrong theme.
export const THEME_STORAGE_KEY = 'ds-theme';

type ThemeRoot = Pick<HTMLElement, 'dataset'>;

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

// The saved choice, or null when there is none (or storage is blocked).
export function readStoredTheme(storage: Pick<Storage, 'getItem'>): Theme | null {
  try {
    const value = storage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

// Without a data-theme attribute the library follows the operating system.
export function resolveTheme(root: ThemeRoot, systemPrefersDark: boolean): Theme {
  const explicit = root.dataset.theme;
  if (isTheme(explicit)) return explicit;
  return systemPrefersDark ? 'dark' : 'light';
}

export function setTheme(theme: Theme, root: ThemeRoot, storage: Pick<Storage, 'setItem'>) {
  root.dataset.theme = theme;
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode, policies): the theme still changes for this visit.
  }
}

export function toggleTheme(
  root: ThemeRoot,
  storage: Pick<Storage, 'setItem'>,
  systemPrefersDark: boolean,
): Theme {
  const next = resolveTheme(root, systemPrefersDark) === 'dark' ? 'light' : 'dark';
  setTheme(next, root, storage);
  return next;
}

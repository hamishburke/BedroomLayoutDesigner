type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'bedroom-layout-designer:v1';

const readStoredThemeMode = (): ThemeMode => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return 'system';
    const parsed = JSON.parse(raw) as { preferences?: { themeMode?: unknown } };
    const mode = parsed.preferences?.themeMode;
    if (mode === 'light' || mode === 'dark' || mode === 'system') {
      return mode;
    }
  } catch {
    // Ignore malformed local storage payloads and use system preference.
  }

  return 'system';
};

const resolveThemeFromMode = (mode: ThemeMode): 'light' | 'dark' => {
  if (mode === 'light' || mode === 'dark') return mode;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const applyThemePreference = () => {
  const resolvedTheme = resolveThemeFromMode(readStoredThemeMode());
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
};

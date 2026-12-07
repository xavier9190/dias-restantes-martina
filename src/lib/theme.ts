export type ThemeMode = 'day' | 'night';

export function getAutoTheme(now: Date = new Date()): ThemeMode {
  const hour = now.getHours();
  return hour >= 6 && hour < 18 ? 'day' : 'night';
}

export function applyThemeColorMeta(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'day' ? '#60A5FA' : '#0B132B');
  }
}

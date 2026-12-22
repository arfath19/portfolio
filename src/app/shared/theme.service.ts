import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

// Keep in sync with the inline boot script in index.html.
export const THEME_STORAGE_KEY = 'theme';

const THEME_COLORS: Record<Theme, string> = {
  dark: '#0a192f',
  light: '#fafaf9',
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly systemLight = this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: light)');
  private readonly current = signal<Theme>(this.resolveInitialTheme());

  public readonly theme = this.current.asReadonly();

  public constructor() {
    this.apply(this.current());
    this.systemLight?.addEventListener('change', (event) => {
      if (!this.readStoredTheme()) {
        this.set(event.matches ? 'light' : 'dark', false);
      }
    });
  }

  public toggle(): void {
    this.set(this.current() === 'dark' ? 'light' : 'dark', true);
  }

  private set(theme: Theme, persist: boolean): void {
    this.current.set(theme);
    this.apply(theme);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Storage can be unavailable (e.g. private mode); the theme still applies for this visit.
      }
    }
  }

  private apply(theme: Theme): void {
    const root = this.doc.documentElement;
    root.dataset['theme'] = theme;
    this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }

  private resolveInitialTheme(): Theme {
    const fromBoot = this.doc.documentElement.dataset['theme'];
    if (fromBoot === 'dark' || fromBoot === 'light') {
      return fromBoot;
    }
    return this.readStoredTheme() ?? (this.systemLight?.matches ? 'light' : 'dark');
  }

  private readStoredTheme(): Theme | null {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored === 'dark' || stored === 'light' ? stored : null;
    } catch {
      return null;
    }
  }
}

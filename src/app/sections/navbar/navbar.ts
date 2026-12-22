import { Component, computed, inject, signal } from '@angular/core';
import { NAV_LINKS, PROFILE } from '../../data/profile';
import { ThemeService } from '../../shared/theme.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeId = signal('');
  protected readonly progress = signal(0);
  protected readonly themeService = inject(ThemeService);
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');

  protected onScroll(): void {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(y > 10);
    this.progress.set(max > 0 ? (y / max) * 100 : 0);

    const marker = y + window.innerHeight * 0.35;
    let current = '';
    for (const link of this.links) {
      const section = document.getElementById(link.id);
      if (section && section.offsetTop <= marker) {
        current = link.id;
      }
    }
    this.activeId.set(current);
  }

  protected onResize(): void {
    if (window.innerWidth > 768) {
      this.menuOpen.set(false);
    }
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}

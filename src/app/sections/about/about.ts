import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AWARDS, CERTIFICATIONS, EDUCATION, EXPERIENCE, yearsOfExperience } from '../../data/profile';
import { RevealDirective } from '../../shared/reveal.directive';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly education = EDUCATION;
  protected readonly stats: Stat[] = [
    { value: yearsOfExperience(), suffix: '+', label: 'Years Experience' },
    { value: EXPERIENCE.length, suffix: '', label: 'Global Companies' },
    { value: CERTIFICATIONS.length, suffix: '', label: 'Certifications' },
    { value: AWARDS.length, suffix: '', label: 'Honors & Awards' },
  ];
  protected readonly counts = signal(this.stats.map(() => 0));

  private frame = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.frame));
  }

  protected startCount(): void {
    const duration = 1400;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      this.counts.set(this.stats.map((s) => Math.round(s.value * eased)));
      if (t < 1) {
        this.frame = requestAnimationFrame(step);
      }
    };
    this.frame = requestAnimationFrame(step);
  }
}

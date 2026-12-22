import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { PROFILE, yearsOfExperience } from '../../data/profile';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero implements OnInit {
  protected readonly profile = PROFILE;
  protected readonly years = yearsOfExperience();
  protected readonly typed = signal('');

  private readonly destroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    const roles = this.profile.typedRoles;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.typed.set(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = (): void => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      this.typed.set(word.slice(0, charIndex));

      let delay = deleting ? 45 : 95;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 600);
    this.destroyRef.onDestroy(() => clearTimeout(timer));
  }
}

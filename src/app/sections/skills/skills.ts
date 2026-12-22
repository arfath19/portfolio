import { Component, signal } from '@angular/core';
import { SKILL_GROUPS } from '../../data/profile';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly filled = signal<boolean[]>(SKILL_GROUPS.map(() => false));

  protected fill(index: number): void {
    this.filled.update((state) => state.map((v, i) => v || i === index));
  }
}

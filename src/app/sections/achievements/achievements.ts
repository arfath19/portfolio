import { Component } from '@angular/core';
import { AWARDS, CERTIFICATIONS, EDUCATION } from '../../data/profile';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-achievements',
  imports: [RevealDirective],
  templateUrl: './achievements.html',
  styleUrl: './achievements.scss',
})
export class Achievements {
  protected readonly awards = AWARDS;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly education = EDUCATION;
}

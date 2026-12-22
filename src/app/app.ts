import { Component } from '@angular/core';
import { About } from './sections/about/about';
import { Achievements } from './sections/achievements/achievements';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Navbar } from './sections/navbar/navbar';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Experience, Skills, Achievements, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}

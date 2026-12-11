import { Component } from '@angular/core';
import { PORTFOLIO } from './data/portfolio-data';
import { Nav } from './sections/nav';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';
import { Contact } from './sections/contact';

@Component({
  selector: 'app-root',
  imports: [Nav, Hero, About, Experience, Projects, Skills, Contact],
  templateUrl: './app.html',
})
export class App {
  protected readonly data = PORTFOLIO;
}

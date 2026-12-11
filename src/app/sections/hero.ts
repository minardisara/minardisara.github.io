import { Component, input } from '@angular/core';
import { Profile } from '../data/portfolio.model';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero container" id="top">
      <p class="eyebrow">{{ profile().role }}</p>
      <h1>{{ profile().name }}</h1>
      <p class="hero__tagline">{{ profile().tagline }}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#progetti">Vedi i progetti</a>
        @if (profile().links.cv) {
          <a class="btn" [href]="profile().links.cv" download>Scarica il CV</a>
        }
      </div>
    </section>
  `,
  styles: `
    .hero { padding: 7rem 0 5rem; }
    h1 { font-size: clamp(2.5rem, 7vw, 4.5rem); line-height: 1.05; margin: .5rem 0 1rem; }
    .hero__tagline { font-size: 1.25rem; color: var(--muted); max-width: 40ch; margin: 0 0 2rem; }
    .hero__actions { display: flex; gap: 1rem; flex-wrap: wrap; }
  `,
})
export class Hero {
  readonly profile = input.required<Profile>();
}

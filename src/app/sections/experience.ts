import { Component, input } from '@angular/core';
import { Experience as ExperienceItem } from '../data/portfolio.model';

@Component({
  selector: 'app-experience',
  template: `
    <section class="section container" id="esperienza">
      <h2>Esperienza</h2>
      <ol class="timeline">
        @for (job of items(); track job.company) {
          <li class="timeline__item">
            <p class="eyebrow">{{ job.period }}</p>
            <h3>{{ job.role }} · {{ job.company }}</h3>
            @if (job.note) { <p class="note">{{ job.note }}</p> }
            <ul>
              @for (h of job.highlights; track $index) { <li>{{ h }}</li> }
            </ul>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .timeline { list-style: none; padding: 0; margin: 0; border-left: 2px solid var(--border); }
    .timeline__item { position: relative; padding: 0 0 2.5rem 2rem; }
    .timeline__item::before {
      content: ''; position: absolute; left: -7px; top: .3rem;
      width: 12px; height: 12px; border-radius: 50%; background: var(--accent);
    }
    h3 { margin: .25rem 0 .5rem; }
    .note { color: var(--muted); font-size: .9rem; margin: 0 0 .5rem; }
    ul { margin: 0; padding-left: 1.1rem; }
    li li { margin-bottom: .3rem; }
  `,
})
export class Experience {
  readonly items = input.required<ExperienceItem[]>();
}

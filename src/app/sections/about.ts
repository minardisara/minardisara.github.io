import { Component, input } from '@angular/core';
import { Education } from '../data/portfolio.model';

@Component({
  selector: 'app-about',
  template: `
    <section class="section container" id="chi-sono">
      <h2>Chi sono</h2>
      <div class="about">
        <div>
          @for (paragraph of paragraphs(); track $index) {
            <p>{{ paragraph }}</p>
          }
        </div>
        <aside class="card">
          <h3>Formazione</h3>
          @for (item of education(); track item.title) {
            <p>
              <strong>{{ item.title }}</strong><br>
              @if (item.institution) { {{ item.institution }} }
              @if (item.year) { · {{ item.year }} }
              @if (item.detail) { <br><small>{{ item.detail }}</small> }
            </p>
          }
          <h3>Lingue</h3>
          <p>{{ languages().join(' · ') }}</p>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .about { display: grid; grid-template-columns: 3fr 2fr; gap: 3rem; align-items: start; }
    .about p { margin-top: 0; }
    h3 { font-size: 1rem; margin: 0 0 .75rem; }
    h3:not(:first-child) { margin-top: 1.5rem; }
    small { color: var(--muted); }
    @media (max-width: 820px) { .about { grid-template-columns: 1fr; } }
  `,
})
export class About {
  readonly paragraphs = input.required<string[]>();
  readonly education = input.required<Education[]>();
  readonly languages = input.required<string[]>();
}

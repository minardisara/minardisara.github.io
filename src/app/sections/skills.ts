import { Component, input } from '@angular/core';
import { SkillGroup } from '../data/portfolio.model';

@Component({
  selector: 'app-skills',
  template: `
    <section class="section container" id="competenze">
      <h2>Competenze</h2>
      <div class="groups">
        @for (group of groups(); track group.label) {
          <div>
            <h3>{{ group.label }}</h3>
            <ul class="tags">
              @for (item of group.items; track item) { <li>{{ item }}</li> }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .groups { display: grid; gap: 1.75rem; }
    h3 { font-size: 1rem; margin: 0 0 .6rem; }
  `,
})
export class Skills {
  readonly groups = input.required<SkillGroup[]>();
}

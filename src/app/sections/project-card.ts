import { Component, computed, input } from '@angular/core';
import { Project } from '../data/portfolio.model';

const STATUS_LABEL = { completed: 'Completato', 'in-progress': 'In corso', planned: 'In arrivo' } as const;

@Component({
  selector: 'app-project-card',
  template: `
    <article class="card project">
      <header>
        <span class="badge">{{ statusLabel() }}</span>
        <h3>{{ project().title }}</h3>
        <p>{{ project().summary }}</p>
      </header>
      @if (hasCaseStudy()) {
        <dl>
          @if (project().problem) { <dt>Problema</dt><dd>{{ project().problem }}</dd> }
          @if (project().solution) { <dt>Cosa ho fatto</dt><dd>{{ project().solution }}</dd> }
          @if (project().result) { <dt>Risultato</dt><dd>{{ project().result }}</dd> }
        </dl>
      }
      <ul class="tags" aria-label="Tecnologie">
        @for (tech of project().stack; track tech) { <li>{{ tech }}</li> }
      </ul>
      @if (project().repoUrl || project().demoUrl) {
        <footer>
          @if (project().repoUrl) { <a [href]="project().repoUrl" target="_blank" rel="noopener">Codice</a> }
          @if (project().demoUrl) { <a [href]="project().demoUrl" target="_blank" rel="noopener">Demo</a> }
        </footer>
      }
    </article>
  `,
  styles: `
    .project { display: flex; flex-direction: column; gap: 1rem; height: 100%; }
    h3 { margin: .5rem 0 .25rem; }
    header p { margin: 0; color: var(--muted); }
    dl { margin: 0; font-size: .92rem; }
    dt { font-weight: 600; }
    dd { margin: 0 0 .5rem; color: var(--muted); }
    footer { margin-top: auto; display: flex; gap: 1rem; }
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected readonly statusLabel = computed(() => STATUS_LABEL[this.project().status]);
  // I campi ancora 'TODO' non vengono mostrati finché non li compili.
  protected readonly hasCaseStudy = computed(() => {
    const { problem, solution, result } = this.project();
    return [problem, solution, result].some((v) => !!v && v !== 'TODO' && !v.startsWith('TODO:'));
  });
}

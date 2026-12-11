import { Component, computed, input, signal } from '@angular/core';
import { Project, ProjectKind } from '../data/portfolio.model';
import { ProjectCard } from './project-card';

type Filter = 'all' | ProjectKind;

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  template: `
    <section class="section container" id="progetti">
      <h2>Progetti</h2>
      <div class="filters" role="group" aria-label="Filtra progetti">
        @for (f of filters; track f.value) {
          <button type="button" class="chip" [class.is-active]="filter() === f.value"
                  [attr.aria-pressed]="filter() === f.value" (click)="filter.set(f.value)">
            {{ f.label }}
          </button>
        }
      </div>
      <div class="grid">
        @for (p of visible(); track p.title) {
          <app-project-card [project]="p" />
        }
      </div>
    </section>
  `,
  styles: `
    .filters { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
  `,
})
export class Projects {
  readonly items = input.required<Project[]>();
  protected readonly filter = signal<Filter>('all');
  protected readonly filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Tutti' },
    { value: 'work', label: 'Lavoro' },
    { value: 'personal', label: 'Personali' },
  ];
  protected readonly visible = computed(() =>
    this.filter() === 'all' ? this.items() : this.items().filter((p) => p.kind === this.filter()),
  );
}

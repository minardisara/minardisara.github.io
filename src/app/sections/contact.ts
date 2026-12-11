import { Component, input } from '@angular/core';
import { Profile } from '../data/portfolio.model';

@Component({
  selector: 'app-contact',
  template: `
    <section class="section container contact" id="contatti">
      <h2>Contatti</h2>
      <p>Vuoi parlare di un progetto o di un'opportunità? Scrivimi.</p>
      <div class="contact__links">
        @if (links().linkedin) { <a class="btn btn--primary" [href]="links().linkedin" target="_blank" rel="noopener">LinkedIn</a> }
        @if (links().github) { <a class="btn" [href]="links().github" target="_blank" rel="noopener">GitHub</a> }
        @if (links().email) { <a class="btn" [href]="'mailto:' + links().email">Email</a> }
      </div>
    </section>
    <footer class="container footer">
      <small>© {{ year }} {{ name() }} · Fatto con Angular</small>
    </footer>
  `,
  styles: `
    .contact { text-align: center; }
    .contact p { color: var(--muted); }
    .contact__links { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem; }
    .footer { padding: 2rem 0; text-align: center; color: var(--muted); border-top: 1px solid var(--border); }
  `,
})
export class Contact {
  readonly name = input.required<string>();
  readonly links = input.required<Profile['links']>();
  protected readonly year = new Date().getFullYear();
}

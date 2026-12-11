import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-nav',
  template: `
    <header class="nav">
      <div class="container nav__inner">
        <a class="nav__brand" href="#top">{{ name() }}</a>
        <button class="nav__toggle" type="button" [attr.aria-expanded]="open()" aria-controls="nav-links"
                (click)="open.set(!open())">Menu</button>
        <nav id="nav-links" class="nav__links" [class.is-open]="open()" aria-label="Sezioni">
          @for (link of links; track link.href) {
            <a [href]="link.href" (click)="open.set(false)">{{ link.label }}</a>
          }
        </nav>
      </div>
    </header>
  `,
  styleUrl: './nav.scss',
})
export class Nav {
  readonly name = input.required<string>();
  protected readonly open = signal(false);
  protected readonly links = [
    { href: '#chi-sono', label: 'Chi sono' },
    { href: '#esperienza', label: 'Esperienza' },
    { href: '#progetti', label: 'Progetti' },
    { href: '#competenze', label: 'Competenze' },
    { href: '#contatti', label: 'Contatti' },
  ];
}

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Main">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">New ticket</a>
      <a routerLink="/tickets" routerLinkActive="active">All tickets</a>
    </nav>
    <router-outlet />
  `,
  styles: `
    nav { display: flex; justify-content: center; gap: 24px; padding: 16px; background: var(--mat-sys-surface); }
    a { color: var(--mat-sys-on-surface); text-decoration: none; padding: 4px 0; }
    .active { color: var(--mat-sys-primary); border-bottom: 2px solid; }
  `,
})
export class App {}
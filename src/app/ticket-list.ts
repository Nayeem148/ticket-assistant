import { Component, computed, signal } from '@angular/core';
import { PRIORITIES, TicketDraft } from './ticket.model';

type Ticket = TicketDraft & { editedFields: string[]; createdAt: string };

function loadTickets(): Ticket[] {
  try {
    const data = JSON.parse(localStorage.getItem('tickets') ?? '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

@Component({
  selector: 'app-ticket-list',
  template: `
    <main>
      <h1>Tickets</h1>
      <p>{{ tickets.length }} total · {{ high }} high priority · {{ edited }} edited by user</p>

      <label>Priority
        <select (change)="filter.set($any($event.target).value)">
          <option>All</option>
          @for (p of priorities; track p) { <option>{{ p }}</option> }
        </select>
      </label>

      @for (t of visible(); track $index) {
        <article>
          <h2>{{ t.title }}</h2>
          <p>{{ t.category }} · {{ t.priority }} priority</p>
          <p>{{ t.summary }}</p>
          @if (t.editedFields?.length) { <small>Edited: {{ t.editedFields.join(', ') }}</small> }
        </article>
      } @empty {
        <p>No tickets to show.</p>
      }
    </main>
  `,
  styles: `
    main { max-width: 960px; margin: 0 auto; padding: 24px 16px; }
    article { background: var(--mat-sys-surface); padding: 16px; border-radius: 12px; margin-top: 12px; overflow-wrap: anywhere; }
    h2 { font-size: 18px; margin: 0; }
    select { margin-left: 8px; padding: 8px; font: inherit; }
  `,
})
export class TicketList {
  priorities = PRIORITIES;
  tickets = loadTickets().reverse();
  high = this.tickets.filter((t) => t.priority === 'High').length;
  edited = this.tickets.filter((t) => t.editedFields?.length).length;
  filter = signal('All');
  visible = computed(() =>
    this.tickets.filter((t) => this.filter() === 'All' || t.priority === this.filter()),
  );
}
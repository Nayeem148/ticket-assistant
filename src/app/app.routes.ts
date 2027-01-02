import { Routes } from '@angular/router';
import { TicketList } from './ticket-list';
import { TicketPage } from './ticket-page';

export const routes: Routes = [
  { path: '', component: TicketPage },
  { path: 'tickets', component: TicketList },
  { path: '**', redirectTo: '' },
];
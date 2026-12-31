import { Injectable } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { TicketDraft, parseDraft } from './ticket.model';

@Injectable({ providedIn: 'root' })
export class AiService {
  // Fake reply for now. Step 2 replaces only this method's source.
  analyse(complaint: string): Observable<TicketDraft> {
    const paid = /pay|paid|refund|charge/i.test(complaint);
    const reply = {
      title: paid ? 'Problem with a payment' : 'Customer needs help',
      category: paid ? 'Payment' : 'Other',
      priority: paid ? 'High' : 'Medium',
      summary: complaint.slice(0, 140),
    };
    return of(reply).pipe(delay(800), map(parseDraft));
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, timeout } from 'rxjs';
import { TicketDraft, parseDraft } from './ticket.model';

@Injectable({ providedIn: 'root' })
export class AiService {
  private http = inject(HttpClient);

  analyse(complaint: string): Observable<TicketDraft> {
    return this.http
      .post<unknown>('http://127.0.0.1:8787', { complaint })
      .pipe(timeout(15000), map(parseDraft));
  }
}
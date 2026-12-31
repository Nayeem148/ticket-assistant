import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { AiService } from './ai.service';
import { CATEGORIES, PRIORITIES, TicketDraft } from './ticket.model';

@Component({
  selector: 'app-ticket-page',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './ticket-page.html',
  styleUrl: './ticket-page.scss',
})
export class TicketPage {
  private ai = inject(AiService);
  private fb = inject(NonNullableFormBuilder);

  categories = CATEGORIES;
  priorities = PRIORITIES;
  loading = signal(false);
  message = signal('');
  draft = signal<TicketDraft | null>(null);

  complaint = this.fb.control('', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]);
  form = this.fb.group({
    title: ['', Validators.required],
    category: ['Other' as TicketDraft['category'], Validators.required],
    priority: ['Medium' as TicketDraft['priority'], Validators.required],
    summary: ['', Validators.required],
  });

  fill() {
    if (this.complaint.invalid) {
      this.complaint.markAsTouched();
      return;
    }
    this.loading.set(true);
    this.message.set('');
    this.draft.set(null);
    this.ai
      .analyse(this.complaint.value)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (draft) => {
          this.form.setValue(draft);
          this.draft.set(draft);
        },
        error: () => this.message.set('AI could not read this. Try again.'),
      });
  }

  edited(key: keyof TicketDraft): boolean {
    const draft = this.draft();
    return !!draft && this.form.controls[key].value !== draft[key];
  }

  save() {
    if (this.form.invalid || !this.draft()) return;
    try {
      const tickets = JSON.parse(localStorage.getItem('tickets') ?? '[]');
      const editedFields = (Object.keys(this.form.controls) as (keyof TicketDraft)[]).filter((k) => this.edited(k));
      tickets.push({ ...this.form.getRawValue(), editedFields, createdAt: new Date().toISOString() });
      localStorage.setItem('tickets', JSON.stringify(tickets));
      this.draft.set(null);
      this.complaint.reset();
      this.message.set('Ticket saved.');
    } catch {
      this.message.set('Could not save. Check browser storage.');
    }
  }
}

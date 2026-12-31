export const CATEGORIES = ['Payment', 'Bug', 'Account', 'Delivery', 'Other'] as const;
export const PRIORITIES = ['Low', 'Medium', 'High'] as const;

export interface TicketDraft {
  title: string;
  category: (typeof CATEGORIES)[number];
  priority: (typeof PRIORITIES)[number];
  summary: string;
}

// Never trust an AI reply. Check every field before using it.
export function parseDraft(data: unknown): TicketDraft {
  const d = data as Partial<TicketDraft> | null;
  if (
    !d ||
    typeof d.title !== 'string' || !d.title.trim() ||
    typeof d.summary !== 'string' || !d.summary.trim() ||
    !CATEGORIES.includes(d.category!) ||
    !PRIORITIES.includes(d.priority!)
  ) {
    throw new Error('Invalid AI reply');
  }
  return { title: d.title, category: d.category!, priority: d.priority!, summary: d.summary };
}

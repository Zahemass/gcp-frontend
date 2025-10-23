export interface TimelineEvent {
  id: string;
  date: string; // ISO
  title: string;
  description: string;
  type: 'contract' | 'email' | 'evidence' | 'other';
}

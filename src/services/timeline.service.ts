import { TimelineEvent } from '../types/timeline.types';

export const getTimeline = async (caseId: string): Promise<TimelineEvent[]> => {
  await new Promise((r) => setTimeout(r, 300));
  return [
    {
      id: '1',
      date: '2025-03-10',
      title: 'Contract Signed',
      description: 'Master Supply Agreement finalized between Buyer & Supplier.',
      type: 'contract',
    },
    {
      id: '2',
      date: '2025-03-15',
      title: 'Supplier Confirmation',
      description: 'Email confirming delivery schedule.',
      type: 'email',
    },
    {
      id: '3',
      date: '2025-03-22',
      title: 'Shipment Dispatched',
      description: 'Receipt shows shipment dispatched 7 days late.',
      type: 'evidence',
    },
  ];
};

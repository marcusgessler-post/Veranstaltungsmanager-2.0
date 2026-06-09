export interface LineItem {
  description: string;
  vat: '7%' | '19%';
  amount: number;
  details?: string;
}

export interface Invoice {
  invoiceNo: string;
  clientName: string;
  companyName: string;
  eventName: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'Paid' | 'Overdue' | 'Pending';
  customerId: string;
  vat7Amount: number;
  vat19Amount: number;
  netAmount: number;
  grossAmount: number;
  depositAmount: number;
  finalPaidAmount: number;
  reference: string;
  items: LineItem[];
  history: { date: string; time: string; title: string; desc?: string }[];
}

export type EventStatus = 'Bestätigt' | 'Option' | 'Storniert';
export type LocationName = 'Kneisterei' | 'Haus am Fluss';

export interface BookingEvent {
  id: string;
  title: string;
  description?: string;
  date: string; // YYYY-MM-DD
  timeStart: string; // HH:MM
  timeEnd: string; // HH:MM
  location: LocationName;
  room: string;
  status: EventStatus;
  guests: number;
  menu?: string;
  drinkPackage?: string;
  setupTime?: string;
  abbauTime?: string;
  progress?: number; // calculation progress %
  type: string; // e.g., 'Hochzeit', 'Firmenfeier', 'Tagung'
  revenue: number;
  warnings?: string[];
  schedule?: { time: string; title: string; desc: string; room: string }[];
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  hoursMonth: number;
  status: 'Verfügbar' | 'Im Einsatz' | 'Krank';
  currentShift?: string;
  assignedEventId?: string;
  complianceWarning?: string;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  lastEventDate: string;
  totalRevenue: number;
  eventsCount: number;
  status: 'Key Account' | 'Aktiv' | 'Inaktiv';
  customerSince: string;
  city: string;
  notes: string;
  notesUpdatedBy: string;
  notesUpdatedAt: string;
}

export interface AlertNotification {
  id: string;
  type: 'BILLING' | 'SYNC' | 'CONFLICT' | 'INQUIRY' | 'LOGISTICS';
  title: string;
  desc: string;
  time: string;
  urgency: 'DRINGEND' | 'INFO' | 'LOGISTIK';
  actionLabel?: string;
  extraValue?: string;
  isRead?: boolean;
}

import { useState } from 'react';
import { 
  INITIAL_EVENTS, 
  INITIAL_STAFF, 
  INITIAL_CUSTOMERS, 
  INITIAL_INVOICES, 
  INITIAL_ALERTS 
} from './data';
import { BookingEvent, Staff, Customer, Invoice } from './types';

// Import Screens and Views
import CalendarDashboard from './components/CalendarDashboard';
import NewBookingForm from './components/NewBookingForm';
import StaffPlanning from './components/StaffPlanning';
import CustomerDatabase from './components/CustomerDatabase';
import InvoicingAccounting from './components/InvoicingAccounting';
import InvoiceDetailView from './components/InvoiceDetailView';
import StaffTimelineSheet from './components/StaffTimelineSheet';
import CustomerTimelineSheet from './components/CustomerTimelineSheet';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import NotificationsAlerts from './components/NotificationsAlerts';

// Import icons
import { 
  Calendar, 
  PlusCircle, 
  Users, 
  Building, 
  Receipt, 
  Clock, 
  Heart, 
  BarChart3, 
  Bell, 
  Menu, 
  X, 
  Hotel,
  CheckCircle,
  Gem
} from 'lucide-react';

export default function App() {
  // Global React Persistent States
  const [events, setEvents] = useState<BookingEvent[]>(INITIAL_EVENTS);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  // Navigation Logic
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState<string | null>(null);

  // Global callbacks for updates
  const handleAddNewEvent = (newEvent: BookingEvent) => {
    setEvents([newEvent, ...events]);
    
    // Add corresponding alert notify
    setAlerts([
      {
        id: `alt-new-${Date.now()}`,
        type: 'INQUIRY' as const,
        title: 'Neue Veranstaltungsoption',
        desc: `Veranstaltung "${newEvent.title}" wurde als Option angelegt. Vorläufige Netto-Kalkulation: €${newEvent.revenue.toLocaleString('de-DE')}.`,
        time: 'Gerade eben',
        urgency: 'INFO' as const
      },
      ...alerts
    ]);
  };

  const handleUpdateStaff = (updatedStaff: Staff[]) => {
    setStaff(updatedStaff);
  };

  const handleSaveCustomerNotes = (customerId: string, newNotes: string) => {
    setCustomers(customers.map(c => 
      c.id === customerId 
        ? { ...c, notes: newNotes, notesUpdatedAt: 'Gerade eben', notesUpdatedBy: 'Koordinator (You)' } 
        : c
    ));
  };

  const handleMarkAsPaid = (invoiceNo: string) => {
    setInvoices(invoices.map(inv => 
      inv.invoiceNo === invoiceNo 
        ? { ...inv, status: 'Paid' as const } 
        : inv
    ));
    
    // Update customer revenue state
    const targetInvoice = invoices.find(i => i.invoiceNo === invoiceNo);
    if (targetInvoice) {
      setCustomers(customers.map(c => 
        c.id === targetInvoice.customerId 
          ? { ...c, totalRevenue: c.totalRevenue + targetInvoice.amount } 
          : c
      ));
    }
  };

  const weddingEvent = events.find(e => e.id === 'ev-wedding') || events[0];

  const menuItems = [
    { id: 'dashboard', label: 'Agenda & Kalender', icon: Calendar },
    { id: 'neue-anfrage', label: 'Neue Anfrage (+)', icon: PlusCircle },
    { id: 'staff-timeline', label: 'Einsatz-Timeline (Crew)', icon: Clock },
    { id: 'customer-timeline', label: 'Ablaufsheet (Kunde)', icon: Heart },
    { id: 'personal', label: 'Personal-Schichten (AI)', icon: Users },
    { id: 'kunden', label: 'Kunden-Datenbank (CRM)', icon: Building },
    { id: 'rechnungen', label: 'Invoicing & Finanzen', icon: Receipt },
    { id: 'analytik', label: 'Analytik & Prognose (DATEV)', icon: BarChart3 },
    { id: 'alerts', label: 'Live-Monitor & Alarme', icon: Bell, count: alerts.length },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col md:flex-row font-sans leading-normal">
      
      {/* Sidebar Navigation for Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-[#0a0d14] text-slate-300 border-r border-[#1e293b] flex-shrink-0 relative z-30">
        
        {/* Sidebar Banner */}
        <div className="p-6 border-b border-[#1e293b] flex items-center gap-2.5">
          <div className="p-2 bg-[#00288e] rounded-xl text-white">
            <Hotel className="w-5 h-5 shrink-0" />
          </div>
          <div>
            <h1 className="font-extrabold text-[#f8fafc] tracking-tight text-sm uppercase">ProGast</h1>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Event Gastro Manager</p>
          </div>
        </div>

        {/* Links Navigation */}
        <nav className="flex-grow p-4.5 space-y-1.5 overflow-y-auto">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSelectedInvoiceNo(null); // clear drill down
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wide transition-all ${
                  isActive 
                    ? 'bg-[#00288e] text-white font-bold shadow-sm' 
                    : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.count && item.count > 0 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white text-[#00288e]' : 'bg-[#1e293b] text-slate-400'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User signature footer */}
        <div className="p-5 border-t border-[#1e293b] flex items-center gap-3 bg-slate-950/20 select-none">
          <div className="w-9 h-9 bg-[#1e293b] text-slate-300 font-bold rounded-full flex items-center justify-center text-xs shrink-0">
            JD
          </div>
          <div className="text-[10px] leading-tight">
            <p className="font-bold text-[#f8fafc]">Julian Delventhal</p>
            <p className="text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Admin-Superuser</p>
          </div>
        </div>

      </aside>

      {/* Top bar on Mobile browser screens */}
      <header className="md:hidden bg-[#0a0d14] text-slate-100 p-4 border-b border-[#1e293b] flex items-center justify-between z-40">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-[#00288e] rounded-lg text-white">
            <Hotel className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-xs uppercase tracking-tight">ProGast</span>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer Slide list menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-l-0 top-[57px] w-full bg-[#0a0d14] text-slate-100 z-30 p-5 space-y-4 border-b border-[#1e293b] animate-in slide-in-from-top-4 duration-200">
          <nav className="space-y-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedInvoiceNo(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 p-3 rounded-lg text-xs font-semibold ${
                    isActive ? 'bg-[#00288e] text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main viewport Container */}
      <main className="flex-grow p-5 md:p-10 max-h-screen overflow-y-auto">
        <header className="mb-8 border-b border-slate-250 pb-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 select-none">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              {menuItems.find(item => item.id === activeTab)?.label}
              {activeTab === 'personal' && <span className="bg-[#00288e] text-white text-[9.5px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">AI Powered</span>}
            </h1>
            <p className="text-xs text-[#444653] font-medium mt-1">
              {activeTab === 'dashboard' && 'Zentrale Veranstaltungssteuerung & Auslastung'}
              {activeTab === 'neue-anfrage' && 'DATEV-kompatibler Multistep-Gastrokalkulator'}
              {activeTab === 'staff-timeline' && 'Schichtübergabe, logistische Checklisten und Telefonkontakte'}
              {activeTab === 'customer-timeline' && 'Ansicht für das Brautpaar (Hochzeit Müller & Schmidt)'}
              {activeTab === 'personal' && 'Intelligente Ressourcenplanung & DATEV-Arbeitszeitkonformität'}
              {activeTab === 'kunden' && 'Kundenverwaltung, kulinarische Vorgaben & Belegarchiv'}
              {activeTab === 'rechnungen' && 'Finanz-Invoicing Ledger mit dualer Mehrwertsteuerausweisung'}
              {activeTab === 'analytik' && 'Visualisierte Umsatzanalysen, Lagerungsalarme & Belastungsvergleich'}
              {activeTab === 'alerts' && 'Fehlermonitoring & verknüpfte Amadeus360 Schnittstellen'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#444653]">
            <span>Düsseldorf Central</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
          </div>
        </header>

        {/* Content Views Switch router */}
        <section className="animate-in fade-in duration-300">
          {activeTab === 'dashboard' && (
            <CalendarDashboard 
              events={events}
              onSelectEvent={(id) => {
                // If it is the weeding, jump to timeline, if techcorp show detail info (simulate)
                if (id === 'ev-wedding') {
                  setActiveTab('customer-timeline');
                } else if (id === 'ev-1') {
                  // go to invoice detail
                  setSelectedInvoiceNo('RE-2023-008');
                  setActiveTab('rechnungen');
                } else {
                  setActiveTab('neue-anfrage');
                }
              }}
              onNavigate={(tab) => setActiveTab(tab)}
              onAddEventClick={() => setActiveTab('neue-anfrage')}
            />
          )}

          {activeTab === 'neue-anfrage' && (
            <NewBookingForm 
              existingCustomers={customers}
              onAddNewEvent={handleAddNewEvent}
              onCancel={() => setActiveTab('dashboard')}
            />
          )}

          {activeTab === 'staff-timeline' && (
            <StaffTimelineSheet 
              event={weddingEvent}
              crewMembers={staff}
            />
          )}

          {activeTab === 'customer-timeline' && (
            <CustomerTimelineSheet 
              event={weddingEvent}
            />
          )}

          {activeTab === 'personal' && (
            <StaffPlanning 
              staffList={staff}
              events={events}
              onUpdateStaff={handleUpdateStaff}
            />
          )}

          {activeTab === 'kunden' && (
            <CustomerDatabase 
              customers={customers}
              invoices={invoices}
              onSaveNotes={handleSaveCustomerNotes}
            />
          )}

          {activeTab === 'rechnungen' && (
            selectedInvoiceNo ? (
              <InvoiceDetailView 
                invoice={invoices.find(i => i.invoiceNo === selectedInvoiceNo) || invoices[0]}
                onBack={() => setSelectedInvoiceNo(null)}
                onMarkAsPaid={handleMarkAsPaid}
              />
            ) : (
              <InvoicingAccounting 
                invoices={invoices}
                onSelectInvoice={(invoiceNo) => setSelectedInvoiceNo(invoiceNo)}
              />
            )
          )}

          {activeTab === 'analytik' && (
            <AnalyticsDashboard 
              events={events}
            />
          )}

          {activeTab === 'alerts' && (
            <NotificationsAlerts 
              alerts={alerts}
              onNavigate={(tab) => setActiveTab(tab)}
            />
          )}
        </section>
      </main>

    </div>
  );
}

import { useState } from 'react';
import { Customer, Invoice } from '../types';
import { Search, Building, Mail, MapPin, Calendar, FileText, Award, DollarSign, PlusCircle, CheckCircle, Save } from 'lucide-react';

interface CustomerDatabaseProps {
  customers: Customer[];
  invoices: Invoice[];
  onSaveNotes: (customerId: string, newNotes: string) => void;
}

export default function CustomerDatabase({
  customers,
  invoices,
  onSaveNotes
}: CustomerDatabaseProps) {
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('cust-2');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [localNotes, setLocalNotes] = useState<{[key: string]: string}>({});
  const [isSavedAlert, setIsSavedAlert] = useState<boolean>(false);

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];

  const handleNotesChange = (text: string) => {
    setLocalNotes({
      ...localNotes,
      [selectedCustomer.id]: text
    });
  };

  const handleNotesSave = () => {
    const textToSave = localNotes[selectedCustomer.id] !== undefined 
      ? localNotes[selectedCustomer.id] 
      : selectedCustomer.notes;
    
    onSaveNotes(selectedCustomer.id, textToSave);
    setIsSavedAlert(true);
    setTimeout(() => setIsSavedAlert(false), 2000);
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentNotes = localNotes[selectedCustomer.id] !== undefined
    ? localNotes[selectedCustomer.id]
    : selectedCustomer.notes;

  // Filter corresponding customer invoices
  const customerInvoices = invoices.filter(inv => inv.customerId === selectedCustomer.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="customer-database-view">
      {/* Left Pane: Customer list */}
      <div className="lg:col-span-4 bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4 max-h-[85vh] overflow-y-auto">
        <div className="space-y-1.5">
          <h3 className="font-bold text-sm text-slate-900 uppercase">Kundenkartei</h3>
          <p className="text-[11px] text-slate-400">Verwalten Sie Firmen & Kontakte</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Kunden filtern..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[#00288e] transition-all bg-white"
          />
        </div>

        {/* Directory List */}
        <div className="space-y-2.5 pt-1">
          {filteredCustomers.map(c => {
            const isSelected = c.id === selectedCustomer.id;
            return (
              <div
                key={c.id}
                onClick={() => setSelectedCustomerId(c.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-start ${
                  isSelected
                    ? 'border-[#00288e] bg-blue-50/50 shadow-sm'
                    : 'border-slate-100/60 hover:bg-slate-50'
                }`}
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-900 leading-tight">{c.company}</h4>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1.5">
                    <Building className="w-3 h-3 text-slate-400" />
                    {c.name}
                  </p>
                </div>

                <div className="text-right space-y-1 shrink-0">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full block text-center ${
                    c.status === 'Key Account'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {c.status}
                  </span>
                  <p className="text-[10px] font-mono font-semibold text-slate-700 mt-1">
                    €{(c.totalRevenue/1000).toFixed(1)}k
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Pane: CRM Customer details */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm space-y-6.5">
          
          {/* Header Profile Info */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-slate-100">
            <div className="space-y-2">
              <span className="bg-purple-50 text-purple-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full select-none">
                {selectedCustomer.status}
              </span>
              <h2 className="text-xl font-bold text-slate-900">{selectedCustomer.company}</h2>
              
              {/* Contacts Row */}
              <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-1.5">
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  {selectedCustomer.name}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {selectedCustomer.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {selectedCustomer.city}
                </span>
              </div>
            </div>

            <div className="text-slate-400 text-xs sm:text-right">
              <p>Mitglied seit</p>
              <p className="font-bold text-slate-700 mt-0.5 font-mono">{selectedCustomer.customerSince}</p>
            </div>
          </div>

          {/* CRM Multi-Stats metrics grids */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
            <div className="p-4 bg-[#f8fafc] border border-slate-100 rounded-xl space-y-1 text-xs">
              <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Umsatz gesamt</p>
              <p className="text-lg font-bold text-slate-900 mt-1 font-mono flex items-center">
                <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
                {selectedCustomer.totalRevenue.toLocaleString('de-DE')} €
              </p>
            </div>

            <div className="p-4 bg-[#f8fafc] border border-slate-100 rounded-xl space-y-1 text-xs">
              <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Veranstaltungen</p>
              <p className="text-lg font-bold text-slate-900 mt-1 font-mono">
                {selectedCustomer.eventsCount} Events
              </p>
            </div>

            <div className="p-4 bg-[#f8fafc] border border-slate-100 rounded-xl space-y-1 text-xs col-span-2 md:col-span-1">
              <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Letzter Termin</p>
              <p className="text-sm font-semibold text-slate-700 mt-1.5 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                {selectedCustomer.lastEventDate}
              </p>
            </div>
          </div>

          {/* Collaborative Internal Notes Area */}
          <div className="space-y-3.5 pt-2">
            <div className="flex justify-between items-center bg-[#f0f4ff]/50 border border-blue-50 p-3 rounded-lg">
              <div className="text-xs">
                <span className="font-bold text-slate-700">Interne Notizen & Präferenzen</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  Zuletzt aktualisiert von: <strong className="font-semibold text-slate-600">{selectedCustomer.notesUpdatedBy}</strong> ({selectedCustomer.notesUpdatedAt})
                </span>
              </div>
              
              <button
                onClick={handleNotesSave}
                className="bg-[#00288e] text-white hover:opacity-90 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm active:scale-95 shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                Speichern
              </button>
            </div>

            <div className="relative">
              <textarea
                value={currentNotes}
                onChange={e => handleNotesChange(e.target.value)}
                placeholder="Tragen Sie kulinarische Präferenzen, Bestuhlungswünsche oder logistische Besonderheiten des Kunden ein..."
                rows={4}
                className="w-full border border-slate-200 focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e] rounded-xl p-4 text-xs outline-none transition-all resize-none shadow-inner"
              />
              
              {isSavedAlert && (
                <div className="absolute bottom-4 right-4 bg-green-500 text-white animate-fade-in flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Gespeichert!
                </div>
              )}
            </div>
          </div>

          {/* Historical Events Timeline (Invoice List) */}
          <div className="space-y-4 pt-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">Umsatz-Historie & PDF-Belege ({customerInvoices.length})</h3>
            
            <div className="border border-slate-100 rounded-xl divide-y divide-slate-100 overflow-hidden bg-white">
              {customerInvoices.length === 0 ? (
                <p className="p-4.5 text-xs text-slate-400 italic text-center">Keine abgeschlossenen Buchungsbelege für diesen Kunden vorhanden.</p>
              ) : (
                customerInvoices.map(inv => (
                  <div key={inv.invoiceNo} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-[#f8fafc]/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-50 text-purple-700 rounded-lg">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-800">{inv.eventName}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Posten: <strong className="font-medium text-slate-600">{inv.invoiceNo}</strong> • {inv.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <span className="font-mono text-xs font-bold text-slate-700">
                        {inv.amount.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €
                      </span>
                      <button 
                        onClick={() => alert(`Rechnung ${inv.invoiceNo} als PDF exportiert`)}
                        className="p-1 px-2 border border-slate-200/80 hover:bg-slate-50 text-[#00288e] hover:border-[#00288e] rounded text-[10px] font-bold tracking-wide uppercase transition-all shrink-0"
                      >
                        PDF
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

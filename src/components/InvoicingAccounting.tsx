import { useState } from 'react';
import { Invoice } from '../types';
import { FileText, TrendingUp, DollarSign, Clock, Download, ArrowRight, Table, ChevronRight, Check } from 'lucide-react';

interface InvoicingAccountingProps {
  invoices: Invoice[];
  onSelectInvoice: (invoiceNo: string) => void;
}

export default function InvoicingAccounting({
  invoices,
  onSelectInvoice
}: InvoicingAccountingProps) {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Paid' | 'Pending' | 'Overdue'>('All');

  const filteredInvoices = invoices.filter(inv => {
    if (selectedFilter === 'All') return true;
    return inv.status === selectedFilter;
  });

  // Calculate stats KPIs
  const totalOffen = invoices
    .filter(i => i.status !== 'Paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalBezahlt = invoices
    .filter(i => i.status === 'Paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalGesamt = totalBezahlt + totalOffen;

  return (
    <div className="space-y-6" id="accounting-ledger-view">
      {/* Financial KPIs row cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Umsatz gesamt</span>
            <p className="text-xl font-bold font-mono text-[#00288e]">{totalGesamt.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €</p>
            <p className="text-[10px] text-green-500 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +14.5% vs. Vormonat
            </p>
          </div>
          <div className="p-3 bg-blue-50/50 text-[#00288e] rounded-xl shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Offene Posten</span>
            <p className="text-xl font-bold font-mono text-amber-600">{totalOffen.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">3 Rechnungen ausstehend</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Erzielte Erlöse</span>
            <p className="text-xl font-bold font-mono text-emerald-600">{totalBezahlt.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">Über Kassen abgerechnet</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            <Check className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Ledger Table Section */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 md:p-6 shadow-sm">
        
        {/* Table Toolbar controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5 mb-5">
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-slate-900 uppercase">Rechnungsjournal</h3>
            <p className="text-[11px] text-slate-400">Chronologische Aufstellung aller Belege</p>
          </div>

          <div className="flex bg-[#f2f4f6] p-1 rounded-lg border border-slate-200/50">
            {(['All', 'Paid', 'Pending', 'Overdue'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedFilter(tab)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all uppercase ${
                  selectedFilter === tab
                    ? 'bg-white text-[#191c1e] shadow-xs'
                    : 'text-[#444653] hover:text-[#191c1e]'
                }`}
              >
                {tab === 'All' ? 'Alle' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Ledger table list layout */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pt-1">Beleg-Nr.</th>
                <th className="pb-3 pt-1">Kunden / Event</th>
                <th className="pb-3 pt-1">Erstellt am</th>
                <th className="pb-3 pt-1">Fälligkeit</th>
                <th className="pb-3 pt-1">Betrag (Brutto)</th>
                <th className="pb-3 pt-1 text-center">Status</th>
                <th className="pb-3 pt-1 text-right">Aktionen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredInvoices.map(inv => (
                <tr 
                  key={inv.invoiceNo} 
                  className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                  onClick={() => onSelectInvoice(inv.invoiceNo)}
                >
                  <td className="py-4 font-mono font-bold text-slate-600 group-hover:text-[#00288e]">{inv.invoiceNo}</td>
                  <td className="py-4">
                    <p className="font-bold text-slate-800">{inv.companyName}</p>
                    <p className="text-[10px] text-slate-400 font-semibold">{inv.eventName}</p>
                  </td>
                  <td className="py-4 text-slate-500 font-mono">{inv.date}</td>
                  <td className="py-4 text-slate-500 font-mono">{inv.dueDate}</td>
                  <td className="py-4 font-mono font-bold text-slate-800">
                    {inv.amount.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €
                  </td>
                  <td className="py-4 text-center">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block ${
                      inv.status === 'Paid'
                        ? 'bg-green-100 text-green-700'
                        : inv.status === 'Overdue'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inv.status === 'Paid' ? 'Bezahlt' : inv.status === 'Overdue' ? 'Mahnstufe 1' : 'Unerledigt'}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectInvoice(inv.invoiceNo);
                      }}
                      className="text-[#00288e] hover:bg-[#00288e]/10 p-1.5 rounded-lg transition-colors inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"
                    >
                      Details <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Info footer and CSV Export */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-5 border-t border-slate-100 text-[10px] text-slate-400">
          <p>Zeige <strong className="text-slate-600">{filteredInvoices.length}</strong> von <strong className="text-slate-600">{invoices.length}</strong> Belegen im aktuellen Journal.</p>
          <button 
            type="button"
            onClick={() => alert('Finanzbericht als CSV-Datei exportiert')}
            className="flex items-center gap-1.5 border border-slate-200 hover:bg-slate-50 hover:border-slate-400 px-3 py-1.5 rounded-lg text-slate-600 transition-colors font-semibold select-none"
          >
            <Download className="w-3.5 h-3.5" /> CSV-Export (DATEV)
          </button>
        </div>

      </div>
    </div>
  );
}

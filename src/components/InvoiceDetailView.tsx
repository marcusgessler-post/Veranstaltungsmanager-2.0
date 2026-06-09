import { useState } from 'react';
import { Invoice } from '../types';
import { ArrowLeft, Printer, FileCheck, DollarSign, Calendar, Clock, BadgeAlert, Coins } from 'lucide-react';

interface InvoiceDetailViewProps {
  invoice: Invoice;
  onBack: () => void;
  onMarkAsPaid: (invoiceNo: string) => void;
}

export default function InvoiceDetailView({
  invoice,
  onBack,
  onMarkAsPaid
}: InvoiceDetailViewProps) {
  const [localStatus, setLocalStatus] = useState<string>(invoice.status);
  const [localHistory, setLocalHistory] = useState(invoice.history);

  const handleMarkPaid = () => {
    onMarkAsPaid(invoice.invoiceNo);
    setLocalStatus('Paid');
    setLocalHistory([
      { date: 'Heute', time: 'Gerade eben', title: 'Manuelle Statusänderung', desc: 'Beleg manuell als BEZAHLT markiert.' },
      ...localHistory
    ]);
  };

  const formatPrice = (val: number) => {
    return val.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto" id="invoice-detail-view">
      {/* Top action bar */}
      <div className="flex justify-between items-center bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs">
        <button
          onClick={onBack}
          className="px-4 py-2 hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-705 flex items-center gap-1.5 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Zurück zum Journal
        </button>

        <div className="flex items-center gap-2">
          {localStatus !== 'Paid' && (
            <button
              onClick={handleMarkPaid}
              className="px-4 py-2 bg-emerald-600 font-bold hover:bg-emerald-500 text-white text-xs flex items-center gap-1.5 rounded-lg shadow-xs transition-colors active:scale-95"
            >
              <FileCheck className="w-4 h-4" /> Als Bezahlt buchen
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="px-4 py-2 hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 rounded-lg transition-colors"
          >
            <Printer className="w-4 h-4" /> Beleg Drucken
          </button>
        </div>
      </div>

      {/* Main formal Invoice sheet card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-8 md:p-12 relative overflow-hidden formal-invoice-sheet font-sans">
        
        {/* Status watermark banner */}
        <div className="absolute right-0 top-0 pt-8 pr-8 select-none">
          <span className={`text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block ${
            localStatus === 'Paid'
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : localStatus === 'Overdue'
              ? 'bg-red-100 text-red-800 border border-red-300'
              : 'bg-amber-100 text-amber-800 border border-amber-300'
          }`}>
            {localStatus === 'Paid' ? 'Bezahlt' : localStatus === 'Overdue' ? 'FÄLLIG' : 'OFFEN'}
          </span>
        </div>

        {/* Corporate header block */}
        <div className="grid grid-cols-2 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-bold text-lg text-[#00288e] tracking-tight">ProGast Event Manager</span>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mb-3">Zentrale & Finanzwesen</p>
            <div className="text-[11px] leading-relaxed text-slate-500 space-y-0.5">
              <p>Gastronomie-Konzepte GmbH</p>
              <p>Musterstraße 42c (Kneisterei)</p>
              <p>40212 Düsseldorf</p>
              <p className="pt-1 select-all">rechnung@progast-events.de</p>
              <p>St.-Nr: 106/5742/1199 | USt-IdNr: DE 312 458 920</p>
            </div>
          </div>

          <div className="text-right">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">RECHNUNG</h1>
            <p className="text-xs text-[#00288e] font-bold mt-1 font-mono">{invoice.invoiceNo}</p>
            
            <div className="text-[11px] text-slate-500 space-y-1 mt-6">
              <p>Belegdatum: <strong className="font-mono text-slate-800">{invoice.date}</strong></p>
              <p>Leistungszeitraum: <strong className="font-mono text-slate-800">Oktober 2023</strong></p>
              <p>Fälligkeit: <strong className="font-mono text-slate-800">{invoice.dueDate}</strong></p>
              <p>Mandanten-Konto: <strong className="font-mono text-slate-800">100582</strong></p>
            </div>
          </div>
        </div>

        {/* Adress of recipient */}
        <div className="border-t border-b border-slate-100 py-6 mb-10 text-[11px] leading-relaxed">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-2">Rechnungsadresse</p>
          <div className="text-slate-800 font-semibold">
            <p>{invoice.companyName}</p>
            <p>z. Hd. {invoice.clientName}</p>
            <p>Werftstraße 8-10</p>
            <p>40221 Düsseldorf</p>
          </div>
        </div>

        {/* Formal Items breakdown list */}
        <table className="w-full text-left text-xs mb-8">
          <thead>
            <tr className="border-b border-slate-200/80 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="pb-3 w-8 text-center">Pos</th>
              <th className="pb-3">Beschreibung</th>
              <th className="pb-3 text-center">Satz</th>
              <th className="pb-3 text-right">Netto</th>
              <th className="pb-3 text-right">MwSt</th>
              <th className="pb-3 text-right">Gesamt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoice.items.map((it, idx) => {
              const vatRate = it.vat === '7%' ? 0.07 : 0.19;
              const itemVat = it.amount * vatRate;
              const itemTotal = it.amount + itemVat;

              return (
                <tr key={idx} className="text-slate-700">
                  <td className="py-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                  <td className="py-3.5 pr-4">
                    <p className="font-bold text-slate-800">{it.description}</p>
                    {it.details && <p className="text-[10px] text-slate-400 mt-0.5">{it.details}</p>}
                  </td>
                  <td className="py-3.5 text-center font-mono font-semibold">{it.vat}</td>
                  <td className="py-3.5 text-right font-mono">{formatPrice(it.amount)}</td>
                  <td className="py-3.5 text-right font-mono">{formatPrice(itemVat)}</td>
                  <td className="py-3.5 text-right font-semibold font-mono text-slate-900">{formatPrice(itemTotal)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Bottom mathematical summations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-200/80 text-xs">
          {/* Payment Terms instructions */}
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
              <span className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">Zahlungshinweis</span>
              <p className="text-[11px] leading-relaxed text-slate-600">
                Bitte überweisen Sie den fälligen Betrag unter Angabe des Verwendungszwecks <strong className="text-slate-800 font-mono">{invoice.reference}</strong> auf unser unten genanntes Empfängerkonto.
              </p>
            </div>
            
            <div className="text-[10px] leading-relaxed text-slate-400 select-none">
              <p>Empfänger: Gastronomie-Konzepte GmbH</p>
              <p>Bank: Sparkasse Düsseldorf | IBAN: DE72 3005 0101 0244 5712 00</p>
              <p>BIC: WELADED1DUS | Referenz: {invoice.reference}</p>
            </div>
          </div>

          {/* Value distribution sum list */}
          <div className="space-y-2.5 font-medium">
            <div className="flex justify-between text-slate-600">
              <span>Nettosumme gesamt</span>
              <span className="font-mono">{formatPrice(invoice.netAmount)}</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Umsatzsteuer 19%</span>
              <span className="font-mono">{formatPrice(invoice.vat19Amount)}</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Umsatzsteuer 7%</span>
              <span className="font-mono">{formatPrice(invoice.vat7Amount)}</span>
            </div>
            
            {invoice.depositAmount > 0 && (
              <div className="flex justify-between text-[#10B981] pt-1.5 border-t border-slate-100">
                <span className="flex items-center gap-1"><Coins className="w-3.5 h-3.5 translate-y-[-1px]" /> Relevanz Anzahlung (schon bezahlt)</span>
                <span className="font-mono">-{formatPrice(invoice.depositAmount)}</span>
              </div>
            )}

            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-3 border-t-2 border-slate-800">
              <span>Rechnungsbetrag Brutto</span>
              <span className="font-mono">{formatPrice(invoice.grossAmount - invoice.depositAmount)}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Invoice change audit history tracking */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
        <h4 className="font-bold text-xs uppercase text-[#444653] tracking-wider">Änderungsprotoll & Belegfluß</h4>
        <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 before:rounded-full text-xs">
          {localHistory.map((hist, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[24px] top-1.5 w-3.5 h-3.5 bg-white border-2 border-[#00288e] rounded-full inline-block" />
              <div>
                <header className="flex gap-2 items-center">
                  <span className="font-bold text-slate-800">{hist.title}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{hist.date} • {hist.time}</span>
                </header>
                {hist.desc && <p className="text-[#444653] mt-0.5">{hist.desc}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

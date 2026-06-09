import { useState } from 'react';
import { BookingEvent } from '../types';
import { TrendingUp, BarChart3, Target, Beer, AlertCircle, ShoppingCart } from 'lucide-react';

interface AnalyticsDashboardProps {
  events: BookingEvent[];
}

export default function AnalyticsDashboard({
  events
}: AnalyticsDashboardProps) {
  const [selectedRange, setSelectedRange] = useState<'Monat' | 'Quartal' | 'Jahr'>('Monat');

  // Simple statistics
  const totalRevenue = events.reduce((sum, e) => sum + e.revenue, 0);
  const targetMonthly = 85000;
  const currentRatio = (totalRevenue / targetMonthly) * 105;

  const popularAddons = [
    { name: 'Gala Buffet Classic', percentage: 55, count: 8, color: 'bg-[#7C3AED]' },
    { name: 'Premium BBQ Special', percentage: 25, count: 4, color: 'bg-[#0891B2]' },
    { name: 'Vegetarian Garden', percentage: 20, count: 3, color: 'bg-[#10B981]' }
  ];

  return (
    <div className="space-y-6" id="analytics-view">
      {/* Selection toolbar */}
      <div className="flex justify-between items-center bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm">
        <div className="space-y-0.5">
          <h3 className="font-bold text-sm text-slate-900 uppercase">Analytik & Prognose</h3>
          <p className="text-[11px] text-slate-400">Finanzprognosen, Standorterfolge & Lagerauswertung</p>
        </div>

        <div className="flex bg-[#f2f4f6] p-1 rounded-lg border border-slate-200/50">
          {(['Monat', 'Quartal', 'Jahr'] as const).map(scope => (
            <button
              key={scope}
              onClick={() => setSelectedRange(scope)}
              className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all uppercase ${
                selectedRange === scope
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-[#444653] hover:text-slate-900'
              }`}
            >
              {scope}
            </button>
          ))}
        </div>
      </div>

      {/* Grid blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: financial progress & beautiful SVG growth graph chart */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-xl p-6 shadow-sm space-y-6">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-[#00288e]" />
            Umsatzauslastung vs. Saisonaler Durchschnitt
          </h4>

          {/* Premium customized SVG Line graph representing dynamic metrics */}
          <div className="relative pt-2">
            <svg viewBox="0 0 500 200" className="w-full h-56 overflow-visible text-[#00288e]">
              {/* Grids */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f3f5" strokeWidth="1" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#f1f3f5" strokeWidth="1" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#f1f3f5" strokeWidth="1" />
              <line x1="0" y1="180" x2="500" y2="180" stroke="#e9ecef" strokeWidth="1.5" />

              {/* Glowing gradient path */}
              <defs>
                <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00288e" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00288e" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Shaded Area */}
              <path
                d="M 10 180 Q 100 130 180 150 T 320 80 T 420 50 L 490 60 L 490 180 Z"
                fill="url(#glowGrad)"
              />

              {/* Actual curve line */}
              <path
                d="M 10 180 Q 100 130 180 150 T 320 80 T 420 50 L 490 60"
                fill="none"
                stroke="#00288e"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Dotted target line */}
              <line x1="10" y1="75" x2="490" y2="75" stroke="#ba1a1a" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Highlighting nodes */}
              <circle cx="420" cy="50" r="5" fill="#00288e" stroke="white" strokeWidth="2" />
              <text x="400" y="32" className="font-mono text-[9px] font-bold fill-[#00288e]">PROGNOSE MAX</text>

              <circle cx="180" cy="150" r="5" fill="#f59e0b" stroke="white" strokeWidth="2" />

              {/* Labels */}
              <text x="10" y="195" className="font-mono text-[8px] fill-slate-400">Jan</text>
              <text x="100" y="195" className="font-mono text-[8px] fill-slate-400">März</text>
              <text x="180" y="195" className="font-mono text-[8px] fill-slate-400">Mai (Diesen Monat)</text>
              <text x="320" y="195" className="font-mono text-[8px] fill-slate-400">Juli</text>
              <text x="440" y="195" className="font-mono text-[8px] fill-slate-400">Sept / Nov</text>
            </svg>
            
            <div className="flex justify-between items-center text-[10px] text-slate-400 pt-3">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 bg-[#00288e] rounded-full inline-block" /> Realisierter Umsatz
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-1 border-t-2 border-dashed border-[#ba1a1a] inline-block" /> DATEV-Monatsbudget (€85.000,00)
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Target progression & Caterer popularity */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Progress gauge */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-emerald-500 font-bold" />
              Zielerreichung
            </h4>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-650">Aktuell gebucht</span>
                <span className="font-mono text-[#00288e]">{totalRevenue.toLocaleString('de-DE')} €</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(100, currentRatio)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0</span>
                <span>Umsatzziel: €{targetMonthly.toLocaleString()} ({(currentRatio).toFixed(0)}%)</span>
              </div>
            </div>
          </div>

          {/* Popular Catering Buffets list */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800">Verpflegungs-Präferenzen (YTD)</h4>
            
            <div className="space-y-4 pt-1">
              {popularAddons.map((add, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-700">
                    <span className="font-semibold">{add.name}</span>
                    <span className="font-mono font-bold text-slate-500">{add.percentage}% ({add.count}x)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div className={`${add.color} h-full rounded-full`} style={{ width: `${add.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time stock alarms */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Beer className="w-4.5 h-4.5 text-amber-500" />
                Getränkebestand Alarme
              </h4>
              <span className="text-[10px] bg-red-50 text-[#ba1a1a] font-bold px-2 py-0.5 rounded-full select-none">
                2 Kritisch
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'König-Pilsener Fass (50L)', quantity: '15L verbleibend', state: 'WARN' },
                { name: 'Sekt Rose Hausmarke', quantity: '24 Flaschen verbleibend', state: 'OK' }
              ].map((stock, i) => (
                <div key={i} className="flex justify-between items-center text-xs p-2.5 rounded-lg border border-slate-100/60 bg-[#fafafa]">
                  <div>
                    <span className="font-bold text-slate-800 block">{stock.name}</span>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">{stock.quantity}</span>
                  </div>
                  
                  {stock.state === 'WARN' ? (
                    <button 
                      onClick={() => alert(`Fass König-Pilsener wird im Großmarkt nachbestellt...`)}
                      className="px-2.5 py-1 bg-red-50 text-[#ba1a1a] hover:bg-[#ba1a1a] hover:text-white rounded text-[9.5px] font-bold uppercase transition-all select-none flex items-center gap-1 shrink-0"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Nachbestellen
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full select-none">Ausreichend</span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

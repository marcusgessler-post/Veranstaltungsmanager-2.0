import { useState } from 'react';
import { AlertNotification } from '../types';
import { Bell, Check, Trash2, ArrowUpRight, Cpu, Radio, ShieldCheck, MailWarning } from 'lucide-react';

interface NotificationsAlertsProps {
  alerts: AlertNotification[];
  onNavigate: (tab: string) => void;
}

export default function NotificationsAlerts({
  alerts,
  onNavigate
}: NotificationsAlertsProps) {
  const [localAlerts, setLocalAlerts] = useState<AlertNotification[]>(alerts);

  const handleMarkAsRead = (id: string) => {
    setLocalAlerts(localAlerts.map(alt => 
      alt.id === id ? { ...alt, isRead: true } : alt
    ));
  };

  const handleRemove = (id: string) => {
    setLocalAlerts(localAlerts.filter(alt => alt.id !== id));
  };

  const unreadCount = localAlerts.filter(a => !a.isRead).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="notifications-alerts-view">
      
      {/* Main Alerts directory feed */}
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm space-y-6">
          
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <div className="space-y-0.5">
              <h3 className="font-bold text-sm text-slate-900 uppercase">Live-Monitor & Störungen</h3>
              <p className="text-[11px] text-slate-400">Automatische Überwachung des Gastronomiebetriebs</p>
            </div>

            <span className="bg-[#ba1a1a] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full select-none">
              {unreadCount} Ungelesen
            </span>
          </div>

          <div className="space-y-3.5">
            {localAlerts.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <p className="font-bold text-slate-700">Keine Alarme vorhanden!</p>
                <p className="mt-0.5">Sämtliche Systeme laufen störungsfrei.</p>
              </div>
            ) : (
              localAlerts.map(alt => (
                <div 
                  key={alt.id}
                  className={`border rounded-xl p-4 flex flex-col md:flex-row items-start justify-between gap-4 transition-all ${
                    alt.isRead 
                      ? 'border-slate-100 bg-white opacity-60' 
                      : alt.urgency === 'DRINGEND' 
                      ? 'border-red-200 bg-red-50/15' 
                      : 'border-slate-205/60 bg-[#fbfcfd]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full inline-block ${
                        alt.isRead ? 'bg-slate-300' : 'bg-[#ba1a1a] animate-pulse'
                      }`} />
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                        {alt.type} • {alt.time}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-900">{alt.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed max-w-xl">{alt.desc}</p>
                  </div>

                  <div className="flex items-center gap-2 md:self-center shrink-0">
                    {alt.actionLabel && !alt.isRead && (
                      <button
                        onClick={() => {
                          if (alt.actionLabel === 'Konflikt lösen') {
                            onNavigate('personal');
                          } else if (alt.actionLabel === 'Mahnung senden') {
                            onNavigate('rechnungen');
                          } else {
                            alert(`Aktion "${alt.actionLabel}" ausgelöst.`);
                          }
                        }}
                        className="px-3 py-1.5 bg-[#00288e] text-white hover:opacity-95 text-[10px] font-bold rounded flex items-center gap-1 transition-all"
                      >
                        {alt.actionLabel} <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}

                    {!alt.isRead ? (
                      <button
                        onClick={() => handleMarkAsRead(alt.id)}
                        className="p-1 px-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded text-[9.5px] font-bold uppercase transition-all select-none"
                      >
                        Gelesen
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRemove(alt.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                        title="Delete notification"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>

      {/* Right Column: Real-time API connections */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* API connection modules states */}
        <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-5 shadow-lg space-y-4 select-none">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-[#00288e]" />
              Schnittstellen-Status (API)
            </h4>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Synchronisation und Datenabgleiche mit Drittsystemen erfolgen vollautomatisch im Hintergrund.
          </p>

          <div className="space-y-3 pt-1">
            {[
              { system: 'Amadeus360 Kassenkopplung', state: 'Verbunden / Echtzeit', desc: 'Sichere Buchungsdaten-Übertragung' },
              { system: 'DATEV Lohnausweis (Mitarbeiter)', state: 'Bereit / Konform', desc: 'Rechtssichere Zeiterfassung' },
              { system: 'Stripe Payment Gateway', state: 'Aktiviert', desc: 'Anzahlungs-Abwicklung & Verifizierung' },
              { system: 'Google Maps Geolocation', state: 'Bereit', desc: 'Anreisekoordinaten-Kalkulation' }
            ].map((api, i) => (
              <div key={i} className="p-3 bg-slate-800/60 rounded-xl border border-slate-800 flex justify-between items-start gap-4 text-xs font-medium">
                <div>
                  <span className="font-semibold text-slate-200 block">{api.system}</span>
                  <span className="text-[9.5px] text-slate-400 block mt-0.5">{api.desc}</span>
                </div>
                
                <span className="text-[9.5px] font-bold text-emerald-400 font-mono truncate shrink-0 mt-0.5">
                  {api.state}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

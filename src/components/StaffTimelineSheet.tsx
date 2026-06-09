import { useState } from 'react';
import { BookingEvent, Staff } from '../types';
import { Clock, CheckSquare, Users, Phone, MapPin, ClipboardList, Send, FileCheck2, Info, AlertTriangle } from 'lucide-react';

interface StaffTimelineSheetProps {
  event: BookingEvent;
  crewMembers: Staff[];
}

export default function StaffTimelineSheet({
  event,
  crewMembers
}: StaffTimelineSheetProps) {
  // Checklist State
  const [checklist, setChecklist] = useState([
    { id: 'ch-1', desc: 'Sprechfunkmikrofone geladen & Empfänger getestet', checked: true },
    { id: 'ch-2', desc: 'Live-BBQ Grillkohle & Smoker vorgeheizt', checked: true },
    { id: 'ch-3', desc: '8 Flaschen Champagner zur Gratulation gekühlt', checked: false },
    { id: 'ch-4', desc: 'Notfall-Regenschirme an Garten-Garderobe bereitgestellt', checked: false },
    { id: 'ch-5', desc: 'Allergiker-Menükarten markiert und an Küche übergeben', checked: true }
  ]);

  const toggleCheck = (id: string) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const activeMilestones = event.schedule || [
    { time: '14:00', title: 'Crew Briefing & Tischaufbau', desc: 'Abstimmung Küche und Serviceleitfaden.', room: 'Großer Saal' },
    { time: '16:00', title: 'Empfang & Fingerfood', desc: 'Sekt mit Cranberry-Sirup auf der Terrasse.', room: 'Terrasse / Garten' },
    { time: '18:30', title: 'Buffet live Grillen', desc: 'Eröffnung der Grillstation (Pulled Pork & Wolfsbarsch).', room: 'Buffetbereich' },
    { time: '21:00', title: 'Party Eröffnung', desc: 'Erster Tanz Hochzeitspaar, Lichtshow wechselt auf Dance-Mode.', room: 'Großer Saal' },
    { time: '02:00', title: 'Ende & Reinigung', desc: 'Übergabe Halle an Reinigungsteam.', room: 'Gesamtanlage' }
  ];

  const handleDispatch = () => {
    alert('Schichtanweisungen erfolgreich per Push an alle eingeteilten Crew-Smartphones versendet!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="staff-timeline-sheet">
      
      {/* Central timeline block */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white border border-slate-100 rounded-xl p-6 md:p-8 shadow-sm space-y-6">
          
          {/* Header block details */}
          <div className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <span className="bg-[#ba1a1a]/15 text-[#ba1a1a] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider block w-fit">
                Mitarbeiter-Ablaufsheet (Aktiv)
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">{event.title}</h2>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                {event.location} • {event.room} • {event.guests} Gäste
              </p>
            </div>

            <button
              onClick={handleDispatch}
              className="px-4 py-2 bg-[#00288e] text-white hover:opacity-95 font-bold text-xs rounded-lg flex items-center gap-1.5 shadow-sm transition-all shrink-0 select-none active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              Routenplaner an Crew senden
            </button>
          </div>

          {/* Timeline Milestones Checkpoints */}
          <div className="space-y-6">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5 pl-1.5">
              <Clock className="w-4 h-4 text-[#00288e]" />
              Chronologischer Einsatzplan (Sekundengenaue Koordination)
            </h3>

            <div className="relative pl-7 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 before:rounded-full">
              {activeMilestones.map((mil, i) => (
                <div key={i} className="relative group">
                  {/* Indicator bullet */}
                  <span className="absolute -left-[27px] top-1 w-4.5 h-4.5 bg-white border-2 border-[#00288e] rounded-full group-hover:bg-[#00288e] transition-colors" />
                  
                  <div className="bg-[#f8fafc]/70 border border-slate-100 hover:border-slate-300 rounded-xl p-4 transition-all">
                    <header className="flex justify-between items-start gap-4 mb-1">
                      <h4 className="font-bold text-xs text-slate-900">{mil.title}</h4>
                      <span className="font-mono text-xs font-bold text-[#00288e] bg-blue-50/50 px-2.5 py-0.5 rounded-md">
                        {mil.time}
                      </span>
                    </header>
                    <p className="text-[11.5px] text-slate-500 leading-relaxed">{mil.desc}</p>
                    <span className="text-[9.5px] font-bold text-[#444653] uppercase tracking-wider block mt-2">
                      Zone: {mil.room}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Right control panel (Checklists and dynamic crew status dials) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Venue Operational Logistics checklist */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <ClipboardList className="w-4 h-4 text-[#00288e]" />
            Location-Checkliste
          </h4>

          <div className="space-y-3 pt-1">
            {checklist.map(item => (
              <label 
                key={item.id}
                className="flex items-start gap-3 cursor-pointer select-none text-xs text-slate-700 hover:bg-slate-50 p-1.5 rounded transition-colors"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleCheck(item.id)}
                  className="w-4 h-4 rounded text-[#00288e] focus:ring-[#00288e] mt-0.5"
                />
                <span className={item.checked ? 'line-through text-slate-400' : 'font-medium'}>
                  {item.desc}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Crew duty phone dial card list */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Users className="w-4.5 h-4.5 text-[#00288e]" />
              Eingeteiltes Crew-Team
            </h4>
            <span className="text-[10px] text-[#00288e] font-bold uppercase select-none">Live</span>
          </div>

          <div className="space-y-3.5 pt-1.5">
            {crewMembers.map(cr => (
              <div key={cr.id} className="flex items-center justify-between gap-3 text-xs border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <img 
                    src={cr.imageUrl} 
                    alt={cr.name} 
                    className="w-9 h-9 object-cover rounded-full bg-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-slate-900 leading-tight">{cr.name}</h5>
                    <p className="text-[10px] text-slate-400 font-semibold">{cr.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-full ${
                    cr.status === 'Im Einsatz' 
                      ? 'bg-green-100 text-green-700' 
                      : cr.status === 'Krank' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-slate-105 text-slate-500'
                  }`}>
                    {cr.status}
                  </span>
                  
                  {cr.status !== 'Krank' && (
                    <a 
                      href={`tel:+491761234567${cr.id}`}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors border border-slate-200"
                      title={`Call ${cr.name}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

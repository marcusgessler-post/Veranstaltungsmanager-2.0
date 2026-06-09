import { useState } from 'react';
import { Staff, BookingEvent } from '../types';
import { Users, AlertTriangle, CheckCircle, Sparkles, Plus, Trash2, ShieldAlert, BadgeInfo } from 'lucide-react';

interface StaffPlanningProps {
  staffList: Staff[];
  events: BookingEvent[];
  onUpdateStaff: (updatedStaff: Staff[]) => void;
}

export default function StaffPlanning({
  staffList,
  events,
  onUpdateStaff
}: StaffPlanningProps) {
  const [selectedEventId, setSelectedEventId] = useState<string>('ev-wedding');
  const [localStaff, setLocalStaff] = useState<Staff[]>(staffList);
  const [isConflictResolved, setIsConflictResolved] = useState<boolean>(false);

  // Selected event
  const selectedEvent = events.find(e => e.id === selectedEventId) || events[0];

  // Resolve Thomas Meyer conflict
  const handleResolveConflict = () => {
    const updated = localStaff.map(s => {
      if (s.id === 'st-thomas') {
        // Change Thomas Meyer status to Verfügbar, clear his current assigning
        return {
          ...s,
          status: 'Verfügbar' as const,
          currentShift: 'Frei',
          complianceWarning: undefined,
          assignedEventId: undefined
        };
      }
      if (s.id === 'st-lukas-m') {
        // Assign Lukas Müller as Service Leitung to the event
        return {
          ...s,
          role: 'Service Leitung (Stellv.)',
          status: 'Im Einsatz' as const,
          currentShift: '15:00 - 02:30',
          assignedEventId: 'ev-wedding'
        };
      }
      return s;
    });

    setLocalStaff(updated);
    onUpdateStaff(updated);
    setIsConflictResolved(true);
  };

  const activeRoster = localStaff.filter(s => s.assignedEventId === selectedEvent.id);
  const availableRoster = localStaff.filter(s => s.status === 'Verfügbar');

  return (
    <div className="space-y-6" id="staff-planning-view">
      {/* Event Details Ribbon selector */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold text-[#00288e] bg-blue-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Ausgewähltes Event
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-1">{selectedEvent.title}</h2>
          <p className="text-xs text-[#444653] mt-0.5">
            {selectedEvent.date} • {selectedEvent.timeStart} - {selectedEvent.timeEnd} • {selectedEvent.location} {selectedEvent.room && `(${selectedEvent.room})`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs text-[#444653] font-medium hidden sm:inline">Event wechseln:</label>
          <select 
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="border border-slate-200 rounded-lg p-2 text-xs bg-white text-slate-700 font-semibold outline-none focus:ring-2 focus:ring-[#00288e]"
          >
            {events.map(ev => (
              <option key={ev.id} value={ev.id}>{ev.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Roster & Recommendation Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Assigned Staff Grid */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wide flex items-center gap-2">
                <Users className="w-4.5 h-4.5 text-[#00288e]" />
                Aktuelles Schichtplan-Team ({activeRoster.length})
              </h3>
              
              <span className="text-[10px] font-mono text-slate-400">
                Soll: 3 Kräfte • Ist: {activeRoster.length}
              </span>
            </div>

            {/* Warning if Thomas Meyer has duplicate schedule */}
            {!isConflictResolved && localStaff.some(s => s.id === 'st-thomas' && s.assignedEventId === selectedEvent.id) && (
              <div className="bg-[#ffdad6] border-l-4 border-[#ba1a1a] p-4.5 rounded-xl mb-6 flex justify-between items-center gap-4 animate-shake">
                <div className="flex gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#ba1a1a] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-[#ba1a1a]">Doppelbuchungs-Konflikt!</h4>
                    <p className="text-[11px] text-[#93000a] mt-0.5">
                      Thomas Meyer ist zeitgleich beim Business Lunch im Haus am Fluss eingeteilt. DATEV-Vorgaben verletzen Ruhezeiten.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleResolveConflict}
                  className="bg-[#ba1a1a] text-white hover:bg-[#ba1a1a]/90 font-bold text-xs px-4 py-2 rounded-lg shrink-0 transition-all active:scale-95 shadow-sm"
                >
                  Konflikt Lösen
                </button>
              </div>
            )}

            {isConflictResolved && (
              <div className="bg-green-50 border-l-4 border-[#10B981] p-4.5 rounded-xl mb-6 flex items-center gap-3 text-[#065F46] animate-in slide-in-from-top-4 duration-300">
                <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0" />
                <div>
                  <h4 className="font-bold text-xs">Konflikt behoben</h4>
                  <p className="text-[11px] text-[#065F46] mt-0.5">
                    Thomas Meyer wurde von der Schicht freigestellt. Lukas Müller (Interim Serviceleitung) erfolgreich eingeteilt.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {activeRoster.map(s => {
                const hasWarning = s.id === 'st-thomas' && !isConflictResolved;
                return (
                  <div 
                    key={s.id} 
                    className={`border rounded-xl p-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                      hasWarning ? 'border-red-300 bg-red-50/20' : 'border-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <img 
                        src={s.imageUrl} 
                        alt={s.name} 
                        className="w-12 h-12 rounded-full object-cover bg-slate-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900">{s.name}</h4>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            s.role.includes('Leitung') ? 'bg-blue-50 text-[#00288e]' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {s.role}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Eingeteilte Zeit: <strong className="font-mono text-slate-800">{s.currentShift}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <span className="text-[11.5px] font-mono font-medium text-slate-500">
                        {s.hoursMonth} Std./Monat
                      </span>
                      {hasWarning ? (
                        <div className="p-1.5 bg-red-100 rounded-full text-red-600" title="Scheduling Conflict">
                          <AlertTriangle className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="p-1.5 bg-green-100 rounded-full text-green-600">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: AI Team Builder Advice */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#f0f4ff] border border-blue-100 rounded-xl p-5.5 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#00288e] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00288e]" />
                Chef AI Vorschlag
              </h4>
              <span className="bg-[#00288e] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                Optimal
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              Basierend auf den Qualifikationsprofilen, bisherigen Einsätzen und vertraglich geregelten Höchstarbeitszeiten empfiehlt Koch-AI folgendes Team für die Hochzeit:
            </p>

            <div className="space-y-3.5 pt-1">
              {[
                { role: 'Serviceleitung', rec: isConflictResolved ? 'Lukas Müller' : 'Thomas Meyer (Konflikt!)', state: isConflictResolved ? 'GOOD' : 'WARN' },
                { role: 'Bar Chef', rec: 'Sarah König', state: 'GOOD' },
                { role: 'Event Tech', rec: 'Lukas Weber', state: 'GOOD' }
              ].map((rec, i) => (
                <div key={i} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-200/50 text-xs text-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold">{rec.role}</span>
                    <span className="font-bold mt-0.5 block">{rec.rec}</span>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 font-bold rounded-full ${
                    rec.state === 'WARN' ? 'bg-[#ffdad6] text-[#93000a]' : 'bg-green-50 text-[#065F46]'
                  }`}>
                    {rec.state === 'WARN' ? 'Overbooked' : 'Matched'}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-white/50 p-3 rounded-lg text-[10px] leading-relaxed text-[#444653]">
              Unsere AI prognostiziert eine Service-Zufriedenheit von <strong className="text-[#00288e]">98%</strong> mit diesem eingeteilten Team.
            </div>
          </div>

          {/* Backup Staff List */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#444653]">Verfügbare Reservekräfte ({availableRoster.length})</h5>
            
            <div className="space-y-3">
              {availableRoster.map(s => (
                <div key={s.id} className="flex items-center justify-between text-xs p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={s.imageUrl} 
                      alt={s.name} 
                      className="w-8 h-8 rounded-full object-cover bg-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{s.name}</p>
                      <p className="text-[10px] text-slate-400">{s.role}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-[#065F46] bg-green-50 px-2 py-0.5 rounded-full">
                    Frei
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { BookingEvent } from '../types';
import { Calendar, Users, Utensils, Clock, MapPin, AlertTriangle, ArrowRight, TrendingUp, Sparkles, Inbox, Award } from 'lucide-react';

interface CalendarDashboardProps {
  events: BookingEvent[];
  onSelectEvent: (eventId: string) => void;
  onNavigate: (tab: string) => void;
  onAddEventClick: () => void;
}

export default function CalendarDashboard({
  events,
  onSelectEvent,
  onNavigate,
  onAddEventClick
}: CalendarDashboardProps) {
  const [selectedFilter, setSelectedFilter] = useState<'Alle' | 'Kneisterei' | 'Haus am Fluss'>('Alle');

  // Filter events based on location filter
  const todayEvents = events.filter(e => e.date === '2024-05-14' && (selectedFilter === 'Alle' || e.location === selectedFilter));
  const tomorrowEvents = events.filter(e => e.date === '2024-05-15' && (selectedFilter === 'Alle' || e.location === selectedFilter));

  const totalEventsCount = events.length + 9; // mock total woche
  const revenueForecast = '8.4k';
  const openInquiries = 6;
  const staffStatus = '92%';

  return (
    <div className="space-y-6" id="dashboard-view">
      {/* Resource Warning Banner */}
      <div className="bg-[#ffdad6] border-l-4 border-[#ba1a1a] p-4 rounded-xl flex items-start justify-between gap-4 animate-pulse-subtle shadow-sm">
        <div className="flex gap-3">
          <div className="p-1 bg-[#ba1a1a]/10 rounded-lg text-[#ba1a1a]">
            <AlertTriangle className="w-5 h-5 shrink-0" />
          </div>
          <div>
            <h4 className="font-semibold text-sm text-[#93000a]">Personalmangel festgestellt</h4>
            <p className="text-xs text-[#93000a] mt-1">
              Für den 24. Mai (Hochzeit Müller) fehlen noch 2 Servicekräfte in der Kneisterei. Bitte Ressourcen prüfen.
            </p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('personal')}
          className="text-[#ba1a1a] hover:bg-[#ba1a1a]/10 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
        >
          Lösen
        </button>
      </div>

      {/* Location Filter & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex bg-[#f2f4f6] p-1 rounded-full border border-slate-200/50">
          {(['Alle', 'Kneisterei', 'Haus am Fluss'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedFilter === filter
                  ? 'bg-white text-[#00288e] shadow-sm'
                  : 'text-[#444653] hover:text-[#00288e]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#444653] font-medium flex items-center gap-2">
          <span>Aktiv:</span>
          <span className="font-bold text-[#00288e]">{selectedFilter === 'Alle' ? 'Alle Locations' : selectedFilter}</span>
        </div>
      </div>

      {/* Grid Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Agenda Timeline */}
        <div className="lg:col-span-8 space-y-6">
          {/* Today, 14. Mai */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#191c1e] flex items-center gap-2">
                Heute, 14. Mai
                <span className="bg-[#00288e] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {todayEvents.length} Events
                </span>
              </h3>
              <button 
                onClick={() => onNavigate('alerts')}
                className="text-xs font-bold text-[#00288e] hover:bg-[#00288e]/5 px-3 py-1 rounded-full transition-all"
              >
                Mehr Details
              </button>
            </div>

            {todayEvents.length === 0 ? (
              <div className="bg-[#f2f4f6] border border-dashed border-slate-300 rounded-xl p-8 text-center text-[#444653]">
                Keine Veranstaltungen an diesem Tag gefiltert.
              </div>
            ) : (
              <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 before:rounded-full">
                <p className="text-[11px] font-bold text-[#444653] uppercase tracking-widest pl-2">
                  Parallelbetrieb 18:00 - 02:00
                </p>

                {todayEvents.map(event => (
                  <div
                    key={event.id}
                    onClick={() => {
                      if (event.id === 'ev-wedding' || event.id === 'ev-1') {
                        onSelectEvent(event.id);
                      } else {
                        onSelectEvent(event.id);
                      }
                    }}
                    className={`bg-white border hover:border-[#00288e] rounded-2xl p-5 shadow-sm hover:shadow transition-all cursor-pointer group flex items-start gap-4 relative overflow-hidden`}
                  >
                    {/* Location strip */}
                    <div 
                      className={`w-1.5 self-stretch rounded-full transition-transform group-hover:scale-y-105 ${
                        event.location === 'Kneisterei' ? 'bg-[#7C3AED]' : 'bg-[#0891B2]'
                      }`}
                    />
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-[#191c1e] group-hover:text-[#00288e] transition-colors">
                            {event.title}
                          </h4>
                          <p className="text-xs text-[#444653] font-medium mt-0.5">
                            {event.location} • {event.room}
                          </p>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full select-none ${
                          event.status === 'Bestätigt' 
                            ? 'bg-[#10B981]/15 text-[#10B981]' 
                            : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                        }`}>
                          {event.status}
                        </span>
                      </div>

                      {/* Meta parameters icons */}
                      <div className="flex flex-wrap gap-4 text-xs font-mono text-[#444653] pt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{event.timeStart} - {event.timeEnd}</span>
                        </div>
                        {event.menu && (
                          <div className="flex items-center gap-1">
                            <Utensils className="w-3.5 h-3.5 text-slate-400" />
                            <span>{event.menu}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{event.guests} Personen</span>
                        </div>
                      </div>

                      {event.setupTime && (
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#444653]">
                          <span>Setup: <strong className="font-mono">{event.setupTime}</strong> | Abbau: <strong className="font-mono">{event.abbauTime}</strong></span>
                          <span className="text-[#00288e] font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                            Details <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Tomorrow, 15. Mai */}
          <section className="space-y-4 pt-2">
            <h3 className="text-lg font-bold text-[#191c1e]">Morgen, 15. Mai</h3>
            {tomorrowEvents.length === 0 ? (
              <div className="bg-white border border-dashed border-slate-200 rounded-xl p-8 text-center text-[#444653] shadow-sm">
                Keine Termine für morgen eingetragen.
              </div>
            ) : (
              tomorrowEvents.map(event => (
                <div
                  key={event.id}
                  onClick={() => onSelectEvent(event.id)}
                  className="bg-white border border-slate-200/60 hover:border-[#00288e] rounded-xl p-5 shadow-sm hover:shadow transition-all cursor-pointer group flex items-start gap-4"
                >
                  <div className="w-1.5 self-stretch bg-[#0891B2] rounded-full" />
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm text-[#191c1e] group-hover:text-[#00288e] transition-colors">{event.title}</h4>
                        <p className="text-xs text-[#444653] font-medium">{event.location} • {event.room}</p>
                      </div>
                      <span className="bg-[#10B981]/15 text-[#10B981] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {event.status}
                      </span>
                    </div>
                    <div className="flex gap-4 text-xs font-mono text-[#444653] pt-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{event.timeStart} - {event.timeEnd}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>{event.guests} Pers.</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>

        {/* Right Sidebar: Stats & Mini-Calendar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Stats Overview */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#444653] flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#00288e]" />
              Wochenübersicht
            </h5>
            
            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-3.5 bg-[#f7f9fb] rounded-xl border border-slate-100">
                <p className="text-[11px] font-semibold text-[#444653]">Events gesamt</p>
                <p className="text-xl font-bold text-[#00288e] mt-1">{totalEventsCount}</p>
              </div>
              <div className="p-3.5 bg-[#f7f9fb] rounded-xl border border-slate-100">
                <p className="text-[11px] font-semibold text-[#444653]">Umsatzprognose</p>
                <p className="text-xl font-bold text-[#00288e] mt-1">€{revenueForecast}</p>
              </div>
              <div className="p-3.5 bg-[#f7f9fb] rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-100/50 transition-colors" onClick={() => onNavigate('alerts')}>
                <p className="text-[11px] font-semibold text-[#444653]">Anfragen offen</p>
                <p className="text-xl font-bold text-[#F59E0B] mt-1">{openInquiries}</p>
              </div>
              <div className="p-3.5 bg-[#f7f9fb] rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-100/50 transition-colors" onClick={() => onNavigate('personal')}>
                <p className="text-[11px] font-semibold text-[#444653]">Personalstatus</p>
                <p className="text-xl font-bold text-[#ba1a1a] mt-1">{staffStatus}</p>
              </div>
            </div>
          </div>

          {/* Mini Calendar Widget */}
          <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h5 className="text-sm font-bold text-[#191c1e]">Mai 2024</h5>
              <div className="text-xs text-[#00288e] font-semibold">Aktuell</div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {['M', 'D', 'M', 'D', 'F', 'S', 'S'].map((day, idx) => (
                <div key={idx} className="text-[#444653] font-bold py-1 select-none">{day}</div>
              ))}
              
              {/* Dummy Dates */}
              <div className="py-1.5 text-slate-300">1</div>
              <div className="py-1.5 text-slate-300">2</div>
              <div className="py-1.5 text-slate-300">3</div>
              <div className="py-1.5 text-slate-300">4</div>
              <div className="py-1.5 text-slate-300">5</div>
              <div className="py-1.5 text-[#191c1e] font-medium">6</div>
              <div className="py-1.5 text-[#191c1e] font-medium">7</div>
              
              <div className="py-1.5 text-[#191c1e] font-medium">8</div>
              <div className="py-1.5 text-[#191c1e] font-medium">9</div>
              <div className="py-1.5 text-[#191c1e] font-medium">10</div>
              <div className="py-1.5 text-[#191c1e] font-medium">11</div>
              <div className="py-1.5 text-[#191c1e] font-medium">12</div>
              <div className="py-1.5 text-[#191c1e] font-medium">13</div>
              
              {/* Today is 14th */}
              <div className="py-1.5 bg-[#00288e] text-white font-bold rounded-full shadow-sm relative z-10 scale-95">
                14
              </div>
              
              {/* 15 & 16 have dots */}
              <div className="py-1.5 text-[#00288e] font-bold relative cursor-pointer hover:bg-slate-100 rounded-full">
                15
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#00288e] rounded-full" />
              </div>
              <div className="py-1.5 text-[#00288e] font-bold relative cursor-pointer hover:bg-slate-100 rounded-full">
                16
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#00288e] rounded-full" />
              </div>
              
              <div className="py-1.5 text-[#191c1e] font-medium">17</div>
              <div className="py-1.5 text-[#191c1e] font-medium">18</div>
              <div className="py-1.5 text-[#191c1e] font-medium">19</div>
              <div className="py-1.5 text-[#191c1e] font-medium">20</div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#444653]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#00288e] rounded-full inline-block" />
                Heute, 14. Mai
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#00288e] rounded-full inline-block" />
                Event gebucht
              </span>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="bg-[#f0f4ff] border border-blue-100/50 rounded-xl p-4 flex items-center gap-4 text-xs text-[#00288e] font-semibold cursor-pointer hover:bg-[#e0ebff] transition-all" onClick={onAddEventClick}>
            <div className="p-2 bg-white rounded-lg text-[#00288e]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-800">Neue Anfrage planen?</p>
              <p className="text-[10px] text-[#00288e] mt-0.5">Zum geführten Multisteprechner →</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

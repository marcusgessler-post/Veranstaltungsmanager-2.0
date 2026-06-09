import { BookingEvent } from '../types';
import { Sparkles, Calendar, Clock, Map, Phone, HelpCircle, Heart, Star, Navigation } from 'lucide-react';

interface CustomerTimelineSheetProps {
  event: BookingEvent;
}

export default function CustomerTimelineSheet({
  event
}: CustomerTimelineSheetProps) {
  // Beautiful editorial customer-oriented wedding milestones
  const customerTimeline = [
    {
      time: '16:00',
      title: 'Herzlicher Empfang',
      desc: 'Wir heißen alle Ihre Gäste herzlich willkommen! Erfrischende kühle Begrüßungsgetränke, Sekt und leichter Rosmarinschaum werden im Schatten des malerischen Kastaniengartens gereicht.',
      icon: Star
    },
    {
      time: '17:30',
      title: 'Die Freie Trauung',
      desc: 'Einzigartiger historischer Traubogen im blühenden Gartenbereich. Unsere Streicher untermalen den emotionalen Höhepunkt mit sanften Klavierballaden.',
      icon: Heart
    },
    {
      time: '18:30',
      title: 'Exquisites Hochzeitsdinner',
      desc: 'Die Türen des festlichen Hauptsaals öffnen sich. Unser Küchenchef kocht direkt vor Ihren Augen erlesene kulinarische Spezialitäten an der Live-Cooking Grillstation.',
      icon: Sparkles
    },
    {
      time: '21:00',
      title: 'Traditioneller Eröffnungstanz',
      desc: 'Die Scheinwerfer dimmen und fokussieren auf Sie. Beginnen Sie die rauschende Party-Nacht mit Ihrem Eröffnungstanz. Die exklusive Cocktailbar öffnet parallel.',
      icon: Sparkles
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto" id="customer-timeline-sheet">
      
      {/* Immersive romantic hero intro */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 text-white p-8 md:p-14 shadow-xl text-center select-none">
        {/* Background visual graphics */}
        <div className="absolute inset-0 bg-radial-gradient from-blue-900/40 via-transparent to-transparent opacity-60 pointer-events-none" />
        
        <div className="relative space-y-4">
          <Heart className="w-10 h-10 text-red-400 mx-auto animate-pulse-subtle" />
          <h1 className="text-2xl md:text-4xl font-serif tracking-tight">Hochzeitsablauf von Sophie & Marc</h1>
          <p className="text-xs md:text-sm text-slate-300 font-medium max-w-lg mx-auto leading-relaxed">
            Wir freuen uns sehr darauf, diesen magischen Hochzeitstag gemeinsam mit Ihnen gestalten zu dürfen und in unvergessliche Augenblicke zu verwandeln.
          </p>
          
          <div className="flex justify-center gap-6 text-xs text-slate-400 pt-6 border-t border-slate-700/50 max-w-md mx-auto font-mono">
            <span>TERMIN: <strong className="text-white">15. Juni 2024</strong></span>
            <span>GASTGEBER: <strong className="text-white">Düsseldorf (Kneisterei)</strong></span>
          </div>
        </div>
      </div>

      {/* Grid: 2 columns - left timeline milestones, right coordinator block + maps outline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Milestones */}
        <div className="lg:col-span-8 space-y-4">
          {customerTimeline.map((tile, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-slate-100 hover:border-blue-100 p-6 md:p-8 rounded-2xl shadow-sm transition-all flex items-start gap-5 relative overflow-hidden"
            >
              <div className="p-3 bg-red-50 text-red-500 rounded-xl shrink-0">
                <tile.icon className="w-5 h-5" />
              </div>

              <div className="space-y-1.5 flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-sm md:text-base text-slate-900">{tile.title}</h3>
                  <span className="font-mono text-xs font-bold text-[#00288e] bg-blue-50/50 px-2.5 py-0.5 rounded-full">
                    {tile.time}
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-slate-500">{tile.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Info Box */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Coordinator Card */}
          <div className="bg-[#fcf8f2] border border-orange-100 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-800 flex items-center gap-1.5 border-b border-orange-200/50 pb-2.5">
              <Calendar className="w-4 h-4 text-amber-700" />
              Ihre Koordinatorin vor Ort
            </h4>

            <div className="flex items-center gap-3.5">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaGPVJqjFcrvk-pIzAGbKbwFirg1Nd-habl6zY0QvW4jPMv1qOQby8mabdu_TIgnsihf3pwQWVyi38-of4qGj5D8q6Y9joX1CmVkZxzHNUT3WmhqbuUZ3tl-nWjr1x9uMJeIhkmk1LE6yldt45MjUsZ0rPPQo9MIL9mGtqI82EgIEkFG-n3Dqbc-xvHYXidz3_2XuFjvSRyly5UPhtu9FrnBiTSgEN295IQEIgKIatKGYWP4HChUzm0nqVtany97C_1WbvqFx_rA" 
                alt="Sarah Weber" 
                className="w-12 h-12 rounded-full object-cover bg-slate-100 border border-amber-200/50"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs">
                <h5 className="font-bold text-slate-900 leading-tight">Sarah Weber</h5>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Barleitung & Event-Consultant</p>
              </div>
            </div>

            <p className="text-[11.5px] text-amber-950/80 leading-relaxed pt-1 select-none">
              „Ich freue mich riesig darauf, Sie und Ihre Familie auf Schritt und Tritt zu unterstützen. Wenn sich Pläne ändern, geben Sie mir einfach Bescheid.“
            </p>

            <a 
              href="tel:+49176142111"
              className="w-full py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors select-none block text-center"
            >
              <Phone className="w-3.5 h-3.5" />
              Direkter Anruf
            </a>
          </div>

          {/* Anreise / Maps Placeholder card */}
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Map className="w-4 h-4 text-[#00288e]" />
              Anreise & Parkmöglichkeiten
            </h4>

            {/* Simulated clean modern map block */}
            <div className="w-full h-32 bg-slate-100 rounded-xl relative overflow-hidden border border-slate-200/50 flex items-center justify-center text-center p-3">
              <div className="absolute inset-0 bg-cover bg-center opacity-30 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600')]" />
              <div className="relative text-xs space-y-2">
                <Navigation className="w-4 h-4 text-[#00288e] mx-auto animate-bounce-subtle" />
                <p className="font-bold text-slate-800">Kneisterei Düsseldorf</p>
                <p className="text-[10px] text-slate-400">Musterstraße 42c, 40212</p>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed block text-center">
              Vor unserem Tor befinden sich 25 kostenfreie Gästeparkplätze sowie Ladestationen für E-Mobilität.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

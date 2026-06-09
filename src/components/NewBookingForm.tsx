import { useState } from 'react';
import { BookingEvent, Customer } from '../types';
import { Calendar, Users, Utensils, AlertTriangle, ArrowLeft, ArrowRight, Check, Search, CheckCircle, Plus, FileText } from 'lucide-react';

interface NewBookingFormProps {
  existingCustomers: Customer[];
  onAddNewEvent: (newEvent: BookingEvent) => void;
  onCancel: () => void;
}

export default function NewBookingForm({
  existingCustomers,
  onAddNewEvent,
  onCancel
}: NewBookingFormProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Form State
  const [date, setDate] = useState<string>('2024-06-15');
  const [time, setTime] = useState<string>('16:00');
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [customerMode, setCustomerMode] = useState<'existing' | 'new'>('existing');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('cust-2');
  const [searchCustomerQuery, setSearchCustomerQuery] = useState<string>('');
  
  // New customer fields
  const [newCompany, setNewCompany] = useState<string>('');
  const [newContactName, setNewContactName] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  
  // Guests & Type
  const [guestCount, setGuestCount] = useState<number>(20);
  const [eventType, setEventType] = useState<string>('Hochzeit');
  const [overnightNeeded, setOvernightNeeded] = useState<boolean>(false);
  
  // Components & Services
  const [menuType, setMenuType] = useState<string>('Kein Menü gewählt');
  const [drinkPackage, setDrinkPackage] = useState<string>('Abrechnung nach Verbrauch');
  const [isTechChecked, setIsTechChecked] = useState<boolean>(false);
  const [isDecoChecked, setIsDecoChecked] = useState<boolean>(false);
  
  // Success state
  const [showSuccessOverlay, setShowSuccessOverlay] = useState<boolean>(false);

  // Calculations
  const getMenuPrice = () => {
    if (menuType.includes('Gala Buffet')) return 45;
    if (menuType.includes('Premium BBQ')) return 62;
    if (menuType.includes('Vegetarian Garden')) return 38;
    return 0;
  };

  const getDrinkPrice = () => {
    if (drinkPackage.includes('Basis Pauschale')) return 25;
    if (drinkPackage.includes('Premium Wein')) return 35;
    return 0;
  };

  const calculateTotals = () => {
    const menuPrice = getMenuPrice();
    const drinkPrice = getDrinkPrice();
    let netto = guestCount * (menuPrice + drinkPrice);
    
    if (isTechChecked) netto += 250;
    if (isDecoChecked) netto += 120;
    
    const vat = netto * 0.19;
    const total = netto + vat;
    
    return { netto, vat, total };
  };

  const { netto, vat, total } = calculateTotals();

  // Handle Room changes to simulate conflict on "Hauptsaal"
  const handleRoomToggle = (roomName: string) => {
    if (selectedRooms.includes(roomName)) {
      setSelectedRooms(selectedRooms.filter(r => r !== roomName));
    } else {
      setSelectedRooms([...selectedRooms, roomName]);
    }
  };

  const isHauptsaalSelected = selectedRooms.includes('Hauptsaal');

  const filteredCustomers = existingCustomers.filter(c =>
    c.name.toLowerCase().includes(searchCustomerQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchCustomerQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchCustomerQuery.toLowerCase())
  );

  const handleSubmit = () => {
    // Determine customer name
    let clientName = '';
    let companyName = '';
    if (customerMode === 'existing') {
      const found = existingCustomers.find(c => c.id === selectedCustomerId);
      clientName = found ? found.name : ' Thomas Weber';
      companyName = found ? found.company : 'Innovate Solutions GmbH';
    } else {
      clientName = newContactName || 'Gast';
      companyName = newCompany || 'Privat';
    }

    const newEvent: BookingEvent = {
      id: `ev-${Date.now()}`,
      title: `${eventType}: ${companyName || clientName}`,
      date: date || '2024-06-15',
      timeStart: time || '16:00',
      timeEnd: '02:00',
      location: 'Kneisterei',
      room: selectedRooms.join(', ') || 'Hauptsaal',
      status: 'Option',
      guests: guestCount,
      menu: menuType !== 'Kein Menü gewählt' ? menuType : undefined,
      drinkPackage: drinkPackage !== 'Abrechnung nach Verbrauch' ? drinkPackage : undefined,
      setupTime: '14:00',
      abbauTime: '02:00',
      progress: 60,
      type: eventType,
      revenue: parseFloat(netto.toFixed(2))
    };

    onAddNewEvent(newEvent);
    setShowSuccessOverlay(true);
  };

  const formatPrice = (value: number) => {
    return value.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  };

  return (
    <div className="relative">
      <main className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 relative">
        {/* Progress Stepper (Left sidebar block) */}
        <aside className="md:w-72 flex-shrink-0">
          <div className="bg-white border border-slate-100 p-6 rounded-xl shadow-sm sticky top-24">
            <nav className="space-y-6">
              {[
                { step: 1, label: 'Basis-Infos' },
                { step: 2, label: 'Kunden' },
                { step: 3, label: 'Gäste & Typ' },
                { step: 4, label: 'Komponenten' }
              ].map(item => (
                <div
                  key={item.step}
                  onClick={() => currentStep >= item.step && setCurrentStep(item.step)}
                  className={`flex items-center gap-4 cursor-pointer select-none transition-all ${
                    currentStep === item.step
                      ? 'text-[#00288e]'
                      : currentStep > item.step
                      ? 'text-[#10B981]'
                      : 'text-slate-400 pointer-events-none'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs ${
                    currentStep === item.step
                      ? 'border-[#00288e] bg-blue-50 text-[#00288e]'
                      : currentStep > item.step
                      ? 'border-[#10B981] bg-green-50 text-[#10B981]'
                      : 'border-slate-200 text-slate-400'
                  }`}>
                    {currentStep > item.step ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      item.step
                    )}
                  </span>
                  <span className="font-semibold text-sm">{item.label}</span>
                </div>
              ))}
            </nav>

            {/* Simulated Room Conflict warning */}
            {isHauptsaalSelected && (
              <div className="mt-8 p-4 bg-[#ffdad6] text-[#93000a] rounded-xl border border-red-200/50 animate-bounce-subtle">
                <div className="flex gap-2 items-start">
                  <AlertTriangle className="w-4 h-4 text-[#ba1a1a] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold">Belegungshinweis!</p>
                    <p className="mt-0.5">Hauptsaal am 15. Juni bereits teilweise reserviert. Option wird erstellt.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Form Content (Central section) */}
        <section className="flex-grow">
          <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-6 md:p-10 relative">
            <form onSubmit={e => e.preventDefault()} className="space-y-8">
              
              {/* STEP 1: BASIC INFO */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <header>
                    <h2 className="text-xl font-bold text-slate-900">Basis-Informationen</h2>
                    <p className="text-xs text-[#444653] mt-1">Wann und wo findet die Veranstaltung statt?</p>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-bold text-[#444653] uppercase tracking-wider">Datum</label>
                      <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#00288e] focus:border-[#00288e] transition-all outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-bold text-[#444653] uppercase tracking-wider">Uhrzeit (Beginn)</label>
                      <input
                        type="time"
                        value={time}
                        onChange={e => setTime(e.target.value)}
                        className="border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#00288e] focus:border-[#00288e] transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[11px] font-bold text-[#444653] uppercase tracking-wider block">Raumauswahl (Kneisterei)</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                      {[
                        { name: 'Hauptsaal', desc: 'capacity: 150' },
                        { name: 'Terrasse', desc: 'outdoor zone' },
                        { name: 'Separée', desc: 'cosy room' },
                        { name: 'Bar', desc: 'drinks hub' }
                      ].map(rm => (
                        <div
                          key={rm.name}
                          onClick={() => handleRoomToggle(rm.name)}
                          className={`border rounded-xl p-4 text-center cursor-pointer select-none transition-all active:scale-95 ${
                            selectedRooms.includes(rm.name)
                              ? 'bg-[#d0e1fb]/60 border-[#00288e] text-[#00288e]'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className={`text-xs font-semibold`}>{rm.name}</div>
                          <span className="text-[10px] text-slate-400 mt-1 block">{rm.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: CUSTOMER SELECTION */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <header>
                    <h2 className="text-xl font-bold text-slate-900">Kunde auswählen</h2>
                    <p className="text-xs text-[#444653] mt-1">Bestandskunde suchen oder neu anlegen.</p>
                  </header>

                  <div className="flex items-center gap-1.5 bg-[#f2f4f6] p-1.5 rounded-full w-fit">
                    <button
                      type="button"
                      onClick={() => setCustomerMode('existing')}
                      className={`px-6 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        customerMode === 'existing'
                          ? 'bg-white text-[#191c1e] shadow-sm'
                          : 'text-[#444653] hover:text-[#191c1e]'
                      }`}
                    >
                      Bestand
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomerMode('new')}
                      className={`px-6 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        customerMode === 'new'
                          ? 'bg-white text-[#191c1e] shadow-sm'
                          : 'text-[#444653] hover:text-[#191c1e]'
                      }`}
                    >
                      Neu anlegen
                    </button>
                  </div>

                  {customerMode === 'existing' ? (
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="text"
                          placeholder="Name, E-Mail oder Firma suchen..."
                          value={searchCustomerQuery}
                          onChange={e => setSearchCustomerQuery(e.target.value)}
                          className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#00288e] outline-none"
                        />
                      </div>

                      <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden bg-white max-h-56 overflow-y-auto">
                        {filteredCustomers.length === 0 ? (
                          <div className="p-4 text-center text-xs text-slate-400">Keine Kunden übereinstimmend.</div>
                        ) : (
                          filteredCustomers.map(cust => (
                            <div
                              key={cust.id}
                              onClick={() => setSelectedCustomerId(cust.id)}
                              className={`p-4 hover:bg-slate-50 cursor-pointer flex justify-between items-center transition-colors ${
                                selectedCustomerId === cust.id ? 'bg-blue-50/70' : ''
                              }`}
                            >
                              <div>
                                <p className="font-semibold text-sm text-[#191c1e]">{cust.company}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{cust.name} • {cust.email}</p>
                              </div>
                              {selectedCustomerId === cust.id && (
                                <CheckCircle className="w-5 h-5 text-[#00288e]" />
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-bold text-[#444653] uppercase">Firma (optional)</label>
                        <input
                          type="text"
                          placeholder="Müller Event GmbH"
                          value={newCompany}
                          onChange={e => setNewCompany(e.target.value)}
                          className="border border-slate-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-[#00288e]"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-bold text-[#444653] uppercase">Ansprechpartner *</label>
                        <input
                          type="text"
                          placeholder="Thomas Müller"
                          value={newContactName}
                          onChange={e => setNewContactName(e.target.value)}
                          className="border border-slate-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-[#00288e]"
                          required
                        />
                      </div>
                      <div className="flex flex-col gap-2 col-span-1 md:col-span-2">
                        <label className="text-[11px] font-bold text-[#444653] uppercase">E-Mail *</label>
                        <input
                          type="email"
                          placeholder="thomas@mueller-events.de"
                          value={newEmail}
                          onChange={e => setNewEmail(e.target.value)}
                          className="border border-slate-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-[#00288e]"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: GUEST COUNT & EVENT TYPE */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <header>
                    <h2 className="text-xl font-bold text-slate-900">Gäste & Event-Typ</h2>
                    <p className="text-xs text-[#444653] mt-1">Spezifizieren Sie den Umfang der Veranstaltung.</p>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[11px] font-bold text-[#444653] uppercase tracking-wider block">Personenzahl</label>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setGuestCount(Math.max(1, guestCount - 5))}
                          className="w-12 h-12 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors font-bold text-lg active:scale-90"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={guestCount}
                          onChange={e => setGuestCount(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-20 text-center font-bold text-xl border-none focus:ring-0 bg-transparent text-[#00288e] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setGuestCount(guestCount + 5)}
                          className="w-12 h-12 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors font-bold text-lg active:scale-90"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[11px] font-bold text-[#444653] uppercase tracking-wider block">Event-Typ</label>
                      <select
                        value={eventType}
                        onChange={e => setEventType(e.target.value)}
                        className="w-full border border-slate-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-[#00288e] bg-white appearance-none"
                      >
                        <option>Hochzeit</option>
                        <option>Firmenfeier</option>
                        <option>Tagung / Seminar</option>
                        <option>Geburtstag</option>
                        <option>Sonstiges</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-[#f2f4f6] p-5 rounded-xl border border-slate-200/40">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={overnightNeeded}
                        onChange={e => setOvernightNeeded(e.target.checked)}
                        className="w-4 h-4 rounded text-[#00288e] focus:ring-[#00288e]"
                      />
                      <span className="font-semibold text-xs text-slate-800">Hotelsuiten / Übernachtung benötigt? (Kontingent blocken)</span>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 4: COMPONENT SELECTION */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <header>
                    <h2 className="text-xl font-bold text-slate-900">Komponenten & Services</h2>
                    <p className="text-xs text-[#444653] mt-1">Menü, Getränkepauschalen und Veranstaltungstechnik wählen.</p>
                  </header>

                  <div className="space-y-4">
                    {/* Menu selection */}
                    <div className="border border-slate-200/80 rounded-xl p-4 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-[#00288e] rounded-lg">
                          <Utensils className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-xs text-slate-800">Menü / Buffet</h4>
                          <p className="text-[10px] text-slate-400">Verpflegungskonzept pro Person</p>
                        </div>
                      </div>
                      <select
                        value={menuType}
                        onChange={e => setMenuType(e.target.value)}
                        className="border-b border-slate-200 focus:border-[#00288e] pb-1 outline-none text-xs font-semibold bg-transparent"
                      >
                        <option>Kein Menü gewählt</option>
                        <option>Gala Buffet Classic (45,00 €)</option>
                        <option>Premium BBQ Special (62,00 €)</option>
                        <option>Vegetarian Garden (38,00 €)</option>
                      </select>
                    </div>

                    {/* Drink selection */}
                    <div className="border border-slate-200/80 rounded-xl p-4 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-[#00288e] rounded-lg">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-xs text-slate-800">Getränkepauschale</h4>
                          <p className="text-[10px] text-slate-400">Preisdeckel oder stufenweise Pauschalen</p>
                        </div>
                      </div>
                      <select
                        value={drinkPackage}
                        onChange={e => setDrinkPackage(e.target.value)}
                        className="border-b border-slate-200 focus:border-[#00288e] pb-1 outline-none text-xs font-semibold bg-transparent"
                      >
                        <option>Abrechnung nach Verbrauch</option>
                        <option>Basis Pauschale (25,00 €)</option>
                        <option>Premium Wein & Bier (35,00 €)</option>
                      </select>
                    </div>

                    {/* Additional services */}
                    <div className="border border-slate-200/80 rounded-xl p-5 bg-white space-y-4">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-[#444653]">Zusatzleistungen</h4>
                      
                      <div className="space-y-3">
                        <label className="flex justify-between items-center cursor-pointer select-none">
                          <div className="flex items-center gap-3 text-xs font-medium text-slate-800">
                            <input
                              type="checkbox"
                              checked={isTechChecked}
                              onChange={e => setIsTechChecked(e.target.checked)}
                              className="w-4 h-4 border-slate-200 text-[#00288e] focus:ring-[#00288e] rounded"
                            />
                            <span>Standard Technikpaket (Beamer, PA-Sound)</span>
                          </div>
                          <span className="font-bold font-mono text-xs text-[#00288e]">250,00 €</span>
                        </label>

                        <label className="flex justify-between items-center cursor-pointer select-none">
                          <div className="flex items-center gap-3 text-xs font-medium text-slate-800">
                            <input
                              type="checkbox"
                              checked={isDecoChecked}
                              onChange={e => setIsDecoChecked(e.target.checked)}
                              className="w-4 h-4 border-slate-200 text-[#00288e] focus:ring-[#00288e] rounded"
                            />
                            <span>Hussen & Hochzeitsdekoration</span>
                          </div>
                          <span className="font-bold font-mono text-xs text-[#00288e]">120,00 €</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation Footer */}
              <footer className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#444653] hover:bg-slate-50 transition-colors"
                >
                  Abbrechen
                </button>
                
                <div className="flex items-center gap-4">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Zurück
                    </button>
                  )}
                  
                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      disabled={currentStep === 1 && selectedRooms.length === 0}
                      className="px-6 py-2.5 rounded-lg bg-[#00288e] text-white text-xs font-bold shadow-sm hover:opacity-95 transition-opacity flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      Weiter <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="px-6 py-2.5 rounded-lg bg-[#10B981] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                    >
                      Angebot PDF generieren <FileText className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </footer>
            </form>
          </div>
        </section>

        {/* Dynamic Summary Card (Right block on XL screens) */}
        <aside className="hidden xl:block w-80 flex-shrink-0">
          <div className="bg-[#eceef0]/60 border border-slate-200/50 rounded-xl p-6 space-y-6 sticky top-24">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-2">Kostenaufstellung</h3>
            
            <div className="space-y-3.5 text-xs text-slate-800">
              {getMenuPrice() > 0 ? (
                <div className="flex justify-between">
                  <span>Menü ({guestCount}x)</span>
                  <span className="font-bold font-mono">{formatPrice(guestCount * getMenuPrice())}</span>
                </div>
              ) : null}

              {getDrinkPrice() > 0 ? (
                <div className="flex justify-between">
                  <span>G-Pauschale ({guestCount}x)</span>
                  <span className="font-bold font-mono">{formatPrice(guestCount * getDrinkPrice())}</span>
                </div>
              ) : null}

              {isTechChecked ? (
                <div className="flex justify-between">
                  <span>Technikpaket</span>
                  <span className="font-bold font-mono">{formatPrice(250)}</span>
                </div>
              ) : null}

              {isDecoChecked ? (
                <div className="flex justify-between">
                  <span>Deko & Hussen</span>
                  <span className="font-bold font-mono">{formatPrice(120)}</span>
                </div>
              ) : null}

              {getMenuPrice() === 0 && getDrinkPrice() === 0 && !isTechChecked && !isDecoChecked ? (
                <p className="text-slate-400 italic">Noch keine Komponenten gewählt...</p>
              ) : null}
            </div>

            <div className="pt-4 border-t-2 border-dashed border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between font-medium text-slate-600">
                <span>Netto</span>
                <span className="font-bold font-mono">{formatPrice(netto)}</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>MwSt (19%)</span>
                <span className="font-bold font-mono">{formatPrice(vat)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#00288e] pt-2">
                <span>Gesamt</span>
                <span className="font-mono">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="bg-white/70 p-3 rounded-lg text-[10px] leading-relaxed text-[#444653] border border-slate-100">
              Hinweis: Dies ist eine vorläufige Kalkulation basierend auf Ihren aktuellen Eingaben. Das finale PDF-Angebot ist rechtlich bindend.
            </div>
          </div>
        </aside>
      </main>

      {/* Success Feedback Overlay */}
      {showSuccessOverlay && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center transition-all duration-300">
          <div className="bg-white p-10 md:p-12 rounded-3xl text-center shadow-2xl max-w-md mx-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-green-50 text-[#10B981] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Angebot erstellt!</h2>
            <p className="text-xs text-[#444653] leading-relaxed mb-8">
              Das PDF-Angebot wurde generiert, in der Datenbank abgespeichert und erfolgreich an die E-Mail des Kunden versendet.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowSuccessOverlay(false);
                onCancel(); // navigate home
              }}
              className="bg-[#00288e] text-white hover:opacity-95 px-8 py-3 rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              Zurück zum Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

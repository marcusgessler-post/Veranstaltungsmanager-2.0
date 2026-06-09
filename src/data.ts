import { BookingEvent, Staff, Customer, Invoice, AlertNotification } from './types';

export const INITIAL_EVENTS: BookingEvent[] = [
  {
    id: 'ev-1',
    title: 'Firmenjubiläum TechCorp',
    description: 'Corporate anniversary, premium buffet, high technical standards.',
    date: '2024-05-14',
    timeStart: '18:00',
    timeEnd: '01:00',
    location: 'Kneisterei',
    room: 'Großer Saal',
    status: 'Bestätigt',
    guests: 85,
    menu: 'Gala Buffet Classic',
    drinkPackage: 'Premium Wein & Bier',
    setupTime: '14:00',
    abbauTime: '02:00',
    progress: 85,
    type: 'Firmenfeier',
    revenue: 7522.50,
    schedule: [
      { time: '14:00', title: 'Setup & Technik-Check', desc: 'Ton- und Lichtanlage überprüfen, Tischordnung stellen.', room: 'Großer Saal' },
      { time: '18:00', title: 'Eintreffen der Gäste', desc: 'Sektempfang auf der Terrasse, Hintergrundmusik ein.', room: 'Terrasse' },
      { time: '19:30', title: 'Eröffnungsrede', desc: 'Ansprache CEO und Ehrung der Jubilare.', room: 'Großer Saal' },
      { time: '20:00', title: 'Eröffnung Premium Buffet', desc: 'Catering-Service & Tischgetränke bereitstellen.', room: 'Buffetraum' },
      { time: '01:00', title: 'Veranstaltungsende', desc: 'Gäste verabschieden, Abbau beginnen.', room: 'Großer Saal' }
    ]
  },
  {
    id: 'ev-2',
    title: 'Weinverkostung Regional',
    description: 'Local wine presentation, tasting plate coordination.',
    date: '2024-05-14',
    timeStart: '19:00',
    timeEnd: '23:00',
    location: 'Haus am Fluss',
    room: 'Terrasse',
    status: 'Bestätigt',
    guests: 40,
    menu: 'Vegetarian Garden',
    drinkPackage: 'Basis Pauschale',
    setupTime: '17:00',
    abbauTime: '23:30',
    progress: 90,
    type: 'Sonstiges',
    revenue: 2450.00
  },
  {
    id: 'ev-3',
    title: 'Geburtstagsfeier Hoffmann',
    description: 'Private 50th birthday party with cocktail lounge layout.',
    date: '2024-05-14',
    timeStart: '20:00',
    timeEnd: '02:00',
    location: 'Kneisterei',
    room: 'Lounge',
    status: 'Option',
    guests: 60,
    menu: 'Gala Buffet Classic',
    drinkPackage: 'Abrechnung nach Verbrauch',
    setupTime: '18:00',
    abbauTime: '03:00',
    progress: 45,
    type: 'Geburtstag',
    revenue: 3800.00
  },
  {
    id: 'ev-4',
    title: 'Tagung: Pharma-Nord',
    description: 'Day corporate seminar with projectors and catering lunch.',
    date: '2024-05-15',
    timeStart: '08:30',
    timeEnd: '17:00',
    location: 'Haus am Fluss',
    room: 'Konferenzraum',
    status: 'Bestätigt',
    guests: 25,
    menu: 'Vegetarian Garden',
    drinkPackage: 'Basis Pauschale',
    setupTime: '07:30',
    abbauTime: '18:00',
    progress: 100,
    type: 'Tagung / Seminar',
    revenue: 1100.00
  },
  {
    id: 'ev-wedding',
    title: 'Hochzeit Müller & Schmidt',
    description: 'Grand wedding reception, outdoor ceremony in the garden if weather allows, grand dinner banquet inside.',
    date: '2024-06-15',
    timeStart: '16:00',
    timeEnd: '02:00',
    location: 'Kneisterei',
    room: 'Großer Saal',
    status: 'Bestätigt',
    guests: 120,
    menu: 'Premium BBQ Special',
    drinkPackage: 'Premium Wein & Bier',
    setupTime: '14:00',
    abbauTime: '02:00',
    progress: 65,
    type: 'Hochzeit',
    revenue: 12310.50,
    schedule: [
      { time: '16:00', title: 'Empfang', desc: 'Sekt & Fingerfood im Außenbereich. Hintergrundmusik einpegeln.', room: 'Terrasse' },
      { time: '17:30', title: 'Trauung', desc: 'Symbolische Trauzeremonie im Außenbereich mit Traubogen.', room: 'Garten' },
      { time: '18:30', title: 'Dinner / Buffet Eröffnung', desc: 'Eröffnung Live-Cooking Grillstation. Weinservice an den Tischen.', room: 'Großer Saal' },
      { time: '21:00', title: 'Eröffnung Tanzfläche', desc: 'Hochzeitstanz, DJ startet Playlist, Cocktailbar öffnet.', room: 'Großer Saal' },
      { time: '24:00', title: 'Mitternachtssnack', desc: 'Currywurst & Vegetarische Quiche. Kaffee & Hochzeitstorten-Reste.', room: 'Buffetbereich' },
      { time: '02:00', title: 'Abbau Ende', desc: 'Final Check & Übergabe an Reinigungsteam. Mülltrennung beachten.', room: 'Gesamtanlage' }
    ]
  }
];

export const INITIAL_STAFF: Staff[] = [
  {
    id: 'st-thomas',
    name: 'Thomas Meyer',
    role: 'Service Leitung',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgYqfGizimZ4Q9adyrs6kWK1NLbwlK0Uyt6MQfAlAH6qDYtxWZG5Vx4-UkHhtVLF-bWaUBKdwNOqQnTPjIRPhF3NbbJhKUOgaZ6OqpREgrh6XVaV_gy-4Wck3dikf6dDWv0TvpP4NZQinXF7vUOvFu0JBT-5MqxwXZmZhcBhHwAmw_QuQCgwuyOZ9pfLJtV7mmy3V7q6It67-5H2vcmi6Ia-BFhQaD4G9CG8NcfO-RG3ocLa_5DNX8FZeUAaaHOzCdYnZ3G9Xf3g',
    hoursMonth: 124.5,
    status: 'Im Einsatz',
    currentShift: '15:00 - 02:30',
    assignedEventId: 'ev-wedding',
    complianceWarning: 'Thomas Meyer ist bereits für "Business Lunch" im Haus am Fluss zur gleichen Zeit eingeteilt.'
  },
  {
    id: 'st-sarah',
    name: 'Sarah König',
    role: 'Bar Chef',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaGPVJqjFcrvk-pIzAGbKbwFirg1Nd-habl6zY0QvW4jPMv1qOQby8mabdu_TIgnsihf3pwQWVyi38-of4qGj5D8q6Y9joX1CmVkZxzHNUT3WmhqbuUZ3tl-nWjr1x9uMJeIhkmk1LE6yldt45MjUsZ0rPPQo9MIL9mGtqI82EgIEkFG-n3Dqbc-xvHYXidz3_2XuFjvSRyly5UPhtu9FrnBiTSgEN295IQEIgKIatKGYWP4HChUzm0nqVtany97C_1WbvqFx_rA',
    hoursMonth: 110.0,
    status: 'Im Einsatz',
    currentShift: '17:00 - 02:00',
    assignedEventId: 'ev-wedding'
  },
  {
    id: 'st-lukas',
    name: 'Lukas Weber',
    role: 'Event Tech',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOacGtyN5tgE5wQpwT8q4UjJjkRrZB4LVxW13Cz-NMCjluD1gJCH1SV3obl2Bb-zPhp8KlayuCf36PklOWcX8I72p-A6odASVGzDN1rt39K4-_BEuxoKKAV_LlSyBvgoOqUj73edjB7y2BwYvai3pZjExU6sXkn6-46TP3AY_ZvT57byFNUEbHViPI8ijKSQEkmpL2L9T8Oo7xi89XwGzEPDWNVGPeAkFpa0-LTOCrbY-fO6OliP872zuZy8hmNc1cJYiy2QWKiw',
    hoursMonth: 95.0,
    status: 'Im Einsatz',
    currentShift: '14:00 - 00:00',
    assignedEventId: 'ev-wedding'
  },
  {
    id: 'st-lukas-m',
    name: 'Lukas Müller',
    role: 'Serviceleitung',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjNmwqCeKGyoX9efV2v76IQ1EgQPVrsuHmDyZSmZ4So2Tiuh3dJx2JSqwfGz0QompG_22OJvCMv-cJZ2DKN5TGg-VllidXs2C3LWyFqL7_AaxnLxdGdPgWV2jxXViFkUs6vq2WtBzpRL15ulrmEBPaQM5Xyngnsanx9bXw-YP2DgznQ_Aw-HgJgu5wiEIhjgMQEe-2yBQkqfv4yyunrRmcZoWZ9lAezrz6s5mS1WjtD7vdstH_vzn88J0fZ6vWC0aNhon_IjIQSg',
    hoursMonth: 142.5,
    status: 'Verfügbar',
    currentShift: 'Frei'
  },
  {
    id: 'st-sarah-s',
    name: 'Sarah Schmidt',
    role: 'Chef de Cuisine',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8BEEIojH07LDQrB1DHVIeaob5Pe5uaUO8jrHH1x9W3_KjLd8r2AZogn6-Qi0EcLLKg5hTENKrgy37Yl1YR5lhoDnxVYHoAzexKWb6e5oFwJeLWDd6CReeSKkf6v9hVyc7p-4j-RpH47ob2VMyhCl9Y-BSTY111G7eG496_vKWGjnxKapSmMnbnyxBPB4i3wK9S3tsKoDAl8HdmGxHoR_rV5_JuLVtvxyOWxrp2yYkRttubSuxwGz_8LXwzC56Bkon3MJPmfTEkg',
    hoursMonth: 168.0,
    status: 'Im Einsatz',
    currentShift: '08:00 - 17:00'
  },
  {
    id: 'st-marc-weber',
    name: 'Marc Weber',
    role: 'Barkeeper',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQqA6WgS_wmMGsAbuxoMp2XeRA6Ub-oQhHgrU36MZdkovFJwXx-1nkPuXZdQRCZq0cR8vmI3QEPfL55ITKfud4pMw6IsXu3TnNE94ybitpptkI16Vzb4_gHG1Hl7MxU1RyLuUtl0DfOf395reAop1EPIF6vjY3xri3oItnIPHebQBeYpsszeA3wcat_PJ4-1rZeI8cIzOUprmwJizilPUbvZPyNC-4xBvveR7VxjPSu98HRE2NyQI-VeWOE01cM8MpQv5fO96Cdw',
    hoursMonth: 32.5,
    status: 'Krank',
    currentShift: 'Nicht verfügbar'
  },
  {
    id: 'st-elena',
    name: 'Elena Petrova',
    role: 'Aushilfe',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMEs0WFPOHPDOmJn8fwt6MQh0ELan2Uqj6sC5hSNH-1_arJBgSaOpXD5KVNGScayII_ihOREBKTxkgLNJP0wiM-fZBaRnTxMpD9F_5IZdESan9MhOLgoQFGZ4j3u440Y_hepBXJ0u2ANw6t2wK5hb4Ry21aqU5T-8X6Ub7YOmYRlqYHqu99UM1--oaKzxHjsEpm33SKQsdfac6yBmHKUSg-Hsf-o7baSPwljmKTYHakdZ9b9En6wKYmEDx6tnowlRxcg9XlDWzcQ',
    hoursMonth: 45.0,
    status: 'Verfügbar',
    currentShift: 'Frei'
  },
  {
    id: 'st-jan-h',
    name: 'Jan Hoffmann',
    role: 'Sous-Chef',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDNM2RkU937jt-5YuOCO1r6N8KOjwYeyseJ2uoYIAPLLn5AsLLbZeW4Sd5HUrrEB-5Zi6vbNB_6Ry1LcW6FzVP0EPcNawF9JLXpj4u6MzhfC5MonZ0fTBXCK1SOzgC6krtX-XMf9s7PigwvrkYCDiDUURz3sM5VFteKg2ZAr1d241mtPZzkLxytuhjOtf2JfeRQzxeVf6c466k87MzFeYGNbbcYewtve_yfn82W_w2NZV17TjajTsd-HjMtg6F89VuVHXF766Yag',
    hoursMonth: 152.0,
    status: 'Im Einsatz',
    currentShift: '09:00 - 18:00'
  },
  {
    id: 'st-sophie',
    name: 'Sophie Bauer',
    role: 'Barleitung',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9JIbYydrQt8v23-vXOcINUIOpY27q0XsnzHitsMlFB6NTsyyYQ4lifjpPSE-LgLdcKc_3H0vS-tPULhbt3IIPJiwBjmuBiRJwx8royUJxWMTSD35lQlo5Al6fkWBTexI8IanC8d250sTdFpLRD34XX-58ZPT7sBcyGvPnQViR0gtTXq7cTkLMe4xEDO6BI2ojhyZKEd9iIso3XLV7SOXeNf2aHMqbJdenhSAxhz_sal84Qag9SVEfDL9osQFSbgeiR-lzBZM0MA',
    hoursMonth: 128.5,
    status: 'Verfügbar',
    currentShift: 'Frei'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Thomas Weber',
    company: 'Innovate Solutions GmbH',
    email: 't.weber@innovate-solutions.de',
    lastEventDate: '12. Okt 2023',
    totalRevenue: 34500,
    eventsCount: 8,
    status: 'Aktiv',
    customerSince: '2022',
    city: 'Düsseldorf',
    notes: 'Bevorzugt feines Fingerfood. Benötigt immer extra Funkmikrofone.',
    notesUpdatedBy: 'Julian',
    notesUpdatedAt: 'Vor 2 Wochen'
  },
  {
    id: 'cust-2',
    name: 'Elena Schmidt',
    company: 'Digital Nexus Agency',
    email: 'elena@digitalnexus.de',
    lastEventDate: 'Gestern',
    totalRevenue: 42500,
    eventsCount: 14,
    status: 'Key Account',
    customerSince: '2021',
    city: 'Berlin',
    notes: 'Client prefers vegan-only catering for smaller workshops. Always needs high-speed Wi-Fi & flipcharts. Contact person Elena prefers morning calls before 10 AM.',
    notesUpdatedBy: 'Marc',
    notesUpdatedAt: 'Vor 3 Wochen'
  },
  {
    id: 'cust-3',
    name: 'Dr. Hans Müller',
    company: 'Städtebau AG',
    email: 'h.mueller@staedtebau-ag.de',
    lastEventDate: '05. Sep 2023',
    totalRevenue: 28900,
    eventsCount: 5,
    status: 'Aktiv',
    customerSince: '2023',
    city: 'Köln',
    notes: 'Klassisches Gedeck, Rednerpult erforderlich. Sehr pünktliche Abläufe.',
    notesUpdatedBy: 'Sarah',
    notesUpdatedAt: 'Vor 1 Monat'
  },
  {
    id: 'cust-4',
    name: 'Sarah Connor',
    company: 'Local Bistro Group',
    email: 'sarah@localbistro.de',
    lastEventDate: '28. Aug 2023',
    totalRevenue: 18200,
    eventsCount: 4,
    status: 'Aktiv',
    customerSince: '2023',
    city: 'Münster',
    notes: 'Zusatzkühlung für Getränke reservieren. Lockere Lounge-Atmosphäre.',
    notesUpdatedBy: 'Admin',
    notesUpdatedAt: 'Vor 2 Monaten'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    invoiceNo: 'RE-2023-008',
    clientName: 'Marc Schmidt',
    companyName: 'Tech Solutions GmbH',
    eventName: 'Networking Dinner',
    date: 'Oct 05, 2023',
    dueDate: 'Oct 19, 2023',
    amount: 7522.50,
    status: 'Paid',
    customerId: 'cust-2',
    vat7Amount: 297.50,
    vat19Amount: 475.00,
    netAmount: 6750.00,
    grossAmount: 7522.50,
    depositAmount: 1500.00,
    finalPaidAmount: 6022.50,
    reference: 'RE-2023-008 TechSol',
    items: [
      { description: "Menü 'Klassik' (85 Personen)", vat: '7%', amount: 4250.00, details: "3-Course Dinner including appetizers" },
      { description: "Getränkepauschale 'Standard'", vat: '19%', amount: 1700.00, details: "Wine, Beer, Soft Drinks (6h)" },
      { description: "Raummiete Großer Saal", vat: '19%', amount: 500.00, details: "Full Day Rental including setup" },
      { description: "Servicepauschale", vat: '19%', amount: 300.00, details: "Personnel & Cleanup services" }
    ],
    history: [
      { date: 'Oct 11, 2023', time: '09:12 AM', title: 'Payment Verified', desc: 'Status changed to Paid by Admin.' },
      { date: 'Oct 05, 2023', time: '02:45 PM', title: 'Email Sent', desc: 'Invoice sent to m.schmidt@techsolutions.com' },
      { date: 'Oct 05, 2023', time: '11:30 AM', title: 'Draft Finalized' }
    ]
  },
  {
    invoiceNo: 'RE-2023-009',
    clientName: 'Dr. Roland Schmidt',
    companyName: 'Schmidt Hochzeit',
    eventName: 'Wedding Catering',
    date: 'Sep 12, 2023',
    dueDate: '2026-06-06', // Overdue based on current date
    amount: 5120.00,
    status: 'Overdue',
    customerId: 'cust-3',
    vat7Amount: 200.00,
    vat19Amount: 600.00,
    netAmount: 4320.00,
    grossAmount: 5120.00,
    depositAmount: 1000.00,
    finalPaidAmount: 4120.00,
    reference: 'RE-2023-009 Schmidt',
    items: [
      { description: "Hochzeitsbuffet Premium (60 Personen)", vat: '7%', amount: 3600.00 },
      { description: "Getränke-Abrechnung", vat: '19%', amount: 1020.00 },
      { description: "Reinigungspauschale", vat: '19%', amount: 500.00 }
    ],
    history: [
      { date: 'Sep 12, 2023', time: '10:00 AM', title: 'Invoice Dispatched', desc: 'Sent to roland@schmidt-privat.de' }
    ]
  },
  {
    invoiceNo: 'RE-2023-010',
    clientName: 'Elena Schmidt',
    companyName: 'Creative Agency X',
    eventName: 'Launch Party',
    date: 'Sep 18, 2023',
    dueDate: 'Sep 25, 2023',
    amount: 1100.00,
    status: 'Pending',
    customerId: 'cust-2',
    vat7Amount: 0.00,
    vat19Amount: 175.63,
    netAmount: 924.37,
    grossAmount: 1100.00,
    depositAmount: 0.00,
    finalPaidAmount: 0.00,
    reference: 'RE-2023-010 AgencyX',
    items: [
      { description: "Fingerfood Flying Buffet", vat: '7%', amount: 700.00 },
      { description: "Miet-Equipment & Sound", vat: '19%', amount: 400.00 }
    ],
    history: [
      { date: 'Sep 18, 2023', time: '04:12 PM', title: 'Draft Created' }
    ]
  }
];

export const INITIAL_ALERTS: AlertNotification[] = [
  {
    id: 'alt-1',
    type: 'BILLING',
    title: 'Überfällige Rechnung',
    desc: 'Die Restzahlung von 4.250,00 € ist seit 5 Tagen überfällig. Mahnstufe 1 ist automatisch vorbereitet.',
    time: 'Vor 2 Std.',
    urgency: 'DRINGEND',
    actionLabel: 'Mahnung senden',
    extraValue: '4.250,00 €'
  },
  {
    id: 'alt-2',
    type: 'SYNC',
    title: 'Amadeus360 Sync',
    desc: 'Personalzeiten und Kassenabschlüsse von gestern erfolgreich importiert.',
    time: 'Heute, 06:15',
    urgency: 'INFO'
  },
  {
    id: 'alt-3',
    type: 'CONFLICT',
    title: 'Personalkonflikt: Serviceleitung',
    desc: 'Thomas Meyer ist sowohl für "Hochzeit Müller" als auch "Gala Dinner" am 14.10.2023 parallel eingeteilt.',
    time: 'Gestern, 18:30',
    urgency: 'DRINGEND',
    actionLabel: 'Konflikt lösen'
  },
  {
    id: 'alt-4',
    type: 'INQUIRY',
    title: 'Neue Buchungsanfrage: Haus am Fluss',
    desc: 'Potenzielles Weihnachtsessen (75 Pers.) angefragt von Siemens AG für Dezember.',
    time: 'Heute, 09:12',
    urgency: 'INFO',
    actionLabel: 'Angebot erstellen'
  },
  {
    id: 'alt-5',
    type: 'LOGISTICS',
    title: 'Bestandswarnung: Getränke',
    desc: 'Vorrat an "Pilsener Premium" für das kommende Wochenende in Kneisterei kritisch niedrig.',
    time: 'Heute, 08:45',
    urgency: 'LOGISTIK',
    actionLabel: 'Bestellung auslösen'
  }
];

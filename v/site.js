// Site do produto Habguest (D122, revisão 5): idiomas, mensagens de WhatsApp por botão, menu do celular e entrada ao
// rolar. O idioma usa a mesma chave do app (maree.idioma), então a escolha vale nos dois.
(function () {
  'use strict';
  var CHAVE = 'maree.idioma';
  var WHATS = '5581997645359';

  // Mensagem que já chega escrita no WhatsApp, conforme o botão tocado.
  var MSG = {
    'pt-BR': {
      comercial: 'Olá! Vim pelo site do Habguest e quero entender como ele funciona na minha operação.',
      vendas: 'Olá! Quero falar com vendas sobre o Habguest para a minha operação.',
      final: 'Olá! Quero transformar a gestão da minha operação com o Habguest. Podemos conversar?',
      flutuante: 'Olá! Estou no site do Habguest e tenho uma dúvida.',
      'd-os': 'Olá! Quero ver as ordens de serviço do Habguest funcionando no meu condomínio.',
      'd-cond': 'Olá! Quero uma demonstração do Habguest para o meu condomínio.',
      'd-port': 'Olá! Quero uma demonstração da portaria do Habguest, com calendário de check-in e leitura facial.',
      'd-temp': 'Olá! Administro flats por temporada e quero ver o Habguest com a integração da Stays e a garantia de entrega.',
      'd-guia': 'Olá! Quero ver o guia digital do hóspede funcionando nos meus apartamentos.',
      p1: 'Olá! Tenho interesse no plano Essencial para condomínio. Meu condomínio tem ___ unidades.',
      p2: 'Olá! Tenho interesse no plano Premium para condomínio. Meu condomínio tem ___ unidades.',
      p3: 'Olá! Tenho interesse no plano Temporada Essencial. São ___ flats.',
      p4: 'Olá! Tenho interesse no plano Temporada Premium. São ___ flats.'
    },
    en: {
      comercial: 'Hi! I found Habguest on the website and want to understand how it works for my operation.',
      vendas: 'Hi! I want to talk to sales about Habguest for my operation.',
      final: 'Hi! I want to transform my operation with Habguest. Can we talk?',
      flutuante: 'Hi! I am on the Habguest website and have a question.',
      'd-os': 'Hi! I would like to see Habguest work orders running in my building.',
      'd-cond': 'Hi! I would like a Habguest demo for my building.',
      'd-port': 'Hi! I would like a demo of the Habguest front desk, with check-in calendar and face recognition.',
      'd-temp': 'Hi! I manage short-stay flats and want to see Habguest with the Stays integration and the delivery guarantee.',
      'd-guia': 'Hi! I would like to see the digital guest guide working in my apartments.',
      p1: 'Hi! I am interested in the Essential plan for buildings. My building has ___ units.',
      p2: 'Hi! I am interested in the Premium plan for buildings. My building has ___ units.',
      p3: 'Hi! I am interested in the Short-stay Essential plan. ___ flats.',
      p4: 'Hi! I am interested in the Short-stay Premium plan. ___ flats.'
    },
    es: {
      comercial: '¡Hola! Vi Habguest en el sitio y quiero entender cómo funciona en mi operación.',
      vendas: '¡Hola! Quiero hablar con ventas sobre Habguest para mi operación.',
      final: '¡Hola! Quiero transformar la gestión de mi operación con Habguest. ¿Hablamos?',
      flutuante: '¡Hola! Estoy en el sitio de Habguest y tengo una duda.',
      'd-os': '¡Hola! Quiero ver las órdenes de servicio de Habguest funcionando en mi condominio.',
      'd-cond': '¡Hola! Quiero una demostración de Habguest para mi condominio.',
      'd-port': '¡Hola! Quiero una demostración de la portería de Habguest, con calendario de check-in y lectura facial.',
      'd-temp': '¡Hola! Administro flats por temporada y quiero ver Habguest con la integración de Stays y la garantía de entrega.',
      'd-guia': '¡Hola! Quiero ver la guía digital del huésped funcionando en mis apartamentos.',
      p1: '¡Hola! Me interesa el plan Esencial para condominio. Mi condominio tiene ___ unidades.',
      p2: '¡Hola! Me interesa el plan Premium para condominio. Mi condominio tiene ___ unidades.',
      p3: '¡Hola! Me interesa el plan Temporada Esencial. Son ___ flats.',
      p4: '¡Hola! Me interesa el plan Temporada Premium. Son ___ flats.'
    }
  };

  var T = {
    en: {
      pular: 'Skip to content', instalar: 'Install the app', idioma: 'Language', entrar: 'Sign in', vendas: 'Talk to sales',
      'm.os': 'Work orders', 'm.cond': 'Building', 'm.temp': 'Short-stay', 'm.guia': 'Guest Guide', 'm.planos': 'Plans',
      'h.badge': 'Buildings · Short-stay flats · Hotels and inns', 'h.titulo': 'You manage.<br><span class="grad">The system automates.</span>',
      'h.sub': 'The technology hub built for buildings, short-stay flats, hotels and inns, with the best check-in experience your guests have ever had.',
      'h.cta': 'Talk to sales on WhatsApp', 'h.m1': 'Guided onboarding', 'h.m2': 'Human support', 'h.m3': 'Free demo',
      'h.j1': 'Building manager dashboard', 'h.j2': 'Work orders', 'h.j3': 'Front desk · calendar',
      'h.a1': 'Building manager dashboard with occupancy and a chart of the coming days', 'h.a2': 'Work order board', 'h.a3': 'Front desk check-in calendar',
      'f.1': 'apps for guests to install', 'f.2': 'main languages: Portuguese, English and Spanish', 'f.3': 'place with everything the guest needs, no other channels, no one to depend on', 'f.4': 'of autonomy: the guide answers while your team rests',
      'd.j1': 'Manager · bookings', 'd.a1': 'Manager bookings with each guest\'s check-in status', 'd.a2': 'Guest guide with the main cards', 'd.a3': 'Wi-Fi in the guest guide, with password and QR Code',
      'd.leg': 'On the left, what the manager sees. On the right, what the guest gets on the phone: one link, nothing to download.',
      'os.selo': 'Module · Work orders', 'os.titulo': 'No more maintenance lost in the group chat', 'os.sub': 'Whoever asks, executes and approves sees the same board, in real time.',
      'os.1t': 'Visual board', 'os.1': 'Drag the card across columns and everyone sees the status. Deadline, owner, sector and photos in every order.',
      'os.2t': 'Manager sign-off', 'os.2': 'The order only closes after approval. Whoever did the job never approves their own work.',
      'os.3t': 'Opened by residents and guests', 'os.3': 'From the phone, with a photo, straight from the guide. No calls, no notes at the front desk.',
      'os.4t': 'Delays in sight', 'os.4': 'Approval flows, sectors and alerts for anything overdue.',
      demo: 'I want a demo', exemplo: 'or open the example now', exemploGuia: 'or open the sample guide',
      'co.selo': 'Module · Building management', 'co.titulo': 'The whole building in the manager\'s hand', 'co.sub': 'Occupancy, guests in the house and pending check-ins as soon as you open the dashboard, with charts of the coming days.',
      'co.1t': 'Dashboard with indicators', 'co.1': 'Units, residents, occupancy and reports for accountability, with spreadsheets to download.',
      'co.2t': 'Communication through the guide', 'co.2': 'Notices and rules reach residents and guests in the same place, with documents to read without downloading.',
      'co.3t': 'Resident area', 'co.3': 'Notices, packages, visitors, common area bookings and incidents on the phone.',
      'co.4t': 'Rules and control', 'co.4': 'Check-in rules with privacy consent, delinquency, fines and warnings per unit.',
      'po.selo': 'Module · Front desk and reception', 'po.titulo': 'The front desk knows who it is before they arrive', 'po.sub': 'Check-in calendar per unit, with online check-in already reviewed. Built for doormen and receptionists.',
      'po.1t': 'Today\'s arrivals and departures', 'po.1': 'Search by name, unit, plate or ID and one tap to log entry.',
      'po.2t': 'Face recognition integration', 'po.2': 'The photo approved at check-in becomes a record on the face reader or turnstile (Control iD, Intelbras and Hikvision).',
      'po.3t': 'All in one place', 'po.3': 'Guests, visitors, providers, vehicles, packages and incident log.',
      'te.selo': 'Module · Short-stay manager', 'te.titulo': 'Your flats operation with no spreadsheets and no arguments with guests', 'te.sub': 'Bookings, online check-in, cleaning and maintenance on one screen, with proof of how each apartment was delivered.',
      'te.1t': 'Stays integration', 'te.1': 'Bookings come in on their own, with name, phone, e-mail and number of guests, and the guide link ready.',
      'te.2t': 'Automatic online check-in', 'te.2': 'Documents, privacy consent and rules accepted before arrival. The front desk gets everything reviewed.',
      'te.3t': 'Cleaning and maintenance as work orders', 'te.3': 'Cleaning schedule, linen and repairs with status, for the team and for the owner to follow.',
      'g.selo': 'Delivery guarantee', 'g.titulo': 'Delivered, photographed, guaranteed', 'g.sub': 'The end of "it was already like this when I arrived" without proof.',
      'g.1t': 'Delivery photos', 'g.1': 'The manager records, in the app, photos of how each room was delivered.',
      'g.2t': 'Up to 4 hours to report', 'g.2': 'Guests see the photos in the guide and have up to 4 hours to open a damage claim as a work order, with a photo.',
      'g.3t': 'Guaranteed records', 'g.3': 'Photos and claims keep date and time and cannot be deleted.',
      'g.4t': 'Guaranteed resolution', 'g.4': 'Each claim becomes a work order with an owner and only closes after sign-off.',
      'gu.selo': 'Module · Guest Guide', 'gu.titulo': 'Every guest question answered before it is asked', 'gu.sub': 'One link or QR Code, in Portuguese, English or Spanish. No app to download, no one to depend on.',
      'gu.1t': 'Wi-Fi with QR Code', 'gu.1': 'Point the camera and connect, or copy the password with one tap.',
      'gu.2t': 'Online check-in and access', 'gu.2': 'House and building rules accepted, documents sent and codes released at the right time.',
      'gu.3t': 'The cards that matter', 'gu.3': 'Appliances, tide table, check-out, talk to the host, "something broke?", emergency and the house shop.',
      'gu.4t': 'Your brand, your channel', 'gu.4': 'The guide carries the manager\'s name and colors, and the conversation happens inside it.',
      'gu.a1': 'Guide home with check-in done',
      'ad.titulo': 'From operational chaos to autopilot', 'ad.sub': 'If the left column sounds familiar, the right one is what changes in the first week.',
      'ad.sem': 'Without Habguest', 'ad.semT': 'Operational chaos', 'ad.s1': 'Maintenance lost in the group chat', 'ad.s2': 'A lost front desk, with guests arriving unregistered', 'ad.s3': 'The same Wi-Fi and rules questions on WhatsApp, every booking', 'ad.s4': 'Damage in the apartment with no proof of who caused it',
      'ad.com': 'With Habguest', 'ad.comT': 'Operation on autopilot', 'ad.c1': 'Every request becomes a work order, with deadline, owner and sign-off', 'ad.c2': 'Online check-in integrated with the front desk', 'ad.c3': 'Autonomous guests, with everything in the guide', 'ad.c4': 'Delivery photos and damage claims within 4 hours, with guaranteed records',
      'pl.titulo': 'Choose the plan for your operation', 'pl.sub': 'Fixed price by building size or per flat. Guided onboarding and team training in every plan.',
      'pl.g1': 'Buildings · fixed price by building size', 'pl.g2': 'Short-stay managers and hosts · per flat', 'pl.porFlat': '/flat/month', 'pl.mes': '/month', 'pl.quero': 'I want this plan',
      
      'pl.1e': 'Building', 
      
      
      'pl.3e': 'Short stay', 
      
      
      'pl.opc': '<b>Optional in any plan:</b> integration with face readers and turnstiles (Control iD, Intelbras and Hikvision): setup from R$ 990 per front desk and R$ 39/month per reader.',
      'pl.cond': '<b>One-time setup of R$ 500</b>, free on the yearly plan, with team training. <b>Yearly plan:</b> 12 months, with 2 months free when paid upfront. <b>12-month contract</b>, with a fee of 30% of the remaining months if you leave early.',
      'gp.m1': 'Your brand', 'gp.m1a': 'Your name and logo in the guide', 'gp.m1b': '"About us" with your story', 'gp.m1c': 'Stay reviews and ratings', 'gp.m1d': 'Links and "Book direct"', 'gp.m2': 'Inspection and cleaning', 'gp.m2a': '"How we delivered it", with photos', 'gp.m2b': 'Every booking becomes a cleaning request', 'gp.m2c': 'Cleaners on their phones', 'gp.m2d': 'Approval before arrival', 'gp.m3': 'Shop', 'gp.m3a': 'Baskets, drinks and late checkout', 'gp.m3b': 'Ordering from the guide', 'gp.m3c': 'Order center', 'gp.m3d': 'Extra income for hosts', 'gp.titulo': 'Guest guide: what is included and what it costs', 'gp.sub': 'The guide comes with the building plan. Hosts switch on only the modules they want, monthly.', 'gp.inc': 'Included in the building plan', 'gp.f1': 'Access and arrival', 'gp.f2': 'Wi-Fi and rules', 'gp.f3': 'Online check-in', 'gp.f4': 'Appliances', 'gp.f5': 'Parking', 'gp.f6': 'Tide table', 'gp.f7': 'Local area and tours', 'gp.f8': 'Common areas', 'gp.f9': 'Check-out', 'gp.f10': 'Chat with the host', 'gp.f11': 'Something broke?', 'gp.f12': 'Emergency', 'gp.mods': 'Modules you switch on', 'gp.tres': '<b>All three: R$ 99.90 per month</b> for resident owners with up to 3 units. For managers and hosts, Your brand and Inspection and cleaning are already in the per-flat plan.', 'pn.cn': 'Building plan', 'pn.cp': 'One plan with everything for the building. No charge per block.', 'pn.c1': 'Up to 100 units', 'pn.c2': '101 to 125 units', 'pn.c3': '126 to 150 units', 'pn.c4': '151 to 175 units', 'pn.c5': '176 to 200 units', 'pn.in': 'What is included', 'pn.i1': 'Front desk, visitors and parcels', 'pn.i2': 'Work orders and general services', 'pn.i3': 'Residents, notices and bank slips', 'pn.i4': 'Bookings and common areas', 'pn.i5': 'Guest guide with local area and tours', 'pn.i6': 'Extra: Shop for R$ 49.99 per month', 'pn.i7': 'Extra: each front desk from the 2nd, R$ 90 per month', 'pn.acima': 'Over 200 units: R$ 60 more for every 25 units.', 'pn.tn': 'Short-stay plan', 'pn.tp': 'One plan per account, adding up flats across buildings. Each price applies only to the flats in that tier. Minimum R$ 150 per month.', 'pn.t1': '1 to 30 flats', 'pn.t2': '31 to 100 flats', 'pn.t3': '101 to 300 flats', 'pn.t4': 'Over 300 flats', 'pn.a1': 'Bookings via iCal and Stays', 'pn.a2': 'Guest guide and online check-in', 'pn.a3': 'Your brand in the guide', 'pn.a4': 'Inspection and cleaning, with cleaners', 'pn.a5': 'Extra: Shop for R$ 49.99 per month, per account', 'pn.a6': 'Flats in a Habguest building: 30% off', 'pn.ex': 'Monthly examples: 15 flats = R$ 180; 30 = R$ 360; 100 = R$ 990; 300 = R$ 2,190.',
      'f.titulo': 'Frequently asked questions',
      'f.1p': 'Do you integrate with Stays?', 'f.1r': 'Yes. With the integration, Stays bookings come into Habguest with name, phone, e-mail and number of guests the moment they are made, and each one gets the guide link.',
      'f.2p': 'Does it work with face readers and turnstiles?', 'f.2r': 'Yes, as an option. The photo the guest takes at online check-in, once approved, becomes a record on the building\'s face reader or turnstile, valid until check-out. Today we work with Control iD, Intelbras and Hikvision.',
      'f.3p': 'How does the 4-hour damage window work?', 'f.3r': 'The manager records photos of how the apartment was delivered. Guests see them in the guide and have up to 4 hours to report any problem as a work order, with a photo. After that, the delivery stands. Records keep date and time and cannot be deleted.',
      'f.4p': 'How does the front desk team learn it?', 'f.4r': 'The front desk screen was designed to be used without a manual. During onboarding we train the team and stay with them in the first days.',
      'f.5p': 'Do guests need to download an app?', 'f.5r': 'No. The guide opens in the phone browser, by link or QR Code, in Portuguese, English or Spanish.',
      'f.6p': 'I have 400 flats. Does the price scale?', 'f.6r': 'Yes. Short-stay plans are priced per flat, and large operations get dedicated onboarding and support. Talk to us to build the proposal.',
      'f.7p': 'Is my data safe?', 'f.7r': 'Each building and company only sees its own data, enforced in the database. Admin access requires two-step verification, everything is logged and guests accept the privacy notice at check-in. Check-in documents are deleted 6 months after check-out.',
      'fi.titulo': 'Ready to transform your management?', 'fi.sub': 'Building manager, short-stay manager, hotel or inn: talk to us and see the system working with your operation.',
      'fi.cta': 'Start a WhatsApp conversation', 'fi.demo': 'or try the sample system now',
      'r.produto': 'Product', 'r.contato': 'Contact', 'r.legal': 'Legal', 'r.termos': 'Terms of use', 'r.privacidade': 'Privacy policy', 'r.canal': 'Privacy channel', flut: 'Sales on WhatsApp',
      'at.selo': 'Proven in practice', 'at.titulo': 'Built by people who run real hospitality',
      'at.sub': 'Habguest was born inside the operation of Atlântico Facility &amp; Temporada, which manages short-stay flats at Condomínio Maré Alta, in Tamandaré (Brazil). The system was born to run that operation day to day.',
      'at.1t': 'Flats in Tamandaré and Carneiros', 'at.1': 'Booking center, deals, packages and tide table on the Atlântico website, with direct booking and no middlemen.',
      'at.2t': 'Full facility services', 'at.2': 'Hotel-standard cleaning, maintenance, linen and outsourced staff for buildings and owners.',
      'at.3t': 'Tested in our own operation', 'at.3': 'Every screen goes through Maré Alta first, with real guests, front desk and maintenance.',
      'at.cta': 'Visit the Atlântico website', 'at.link': 'or see the available flats', 'at.alt': 'Home page of the Atlântico Facility &amp; Temporada website'
    },
    es: {
      pular: 'Ir al contenido', instalar: 'Instalar la app', idioma: 'Idioma', entrar: 'Entrar', vendas: 'Hablar con ventas',
      'm.os': 'Órdenes de servicio', 'm.cond': 'Condominio', 'm.temp': 'Temporada', 'm.guia': 'Guía del Huésped', 'm.planos': 'Planes',
      'h.badge': 'Condominios · Flats por temporada · Hoteles y posadas', 'h.titulo': 'Tú gestionas.<br><span class="grad">El sistema automatiza.</span>',
      'h.sub': 'El hub de tecnología hecho para condominios, flats por temporada, hoteles y posadas, con la mejor experiencia de check-in que tu huésped haya tenido.',
      'h.cta': 'Hablar con ventas por WhatsApp', 'h.m1': 'Implementación guiada', 'h.m2': 'Soporte humano', 'h.m3': 'Demostración gratuita',
      'h.j1': 'Panel del administrador', 'h.j2': 'Órdenes de servicio', 'h.j3': 'Portería · calendario',
      'h.a1': 'Panel del administrador con ocupación y gráfico de los próximos días', 'h.a2': 'Tablero de órdenes de servicio', 'h.a3': 'Calendario de check-in de la portería',
      'f.1': 'aplicaciones para que el huésped instale', 'f.2': 'idiomas principales: portugués, inglés y español', 'f.3': 'lugar con todo lo que el huésped necesita, sin otros canales ni depender de nadie', 'f.4': 'de autonomía: la guía responde mientras tu equipo descansa',
      'd.j1': 'Administradora · reservas', 'd.a1': 'Reservas de la administradora con el estado del check-in de cada huésped', 'd.a2': 'Guía del huésped con las tarjetas principales', 'd.a3': 'Wi-Fi en la guía del huésped, con clave y código QR',
      'd.leg': 'A la izquierda, lo que ve la administradora. A la derecha, lo que el huésped recibe en el celular: un enlace, sin descargar nada.',
      'os.selo': 'Módulo · Órdenes de servicio', 'os.titulo': 'Ningún mantenimiento olvidado en el grupo de mensajes', 'os.sub': 'Quien pide, quien ejecuta y quien aprueba ven el mismo tablero, en tiempo real.',
      'os.1t': 'Tablero visual', 'os.1': 'Arrastra la tarjeta de columna y todos ven el estado al instante. Plazo, responsable, sector y fotos en cada orden.',
      'os.2t': 'Validación del administrador', 'os.2': 'La orden solo se cierra después de aprobada. Quien ejecutó nunca valida su propio trabajo.',
      'os.3t': 'Abierta por residentes y huéspedes', 'os.3': 'Desde el celular, con foto, directo desde la guía. Sin llamadas ni notas en la portería.',
      'os.4t': 'Atrasos a la vista', 'os.4': 'Flujos de aprobación, sectores y alerta de lo que pasó del plazo.',
      demo: 'Quiero una demostración', exemplo: 'o abre el ejemplo ahora', exemploGuia: 'o abre la guía de ejemplo',
      'co.selo': 'Módulo · Gestión de condominio', 'co.titulo': 'Todo el edificio en la mano del administrador', 'co.sub': 'Ocupación, huéspedes en casa y check-ins pendientes al abrir el panel, con gráficos de los próximos días.',
      'co.1t': 'Panel con indicadores', 'co.1': 'Unidades, residentes, ocupación e informes para rendir cuentas, con planillas para descargar.',
      'co.2t': 'Comunicación por la guía', 'co.2': 'Avisos y reglas llegan al residente y al huésped en el mismo lugar, con documentos para leer sin descargar.',
      'co.3t': 'Área del residente', 'co.3': 'Avisos, paquetes, visitas, reservas de áreas comunes y novedades por el celular.',
      'co.4t': 'Reglas y control', 'co.4': 'Reglas del check-in con consentimiento, morosidad, multas y advertencias por unidad.',
      'po.selo': 'Módulo · Portería y recepción', 'po.titulo': 'La portería sabe quién es antes de que llegue', 'po.sub': 'Calendario de check-in por unidad, con el check-in online ya revisado. Hecho para porteros y recepcionistas.',
      'po.1t': 'Llegadas y salidas del día', 'po.1': 'Búsqueda por nombre, unidad, placa o documento y un toque para registrar la entrada.',
      'po.2t': 'Integración con lectura facial', 'po.2': 'La foto aprobada en el check-in se vuelve registro en el lector facial o en el torniquete (Control iD, Intelbras y Hikvision).',
      'po.3t': 'Todo en un lugar', 'po.3': 'Huéspedes, visitas, proveedores, vehículos, paquetes y libro de novedades.',
      'te.selo': 'Módulo · Administradora de temporada', 'te.titulo': 'Tu operación de flats sin planillas ni discusiones con huéspedes', 'te.sub': 'Reservas, check-in online, limpieza y mantenimiento en una pantalla, con prueba de cómo se entregó cada apartamento.',
      'te.1t': 'Integración con Stays', 'te.1': 'Las reservas entran solas, con nombre, teléfono, e-mail y cantidad de huéspedes, y el enlace de la guía listo.',
      'te.2t': 'Check-in online automático', 'te.2': 'Documentos, consentimiento y reglas aceptadas antes de la llegada. La portería recibe todo revisado.',
      'te.3t': 'Limpieza y mantenimiento por orden de servicio', 'te.3': 'Escala de limpieza, ropa de cama y reparaciones con estado, para el equipo y para que el propietario acompañe.',
      'g.selo': 'Garantía de entrega', 'g.titulo': 'Entregado, fotografiado, garantizado', 'g.sub': 'El fin del "ya estaba así cuando llegué" sin prueba.',
      'g.1t': 'Fotos de la entrega', 'g.1': 'La administradora registra en la app las fotos de cómo entregó cada ambiente.',
      'g.2t': 'Hasta 4 horas para registrar', 'g.2': 'El huésped ve las fotos en la guía y tiene hasta 4 horas para abrir un siniestro como orden de servicio, con foto.',
      'g.3t': 'Registros garantizados', 'g.3': 'Fotos y siniestros quedan con fecha y hora y no se pueden borrar.',
      'g.4t': 'Resolución garantizada', 'g.4': 'Cada siniestro se vuelve orden de servicio con responsable y solo se cierra después de validado.',
      'gu.selo': 'Módulo · Guía del Huésped', 'gu.titulo': 'Todo lo que el huésped pregunta, respondido antes de la pregunta', 'gu.sub': 'Un enlace o código QR, en portugués, inglés o español. Sin app para descargar, sin depender de nadie.',
      'gu.1t': 'Wi-Fi con código QR', 'gu.1': 'Apunta la cámara y se conecta, o copia la clave con un toque.',
      'gu.2t': 'Check-in online y accesos', 'gu.2': 'Reglas de la casa y del condominio aceptadas, documentos enviados y claves liberadas a la hora justa.',
      'gu.3t': 'Las tarjetas que importan', 'gu.3': 'Aparatos, tabla de mareas, check-out, hablar con el anfitrión, "¿algo se rompió?", emergencia y tienda de la casa.',
      'gu.4t': 'Tu marca, tu canal', 'gu.4': 'La guía lleva el nombre y los colores de la administradora, y la conversación ocurre dentro de ella.',
      'gu.a1': 'Inicio de la guía con el check-in hecho',
      'ad.titulo': 'Del caos operativo al piloto automático', 'ad.sub': 'Si la columna izquierda te resulta familiar, la derecha es lo que cambia en la primera semana.',
      'ad.sem': 'Sin Habguest', 'ad.semT': 'Caos operativo', 'ad.s1': 'Mantenimiento olvidado en el grupo de mensajes', 'ad.s2': 'Portería perdida, con huéspedes llegando sin registro', 'ad.s3': 'Las mismas preguntas de Wi-Fi y reglas por WhatsApp, en cada reserva', 'ad.s4': 'Daño en el apartamento sin prueba de quién lo causó',
      'ad.com': 'Con Habguest', 'ad.comT': 'Operación en piloto automático', 'ad.c1': 'Cada pedido se vuelve orden de servicio, con plazo, responsable y validación', 'ad.c2': 'Check-in online integrado a la portería', 'ad.c3': 'Huésped autónomo, con todo en la guía', 'ad.c4': 'Fotos de la entrega y siniestro en hasta 4 horas, con registro garantizado',
      'pl.titulo': 'Elige el plan de tu operación', 'pl.sub': 'Precio cerrado por tamaño del edificio o por flat. Implementación guiada y capacitación del equipo en todos los planes.',
      'pl.g1': 'Condominios · precio cerrado por tamaño del edificio', 'pl.g2': 'Administradoras y anfitriones · por flat', 'pl.porFlat': '/flat/mes', 'pl.mes': '/mes', 'pl.quero': 'Quiero este plan',
      
      'pl.1e': 'Condominio', 
      
      
      'pl.3e': 'Temporada', 
      
      
      'pl.opc': '<b>Opcional en cualquier plan:</b> integración con lectores faciales y torniquetes (Control iD, Intelbras y Hikvision): implementación desde R$ 990 por portería y R$ 39/mes por lector.',
      'pl.cond': '<b>Implementación única de R$ 500</b>, gratis en el plan anual, con capacitación del equipo. <b>Plan anual:</b> 12 meses, con 2 meses gratis pagando al contado. <b>Contrato de 12 meses</b>, con multa del 30% de las mensualidades restantes si sale antes.',
      'gp.m1': 'Tu marca', 'gp.m1a': 'Tu nombre y logo en la guía', 'gp.m1b': '"Quiénes somos" con tu historia', 'gp.m1c': 'Evaluación de la estadía y notas', 'gp.m1d': 'Enlaces y "Reserva directa"', 'gp.m2': 'Inspección y limpieza', 'gp.m2a': '"Cómo entregamos", con fotos', 'gp.m2b': 'Cada reserva se vuelve pedido de limpieza', 'gp.m2c': 'Camareras por el celular', 'gp.m2d': 'Aprobación antes de la llegada', 'gp.m3': 'Tienda', 'gp.m3a': 'Canastas, bebidas y late checkout', 'gp.m3b': 'Pedido desde la guía', 'gp.m3c': 'Central de pedidos', 'gp.m3d': 'Ingreso extra para quien hospeda', 'gp.titulo': 'Guía del huésped: qué incluye y cuánto cuesta', 'gp.sub': 'La guía viene en el plan del condominio. Quien hospeda activa solo los módulos que quiera, por mes.', 'gp.inc': 'Incluido en el plan del condominio', 'gp.f1': 'Accesos y llegada', 'gp.f2': 'Wi-Fi y reglas', 'gp.f3': 'Check-in online', 'gp.f4': 'Aparatos', 'gp.f5': 'Estacionamiento', 'gp.f6': 'Tabla de mareas', 'gp.f7': 'Zona y paseos', 'gp.f8': 'Áreas comunes', 'gp.f9': 'Check-out', 'gp.f10': 'Hablar con el anfitrión', 'gp.f11': '¿Algo se rompió?', 'gp.f12': 'Emergencia', 'gp.mods': 'Módulos que tú activas', 'gp.tres': '<b>Los tres juntos: R$ 99,90 por mes</b> para el residente propietario, con hasta 3 unidades. Para administradoras y anfitriones, Tu marca e Inspección y limpieza ya vienen en el plan por flat.', 'pn.cn': 'Plan Condominio', 'pn.cp': 'Un solo plan con todo del condominio. Sin cobro por bloque.', 'pn.c1': 'Hasta 100 unidades', 'pn.c2': '101 a 125 unidades', 'pn.c3': '126 a 150 unidades', 'pn.c4': '151 a 175 unidades', 'pn.c5': '176 a 200 unidades', 'pn.in': 'Qué incluye', 'pn.i1': 'Portería, visitas y encomiendas', 'pn.i2': 'Órdenes de servicio y servicios generales', 'pn.i3': 'Residentes, comunicados y boletos', 'pn.i4': 'Reservas y áreas comunes', 'pn.i5': 'Guía del huésped con zona y paseos', 'pn.i6': 'Aparte: Tienda por R$ 49,99 por mes', 'pn.i7': 'Aparte: desde la 2ª portería, R$ 90 por mes cada una', 'pn.acima': 'Más de 200 unidades: R$ 60 más cada 25 unidades.', 'pn.tn': 'Plan Temporada', 'pn.tp': 'Un plan por cuenta, sumando los flats de todos los edificios. Cada precio vale solo para los flats de ese tramo. Mínimo de R$ 150 por mes.', 'pn.t1': '1 a 30 flats', 'pn.t2': '31 a 100 flats', 'pn.t3': '101 a 300 flats', 'pn.t4': 'Más de 300 flats', 'pn.a1': 'Reservas por iCal y Stays', 'pn.a2': 'Guía del huésped y check-in online', 'pn.a3': 'Tu marca en la guía', 'pn.a4': 'Inspección y limpieza, con camareras', 'pn.a5': 'Aparte: Tienda por R$ 49,99 por mes, por cuenta', 'pn.a6': 'Flats en edificio con Habguest: 30% de descuento', 'pn.ex': 'Ejemplos por mes: 15 flats = R$ 180; 30 = R$ 360; 100 = R$ 990; 300 = R$ 2.190.',
      'f.titulo': 'Preguntas frecuentes',
      'f.1p': '¿Se integran con Stays?', 'f.1r': 'Sí. Con la integración, las reservas de Stays entran en Habguest con nombre, teléfono, e-mail y cantidad de huéspedes en el momento en que se hacen, y cada una ya recibe el enlace de la guía.',
      'f.2p': '¿Funciona con lector facial y torniquete?', 'f.2r': 'Sí, como opcional. La foto que el huésped toma en el check-in online, una vez aprobada, se vuelve registro en el lector facial o el torniquete del condominio, válido hasta el check-out. Hoy trabajamos con Control iD, Intelbras y Hikvision.',
      'f.3p': '¿Cómo funciona el plazo de 4 horas para siniestros?', 'f.3r': 'La administradora registra las fotos de cómo entregó el apartamento. El huésped las ve en la guía y tiene hasta 4 horas para registrar cualquier problema como orden de servicio, con foto. Después, vale lo entregado. Los registros quedan con fecha y hora y no se pueden borrar.',
      'f.4p': '¿Cómo aprende a usarlo la portería?', 'f.4r': 'La pantalla de portería fue diseñada para usarse sin manual. En la implementación capacitamos al equipo y acompañamos los primeros días.',
      'f.5p': '¿El huésped necesita descargar una app?', 'f.5r': 'No. La guía abre en el navegador del celular, por enlace o código QR, en portugués, inglés o español.',
      'f.6p': 'Tengo 400 flats. ¿El precio acompaña?', 'f.6r': 'Sí. Los planes Temporada tienen precio por flat, y las operaciones grandes reciben implementación y soporte dedicados. Habla con nosotros para armar la propuesta.',
      'f.7p': '¿Mis datos están seguros?', 'f.7r': 'Cada condominio y cada empresa solo ve sus propios datos, con la regla aplicada en la base de datos. Los accesos administrativos piden verificación en dos pasos, todo queda registrado y el huésped acepta el aviso de privacidad en el check-in. Los documentos del check-in se borran 6 meses después de la salida.',
      'fi.titulo': '¿Listo para transformar tu gestión?', 'fi.sub': 'Administrador, administradora, hotel o posada: habla con nosotros y mira el sistema funcionando con tu operación.',
      'fi.cta': 'Iniciar conversación por WhatsApp', 'fi.demo': 'o prueba el sistema de ejemplo ahora',
      'r.produto': 'Producto', 'r.contato': 'Contacto', 'r.legal': 'Legal', 'r.termos': 'Términos de uso', 'r.privacidade': 'Política de privacidad', 'r.canal': 'Canal de privacidad', flut: 'Ventas por WhatsApp',
      'at.selo': 'Probado en la práctica', 'at.titulo': 'Hecho por quien opera hospedaje de verdad',
      'at.sub': 'Habguest nació en la operación de Atlântico Facility &amp; Temporada, que administra flats por temporada en el Condomínio Maré Alta, en Tamandaré (Brasil). El sistema nació para resolver el día a día de esa operación.',
      'at.1t': 'Flats en Tamandaré y Carneiros', 'at.1': 'Central de reservas, promociones, paquetes y tabla de mareas en el sitio de Atlântico, con reserva directa y sin intermediarios.',
      'at.2t': 'Facility completo', 'at.2': 'Limpieza con estándar hotelero, mantenimiento, ropa de cama y personal tercerizado para condominios y propietarios.',
      'at.3t': 'Probado en la propia operación', 'at.3': 'Cada pantalla pasa primero por Maré Alta, con huéspedes, portería y mantenimiento reales.',
      'at.cta': 'Conocer el sitio de Atlântico', 'at.link': 'o ver los flats disponibles', 'at.alt': 'Página de inicio del sitio de Atlântico Facility &amp; Temporada'
    }
  };

  document.documentElement.classList.remove('sem-js');

  // Textos das páginas novas e da seção do aplicativo (D407).
  var T2 = { en: {"m.sol": "Solutions", "s.cond": "For buildings and building managers", "s.temp": "For short-stay managers", "s.hot": "For hotels and inns", "r.hot": "Hotels and inns", "ho.testar": "Try the Guest Guide", "ho.qual": "Which operation do you need to automate?", "ho.ver": "See solution", "ho.c1t": "Buildings &amp; Managers", "ho.c1": "Front desk with face recognition, bookings and validated work orders.", "ho.c2t": "Short-stay Managers", "ho.c2": "Stays integration, photo inspection and white-label guide.", "ho.c3t": "Hotels &amp; Inns", "ho.c3": "Digital check-in, 24h self-service in 3 languages and a connected team.", "ho.planos": "See plans", "ho.planosCond": "See building plans", "ho.planosTemp": "See short-stay plans", "ho.abrir": "Open the demo", "ab.2": "Front desk &amp; Check-in", "ab.3": "Short-stay &amp; Inspection", "ab.os1": "Visual board with deadline, owner and photos", "ab.os2": "A work order only closes after the manager validates it", "ab.os3": "Residents and guests open them by phone, with a photo", "ab.po1": "Arrivals and departures of the day, in one tap", "ab.po2": "Online check-in verified before arrival", "ab.po3": "Optional face recognition integration", "ab.te1": "Bookings flow in from Stays", "ab.te2": "Delivery photos and damage report within 4 hours", "ab.te3": "Cleaning and maintenance as work orders", "ab.gu1": "Wi-Fi with QR Code and house rules", "ab.gu2": "Portuguese, English and Spanish", "ab.gu3": "No app for the guest to download", "pc.b": "For buildings and building managers", "pc.t": "The whole building in the palm of your hand", "pc.s": "Front desk, residents, common areas and work orders in one place, with what needs attention as soon as you open the panel.", "pt.b": "For short-stay managers", "pt.s": "You photograph the delivery and the guest has up to 4 hours to report damage. After that, what was delivered stands.", "wl.t": "The guest guide with your brand", "wl.s": "The guide carries the manager’s name and colors, and the conversation with the guest happens inside it, by link, with no app.", "wl.c": "Discover the guide", "ph.b": "For hotels and inns", "ph.t": "Digital check-in and 24h self-service for guests", "ph.s": "Guests solve things by phone, in Portuguese, English or Spanish, and your team works on the same board.", "po2.b": "Work orders", "pg.b": "Guest Guide", "pg.abrir": "Open the demo guide", "pl.tc": "Buildings", "pl.tt": "Flats &amp; Short-stay", "ap.breve": "Coming soon", "ap.selo": "Coming soon • Android and iOS", "ap.titulo": "Building and short-stay management in the palm of your hand.", "ap.sub": "The complete app to manage buildings, short-stay bookings and the Guest Guide in one place — and the guest never has to download anything.", "ap.1t": "Building management", "ap.1": "Front desk, arrivals and departures, common areas, announcements and work orders validated by the manager.", "ap.2t": "Short-stay rental management", "ap.2": "Booking control, online check-in, photo inspection at handover and cleaning and maintenance schedules.", "ap.3t": "Built-in Guest Guide", "ap.3": "Update Wi-Fi, rules and information from the app. Guests access everything by link, with nothing to install.", "ap.aviso": "Want to be notified at launch? Message us on WhatsApp →", "ap.navegador": "Meanwhile, install it from the browser", "ap.alt": "Habguest management app with occupancy and work order indicators"}, es: {"m.sol": "Soluciones", "s.cond": "Para condominios y síndicos", "s.temp": "Para administradoras de temporada", "s.hot": "Para hoteles y posadas", "r.hot": "Hoteles y posadas", "ho.testar": "Probar la Guía del Huésped", "ho.qual": "¿Qué operación necesita automatizar?", "ho.ver": "Ver solución", "ho.c1t": "Condominios y Síndicos", "ho.c1": "Portería con lectura facial, reservas y órdenes de servicio con validación.", "ho.c2t": "Administradoras de Temporada", "ho.c2": "Integración con Stays, inspección con foto y guía white-label.", "ho.c3t": "Hoteles y Posadas", "ho.c3": "Check-in digital, autonomía 24h en 3 idiomas y equipo integrado.", "ho.planos": "Ver planes", "ho.planosCond": "Ver planes para condominio", "ho.planosTemp": "Ver planes para temporada", "ho.abrir": "Abrir el ejemplo", "ab.2": "Portería y Check-in", "ab.3": "Temporada e Inspección", "ab.os1": "Tablero visual con plazo, responsable y fotos", "ab.os2": "La orden solo se cierra tras la validación del síndico", "ab.os3": "Residente y huésped la abren por el celular, con foto", "ab.po1": "Llegadas y salidas del día, con un toque", "ab.po2": "Check-in online verificado antes de la llegada", "ab.po3": "Integración opcional con lectura facial", "ab.te1": "Las reservas entran solas desde Stays", "ab.te2": "Fotos de la entrega y siniestro en hasta 4 horas", "ab.te3": "Limpieza y mantenimiento por orden de servicio", "ab.gu1": "Wi-Fi con código QR y reglas de la casa", "ab.gu2": "Portugués, inglés y español", "ab.gu3": "Sin aplicación que el huésped deba descargar", "pc.b": "Para condominios y síndicos", "pc.t": "El síndico con todo el edificio en la palma de la mano", "pc.s": "Portería, residentes, áreas comunes y órdenes de servicio en un solo lugar, con lo que requiere atención al abrir el panel.", "pt.b": "Para administradoras de temporada", "pt.s": "Usted fotografía la entrega y el huésped tiene hasta 4 horas para registrar un siniestro. Después, vale lo entregado.", "wl.t": "La guía del huésped con su marca", "wl.s": "La guía lleva el nombre y los colores de la administradora, y la conversación con el huésped ocurre dentro de ella, por enlace, sin aplicación.", "wl.c": "Conocer la guía", "ph.b": "Para hoteles y posadas", "ph.t": "Check-in digital y huésped con autonomía 24h", "ph.s": "El huésped resuelve por el celular, en portugués, inglés o español, y su equipo trabaja en el mismo tablero.", "po2.b": "Órdenes de servicio", "pg.b": "Guía del Huésped", "pg.abrir": "Abrir la guía de ejemplo", "pl.tc": "Condominios", "pl.tt": "Flats y Temporada", "ap.breve": "Muy pronto", "ap.selo": "Muy pronto • Android e iOS", "ap.titulo": "Gestión del condominio y de temporada en la palma de la mano.", "ap.sub": "La aplicación completa para administrar condominios, reservas de temporada y la Guía del Huésped en un solo lugar, sin que el huésped tenga que descargar nada.", "ap.1t": "Gestión de condominio", "ap.1": "Portería, llegadas y salidas, áreas comunes, comunicados y órdenes de servicio con validación del síndico.", "ap.2t": "Gestión de alquiler por temporada", "ap.2": "Control de reservas, check-in online, inspección con foto en la entrega y turnos de limpieza y mantenimiento.", "ap.3t": "Guía del Huésped integrada", "ap.3": "Actualice Wi-Fi, reglas e información desde la app. El huésped accede a todo por un enlace, sin instalar nada.", "ap.aviso": "¿Quiere que le avisemos en el lanzamiento? Escriba por WhatsApp →", "ap.navegador": "Mientras tanto, instálela desde el navegador", "ap.alt": "App de gestión de Habguest con indicadores de ocupación y órdenes de servicio"} }, MSG2 = {"pt-BR": {"p1": "Olá! Tenho interesse no Plano Condomínio. Meu condomínio tem ___ unidades.", "p2": "Olá! Tenho interesse no Plano Condomínio. Meu condomínio tem ___ unidades.", "p3": "Olá! Tenho interesse no Plano Temporada. São ___ flats.", "p4": "Olá! Tenho interesse no Plano Temporada. São ___ flats.", "lancamento": "Olá! Quero ser avisado quando o aplicativo do Habguest for lançado."}, "en": {"p1": "Hi! I am interested in the Building plan. My building has ___ units.", "p2": "Hi! I am interested in the Building plan. My building has ___ units.", "p3": "Hi! I am interested in the Short-stay plan. ___ flats.", "p4": "Hi! I am interested in the Short-stay plan. ___ flats.", "lancamento": "Hi! Please let me know when the Habguest app launches."}, "es": {"p1": "¡Hola! Me interesa el Plan Condominio. Mi condominio tiene ___ unidades.", "p2": "¡Hola! Me interesa el Plan Condominio. Mi condominio tiene ___ unidades.", "p3": "¡Hola! Me interesa el Plan Temporada. Son ___ flats.", "p4": "¡Hola! Me interesa el Plan Temporada. Son ___ flats.", "lancamento": "¡Hola! Quiero que me avisen cuando salga la aplicación de Habguest."}};
  // Página /instalar (D409).
  Object.assign(T2.en, { 'in.titulo': 'Get Habguest', 'in.ios': 'iPhone and iPad', 'in.sub': 'Pick your device. The icon sits on your screen like any app.', 'in.baixar': 'Download', 'in.fim': 'Open it from the icon', 'in.a1': 'Tap Download', 'in.a2': 'Confirm with Install', 'in.i1': 'Tap Share', 'in.i2': 'Add to Home Screen', 'in.w1': 'Click Download in Chrome or Edge', 'in.m1': 'Chrome: click Download', 'in.m2': 'Safari: File, Add to Dock' });
  Object.assign(T2.es, { 'in.titulo': 'Descarga Habguest', 'in.ios': 'iPhone y iPad', 'in.sub': 'Elige tu aparato. El ícono queda en la pantalla como cualquier aplicación.', 'in.baixar': 'Descargar', 'in.fim': 'Ábrelo por el ícono', 'in.a1': 'Toca Descargar', 'in.a2': 'Confirma en Instalar', 'in.i1': 'Toca Compartir', 'in.i2': 'Añadir a pantalla de inicio', 'in.w1': 'Haz clic en Descargar en Chrome o Edge', 'in.m1': 'Chrome: haz clic en Descargar', 'in.m2': 'Safari: Archivo, Añadir al Dock' });
  // Assembleia e governança (D410).
  Object.assign(T2.en, { 'as.selo': 'Meetings and governance', 'as.titulo': 'Online owners’ meetings, from notice to signed minutes', 'as.sub': 'Call the meeting, meet by video, collect one vote per unit and leave with the minutes ready to review and sign.', 'as.1t': 'Video room and attendance', 'as.1': 'Meeting link, live quorum and recording with notice to participants.', 'as.2t': 'Voting by phone', 'as.2': 'One vote per unit, with the quorum of each agenda item.', 'as.3t': 'AI transcription', 'as.3': 'What is said in the room becomes text, with the speaker’s name.', 'as.4t': 'Minutes and signature', 'as.4': 'AI draft, review, PDF and sending for signature. Attendance and votes are locked.', 'as.a1': 'Meeting with voting open in the manager panel', 'as.a2': 'Minutes with the meeting transcript beside them', 'as.l1': 'Agenda and voting in progress', 'as.l2': 'Minutes with the transcript beside them' });
  Object.assign(T2.es, { 'as.selo': 'Asambleas y gobernanza', 'as.titulo': 'Asamblea en línea, de la convocatoria al acta firmada', 'as.sub': 'Convoca, reúne por video, recoge un voto por unidad y sal con el acta lista para revisar y firmar.', 'as.1t': 'Sala de video y asistencia', 'as.1': 'Enlace de la reunión, cuórum en el momento y grabación con aviso a los participantes.', 'as.2t': 'Votación por el celular', 'as.2': 'Un voto por unidad, con el cuórum de cada punto.', 'as.3t': 'Transcripción con IA', 'as.3': 'Lo que se dice en la sala se vuelve texto, con el nombre de quien habló.', 'as.4t': 'Acta y firma', 'as.4': 'Borrador con IA, revisión, PDF y envío para firma. Asistencia y votos quedan bloqueados.', 'as.a1': 'Asamblea en votación en el panel', 'as.a2': 'Acta con la transcripción al lado', 'as.l1': 'Puntos y votación en curso', 'as.l2': 'Acta con la transcripción al lado' });
  // Menu Soluções (D411).
  Object.assign(T2.en, { 's.cond': 'Buildings and managers', 's.temp': 'Short-stay managers', 's.hot': 'Hotels and inns', 'm.os': 'Work orders', 'mn.1': 'Front desk, messages, meetings', 'mn.2': 'Bookings, chat, cleaning', 'mn.3': 'Digital check-in, 24h self-service', 'mn.4': 'Maintenance and tasks on a board' });
  Object.assign(T2.es, { 's.cond': 'Condominios y síndicos', 's.temp': 'Administradoras de temporada', 's.hot': 'Hoteles y posadas', 'm.os': 'Órdenes de servicio', 'mn.1': 'Portería, mensajes, asambleas', 'mn.2': 'Reservas, chat, limpieza', 'mn.3': 'Check-in digital, autonomía 24h', 'mn.4': 'Mantenimiento y tareas en un tablero' });
  // Mensagens, chat e tudo o que o sistema faz (D411).
  Object.assign(T2.en, {"ms.selo": "Community messaging", "ms.titulo": "Manager, management company and residents in one place", "ms.sub": "No more topics lost in chat groups. Every conversation is recorded, with an owner and read receipts.", "ms.1t": "Conversations by unit and subject", "ms.1": "Owners, board and management company, one by one or all at once.", "ms.2t": "Groups and committees", "ms.2": "Works committee, board and other groups, showing who read each message.", "ms.3t": "Nothing gets lost", "ms.3": "Attachments, search, assignee, open or resolved, and export.", "exemplo": "or open the example now", "ms.a": "Manager messages screen", "ch.selo": "Stay chat", "ch.titulo": "Guests talk to the host right from the guide", "ch.sub": "For hosts and rental managers: questions, requests and problems of the stay in one chat, linked to the booking.", "ch.1t": "Nothing to install", "ch.1": "The guest opens the guide from a link and starts chatting.", "ch.2t": "Your team replies in the panel", "ch.2": "All stay conversations on one screen for the whole team.", "ch.3t": "At the right time", "ch.3": "Open from 2 days before arrival to 7 days after departure.", "ch.ex": "open the example guide", "ch.a": "Guest chat with the host on a phone", "rc.selo": "All in one system", "rc.titulo": "What your building gets with Habguest", "rc.0t": "Notices and incidents", "rc.0": "Notices to residents and an incident log.", "rc.1t": "Visitors and parcels", "rc.1": "Reception, front desk and parcel pickup, all recorded.", "rc.2t": "Vehicles and plates", "rc.2": "Vehicle, parking and plate records.", "rc.3t": "Common area booking", "rc.3": "Residents book from their own panel.", "rc.4t": "Bills, fines and clearance", "rc.4": "Bill notices, fines and clearance certificates.", "rc.5t": "Financial statements and board", "rc.5": "Accounts the board reviews, approves and signs.", "rc.6t": "Work orders and tasks", "rc.6": "Visual board with deadlines, owners and photos.", "rc.7t": "Equipment and suppliers", "rc.7": "Scheduled maintenance, supplies and suppliers.", "rc.8t": "Owner panel", "rc.8": "Unit, bills, proxies and who manages the flat.", "rc.9t": "AI assistant", "rc.9": "Help right on the screen, including questions about the statements.", "rc.10t": "Documents and rules", "rc.10": "Rules and documents at hand for those who need them.", "rc.11t": "Three languages", "rc.11": "Portuguese, English and Spanish.", "rt.selo": "All in one system", "rt.titulo": "What your rental operation gets with Habguest", "rt.0t": "Bookings and history", "rt.0": "Full record of each booking, with notes and spreadsheet export.", "rt.1t": "Channel calendars", "rt.1": "Bookings imported through calendar links.", "rt.2t": "Guide by email", "rt.2": "The guest gets the guide as soon as the booking is saved.", "rt.3t": "Online check-in", "rt.3": "Arrival details before the guest leaves home.", "rt.4t": "Inspection and cleaning", "rt.4": "Every booking becomes a cleaning request, with photos.", "rt.5t": "Operations board", "rt.5": "Maintenance and tasks with deadline and owner.", "rt.6t": "Guest shop", "rt.6": "Sell products and services through the guide.", "rt.7t": "Reviews", "rt.7": "Hear from guests at the end of the stay.", "rt.8t": "Your brand and partners", "rt.8": "Your logo in the guide and local recommendations."});
  Object.assign(T2.es, {"ms.selo": "Comunicación del condominio", "ms.titulo": "Administrador, gestora y vecinos en un mismo lugar", "ms.sub": "Se acabaron los temas perdidos en grupos de chat. Cada conversación queda registrada, con responsable y confirmación de lectura.", "ms.1t": "Conversaciones por unidad y asunto", "ms.1": "Propietarios, consejo y gestora, uno a uno o a todos.", "ms.2t": "Grupos y comisiones", "ms.2": "Comisión de obras, consejo y otros grupos, con quién leyó cada mensaje.", "ms.3t": "Nada se pierde", "ms.3": "Adjuntos, búsqueda, responsable, abierta o resuelta y exportación.", "exemplo": "o abre el ejemplo ahora", "ms.a": "Pantalla de mensajes", "ch.selo": "Chat de la estancia", "ch.titulo": "El huésped habla con el anfitrión sin salir de la guía", "ch.sub": "Para anfitriones y gestoras: dudas, pedidos y problemas de la estancia en un solo chat, ligado a la reserva.", "ch.1t": "Sin instalar nada", "ch.1": "El huésped abre la guía por el enlace y ya conversa.", "ch.2t": "El equipo responde en el panel", "ch.2": "Las conversaciones de las estancias en una pantalla para todo el equipo.", "ch.3t": "En el momento justo", "ch.3": "Disponible desde 2 días antes de la llegada hasta 7 días después de la salida.", "ch.ex": "abre la guía de ejemplo", "ch.a": "Chat del huésped con el anfitrión en el celular", "rc.selo": "Todo en un mismo sistema", "rc.titulo": "Lo que gana tu condominio con Habguest", "rc.0t": "Avisos e incidencias", "rc.0": "Avisos a los vecinos y libro de incidencias.", "rc.1t": "Visitas y paquetes", "rc.1": "Recepción, portería y retiro de paquetes registrados.", "rc.2t": "Vehículos y matrículas", "rc.2": "Registro de vehículos, plazas y matrículas.", "rc.3t": "Reserva de áreas comunes", "rc.3": "El vecino reserva desde su panel.", "rc.4t": "Cuotas, multas y certificados", "rc.4": "Aviso de cuotas, multas y certificados de estar al día.", "rc.5t": "Balances y consejo", "rc.5": "Cuentas que el consejo revisa, aprueba y firma.", "rc.6t": "Órdenes de trabajo y tareas", "rc.6": "Tablero visual con plazos, responsables y fotos.", "rc.7t": "Equipos y proveedores", "rc.7": "Mantenimiento programado, materiales y proveedores.", "rc.8t": "Panel del propietario", "rc.8": "Unidad, cuotas, poderes y quién administra el departamento.", "rc.9t": "Asistente con IA", "rc.9": "Ayuda en la propia pantalla, incluso sobre los balances.", "rc.10t": "Documentos y reglas", "rc.10": "Reglamento y documentos a mano.", "rc.11t": "Tres idiomas", "rc.11": "Portugués, inglés y español.", "rt.selo": "Todo en un mismo sistema", "rt.titulo": "Lo que gana tu operación con Habguest", "rt.0t": "Reservas e historial", "rt.0": "Ficha completa de cada reserva, con notas y planilla.", "rt.1t": "Calendarios de los canales", "rt.1": "Importación de reservas por calendario.", "rt.2t": "Guía por correo", "rt.2": "El huésped recibe la guía al guardar la reserva.", "rt.3t": "Check-in en línea", "rt.3": "Datos de llegada antes de salir de casa.", "rt.4t": "Inspección y limpieza", "rt.4": "Cada reserva genera un pedido de limpieza, con fotos.", "rt.5t": "Tablero de operaciones", "rt.5": "Mantenimiento y tareas con plazo y responsable.", "rt.6t": "Tienda para el huésped", "rt.6": "Vende productos y servicios por la guía.", "rt.7t": "Valoraciones", "rt.7": "Escucha al huésped al final de la estancia.", "rt.8t": "Tu marca y socios", "rt.8": "Tu logo en la guía y recomendaciones de la zona."});
  ['en', 'es'].forEach(function (l) { for (var k in T2[l]) T[l][k] = T2[l][k]; });
  ['pt-BR', 'en', 'es'].forEach(function (l) { for (var k in MSG2[l]) MSG[l][k] = MSG2[l][k]; });

  // Português original, para voltar a ele depois de trocar o idioma.
  var original = {}, alts = {};
  document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (!(k in original)) original[k] = el.innerHTML; });
  document.querySelectorAll('[data-t-alt]').forEach(function (el) { var k = el.getAttribute('data-t-alt'); if (!(k in alts)) alts[k] = el.getAttribute('alt'); });

  function escolhido() {
    try { var s = localStorage.getItem(CHAVE); if (s === 'pt-BR' || s === 'en' || s === 'es') return s; } catch (e) { /* sem armazenamento */ }
    var n = (navigator.language || 'pt').toLowerCase();
    return n.indexOf('en') === 0 ? 'en' : n.indexOf('es') === 0 ? 'es' : 'pt-BR';
  }

  // Pinta o final dos títulos com as cores da marca, em qualquer idioma (D410).
  function colorirTitulos() {
    document.querySelectorAll('h1, .cabeca h2, .modulo-texto h2, .app-texto h2, .final h2').forEach(function (h) {
      if (h.children.length) return;
      var palavras = h.textContent.trim().split(/\s+/);
      if (palavras.length < 3) return;
      var fim = document.createElement('span');
      fim.className = 'grad';
      fim.textContent = palavras.splice(palavras.length >= 6 ? -3 : -2).join(' ');
      h.textContent = palavras.join(' ') + ' ';
      h.appendChild(fim);
    });
  }

  function aplicar(lang) {
    var d = T[lang] || {};
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var k = el.getAttribute('data-t');
      el.innerHTML = lang === 'pt-BR' || d[k] == null ? original[k] : d[k];
    });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) {
      var k = el.getAttribute('data-t-alt');
      el.setAttribute('alt', lang === 'pt-BR' || !d[k] ? alts[k] : d[k]);
    });
    document.querySelectorAll('a[data-whats]').forEach(function (a) {
      var m = MSG[lang][a.getAttribute('data-whats')] || MSG[lang].comercial;
      a.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(m);
    });
    colorirTitulos();
    document.getElementById('idioma').value = lang;
  }

  var sel = document.getElementById('idioma');
  sel.addEventListener('change', function () {
    try { localStorage.setItem(CHAVE, sel.value); } catch (e) { /* vale só nesta visita */ }
    aplicar(sel.value);
  });
  aplicar(escolhido());

  // Gaveta do menu no celular.
  var botao = document.getElementById('abrirMenu'), menu = document.getElementById('menu');
  function fechar() { menu.classList.remove('aberto'); botao.setAttribute('aria-expanded', 'false'); }
  botao.addEventListener('click', function (e) {
    e.stopPropagation();
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fechar(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#menu') && !e.target.closest('#abrirMenu')) fechar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });

  // Submenu "Soluções".
  var abreSol = document.getElementById('abrirSolucoes'), solucoes = abreSol.parentNode;
  function solucao(abrir) { solucoes.classList.toggle('aberto', abrir); abreSol.setAttribute('aria-expanded', abrir ? 'true' : 'false'); }
  abreSol.addEventListener('click', function () { solucao(!solucoes.classList.contains('aberto')); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.solucoes')) solucao(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') solucao(false); });

  // Abas dos módulos na página inicial (com setas do teclado).
  var abas = [].slice.call(document.querySelectorAll('[role="tab"]'));
  function escolherAba(aba) {
    abas.forEach(function (a) {
      var ativa = a === aba;
      a.setAttribute('aria-selected', ativa ? 'true' : 'false'); a.tabIndex = ativa ? 0 : -1;
      document.getElementById(a.getAttribute('aria-controls')).hidden = !ativa;
    });
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { escolherAba(a); });
    a.addEventListener('keydown', function (e) {
      var passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!passo) return;
      var outra = abas[(i + passo + abas.length) % abas.length]; escolherAba(outra); outra.focus();
    });
  });
  if (abas.length) escolherAba(abas[0]);

  // Planos: mostra só a categoria escolhida (/planos?tipo=temporada).
  var tipos = [].slice.call(document.querySelectorAll('[data-tipo]'));
  function escolherTipo(tipo) {
    tipos.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tipo') === tipo ? 'true' : 'false'); });
    document.querySelectorAll('[data-planos]').forEach(function (d) {
      d.hidden = d.getAttribute('data-planos') !== tipo;
      d.querySelectorAll('.revelar').forEach(function (el) { el.classList.add('visivel'); });
    });
  }
  tipos.forEach(function (b) {
    b.addEventListener('click', function () { escolherTipo(b.getAttribute('data-tipo')); history.replaceState(null, '', '?tipo=' + b.getAttribute('data-tipo')); });
  });
  if (tipos.length) escolherTipo(/[?&]tipo=temporada/.test(location.search) ? 'temporada' : 'condominio');

  // Linha sob o topo depois de rolar.
  var topo = document.getElementById('topo');
  var marcar = function () { topo.classList.toggle('rolou', window.scrollY > 8); };
  window.addEventListener('scroll', marcar, { passive: true });
  marcar();

  // Entrada suave ao rolar.
  var itens = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    itens.forEach(function (el) { obs.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  }

  document.getElementById('ano').textContent = String(new Date().getFullYear());
})();

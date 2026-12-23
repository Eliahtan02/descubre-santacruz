// La categoría define el color del recuadro.
// museos: ocre, aventura: verde bosque, area: verde oliva, gastronomia: terracota
const atractivos = [
    ['Museo Altillo Beni', 'museos', {
    texto: 'Casona considerada un referente de la arquitectura cruceña del siglo XIX, hoy espacio de exposiciones y actividades culturales.',
    horario: 'Lunes: 8:00 a 16:00; Martes a viernes: 8:00 a 21:00; Sábados: 16:00 a 20:00',
    direccion: 'Calle Beni 50',
    lineas:'10, 55, 67, 7',
  }],
  ['Jardín Botánico', 'area', {
    texto: 'Extensa reserva de bosque con senderos, ideal para observar plantas y animales.',
    horario: 'Martes a domingo: 9:00 a 17:00',
    direccion: 'Carretera a Cotoca, km 8,5',
    lineas:'43, 61, 93, 8, 11',
  }],
  ['Biocentro Güembé', 'aventura', {
    texto: 'Parque ecológico de 24 hectáreas con senderos, lagunas, piscinas, aves y mariposas.',
    horario: 'Miércoles a domingo y feriados, 9:30–17:30 ( 160 Bs ingreso)',
    direccion: 'km 5 camino a Porongo, Urubó',
    lineas:'Ninguna, se recomienda ir en taxi o minibus.',
  }],
  ['Mercado Nuevo', 'gastronomia', {
    texto: 'Uno de los mercados más antiguos de la ciudad, levantado en la década de 1940. Un buen lugar para conocer productos y sabores locales.',
    horario: 'continuo',
    direccion: 'Calle sucre y cochabamba',
    lineas:'78, 55, 58',
  }],
  ['Parque Urbano Central', 'area', {
    texto: ' Uno de los principales pulmones de la ciudad. En noviembre de 2026 se reinauguraron sus torres de ladrillo como parte de su recuperación.',
    horario: '8:00 a 23:00',
    direccion: 'Av argentina',
    lineas:'72, 10, 13',
  }],
  ['Casa Cultural Melchor Pinto', 'museos', {
    texto: 'Casona restaurada de principios del siglo XX dedicada al teatro, la música, la danza y las artes visuales.',
    horario: 'lunes 9:00–18:00; martes a viernes 9:00–22:00; sábado 15:00–22:00; domingo 11:00–18:00.',
    direccion: 'Calle sucre 50',
    lineas:'55, 58, 77',
  }],
  ['Carmencita Casa Cultural', 'gastronomia', {
    texto: 'Casona de tres patios con aljibe y arquitectura colonial, abierta a talleres, literatura, teatro y exposiciones.',
    horario: 'de martes a viernes de 15:00 a 20:00; los sábados de 15:00 a 22:00',
    direccion: 'Calle Chuquisaca 60, entre Sucre y Ballivián.',
    lineas:'10, 55, 67, 7',
  }],
  ['Curichi La Madre', 'aventura', {
    texto: 'Humedal urbano protegido de 49,8 hectáreas, con cuerpos de agua, fauna y flora nativa.',
    horario: 'lunes a viernes 8:30–12:00 y 14:00–18:30; sábado 8:30–12:00.',
    direccion: 'Avenida Piraí, entre 4.º y 5.º anillo',
    lineas:'10, 55, 67, 7',
  }],
  ['Manzana 1 Espacio de Arte', 'museos', {
    texto: 'Galería sin fines de lucro en pleno centro histórico, abierta desde 2005 en el antiguo edificio de la Policía. Ingreso gratuito.',
    horario: 'Lunes a Domingos, incluido feriados de 10:00 a 13:00; de 15:00 a 20:00',
    direccion: 'Calle Independencia, junto a la Plaza 24 de Septiembre',
    lineas:'10, 77, 71, 113, 55',
  }],
  ['Parque El Arenal', 'area', {
    texto: 'Casona considerada un referente de la arquitectura cruceña del siglo XIX, hoy espacio de exposiciones y actividades culturales.',
    horario: 'Por confirmar',
    direccion: 'Calle Beni 50',
    lineas:'10, 55, 58, 71, 113',
  }],
  ['La Recova, paseo artesanal', 'aventura', {
    texto: 'Galería al aire libre con más de 50 puestos de artesanías, a media cuadra de la plaza principal.',
    horario: 'Por confirmar',
    direccion: 'Calle Libertad, entre Florida y Junín',
    lineas:'57, 23, 110',
  }],
  ['Parque Amboró', 'aventura', {
    texto: 'Área natural del departamento, fuera de la ciudad, con bosques, ríos, cascadas y gran diversidad de aves. Conviene visitarlo con guía.',
    horario: 'Según la zona de ingreso',
    direccion: 'Zona norte del Parque Nacional Amboró, a unos 150 km al noroeste de Santa Cruz',
    lineas:'Ninguna. Se recomienda ir en Trufi, Taxi o auto propio.',
  }],
]
const eventos = { arte: ['Arte y exposiciones', 6], teatro: ['Teatro y artes escénicas', 4], recorridos: ['Recorridos y turismo', 2] }

const servicios = {
  hospedaje: [
    ['Hotel Los Tajibos', { 
      horario: 'Lunes a sábado: 11:00 a 23:00<br>Domingo: 11:00 a 16:00',
      direccion: 'Av. San Martín 455', 
      telefono: '+591 33421000', 
      precio: '1770 Bs', }],
    ['Ibis', { 
      horario: 'Lunes a Domingo 24h<br>Check in a las 15:00 y 12:00',
      direccion: 'Av. Cristóbal de Mendoza, 2.º anillo y Av. San Martín.', 
      telefono: '+591 69000028',
      precio: '504 Bs', }],
    ['Hotel Cortez', { 
      horario: 'Lunes a Domingo 24h<br>Check in a las 14:00 y 12:00',
      direccion: 'Av. Cristóbal de Mendoza 280.', 
      telefono: '+591 33331234', 
      precio: '1000 Bs',}],
  ],
  restaurantes: [
    ['Casa del Camba',{ 
      horario: 'Todos los días 11:00–23:00',
      direccion: 'Av. Cristóbal de Mendoza 1365', 
      telefono: '+591 76003875', 
      precio: 'entre 60-100 Bs',}],
    ['El Aljibe', {
      horario: 'Lunes a sábado: 11:00 a 23:00<br>Domingo: 11:00 a 16:00',
      direccion: 'Potosí esq. Ñuflo de Chávez',
      telefono: '+591 70288881', 
      precio: 'entre 20-50 Bs',}],
    ['Botánica Restaurant', { 
      horario: 'Lunes a viernes 17:00–0:00<br>sábado y domingo 12:00–00:00',
      direccion: 'Sobre la Av. San Martín 1010', 
      telefono: '+591 77313999', 
      precio: '100 Bs',}],
  ],
  clinicas: [
    ['Clínica Foianini',{ 
      horario: 'Emergencias 24h',
      direccion: 'Calle Chuquisaca 737', 
      telefono: '+591 33362211', 
      precio: 'Consultar en lugar',}], 
    ['Clínica Bilbao', { 
      horario: 'Emergencias 24h',
      direccion: 'Av. Monseñor Santistevan 482 ', 
      telefono: '+591 33362117', 
      precio: 'Consultar en lugar',}],
  ]
}
const transportes = [
  ['Crucero', 'Permite consultar rutas de micros, alternativas de recorrido e información de unidades en tiempo real.'],
  ['MiMicro', 'Permite introducir un punto de partida y un destino para conocer qué líneas de micros utilizar.'],
  ['inDrive', 'Transporte en el que el pasajero puede proponer una tarifa y recibir ofertas de conductores.'],
]
const detalleEventos = {
  'evento-arte-1': {
    titulo: 'La Casa y su legado: "Un Río de Pie"',
    lugar: 'Casa Municipal de Cultura Raúl Otero Reiche',
    hora: 'Todo público, sin limites.',
    fecha: 'lun, 1 de junio – jue, 31 de diciembre',
  },
  'evento-arte-2': {
    titulo: 'EL ESTILO ECLÉCTICO Y EL ART NOVEAU',
    lugar: 'Museo de la Ciudad Altillo Beni',
    hora: 'mié 09:00 – 12:00; sáb 17:00 – 19:00',
    fecha: 'mié, 2 de diciembre, sáb, 26 de diciembre',
  },
  'evento-arte-3': {
    titulo: '"Aquí comienza la travesía"',
    lugar: 'Museo de Arte Contemporáneo (MAC)',
    hora: 'Todo público, sin limites.',
    fecha: 'lun, 1 de junio – jue, 31 de diciembre',
  },
  'evento-arte-4': {
    titulo: 'Exposición: RESCATE TIPOGRAFICO',
    lugar: 'Museo de Arte Contemporáneo (MAC)',
    hora: 'Todo público, sin limites.',
    fecha: 'sáb, 5 de diciembre – jue, 31 de diciembre',
  },
  'evento-arte-5': {
    titulo: 'Magenta murillo "OTROS MUNDOS"',
    lugar: 'Manzana 1 Espacio de arte',
    hora: 'Todo público',
    fecha: 'lun, 30 de noviembre, sáb, 26 de diciembre',
  },
  'evento-arte-6': {
    titulo: 'Exposición Permanente: Susurros Libertarios 200 años siempre libres',
    lugar: 'Casa Municipal de Cultura Raúl Otero Reiche',
    hora: 'Todo público, no hay limites.',
    fecha: 'lun, 1 de junio – jue, 31 de diciembre',
  },
  'evento-recorridos-1': {
    titulo: 'Parque Amboró, zona norte',
    lugar: 'Parque Nacional Amboró',
    hora: '08:00 a 15:00',
    fecha: '26 de diciembre',
  },
  'evento-recorridos-2': {
    titulo: 'JARDÍN BOTANICO',
    lugar: 'Jardín Botánico de Santa Cruz de la Sierra',
    hora: '13:00 a 16:00',
    fecha: 'mar, 22 de diciembre',
  },
  'evento-teatro-1': {
    titulo: 'EL TRAJE NUEVO DEL EMPERADOR',
    lugar: 'Teatro Casa Municipal de Cultura Raúl Otero Reiche',
    hora: '16:00',
    fecha: 'dom, 27 de diciembre',
  },
  'evento-teatro-2': {
    titulo: 'Musical Los Aristogatos',
    lugar: 'Teatro Casa Municipal de Cultura Raúl Otero Reiche',
    hora: '19:00',
    fecha: 'mié, 30 de diciembre',
  },
  'evento-teatro-3': {
    titulo: 'El Himnovador',
    lugar: 'Teatro Casa Municipal de Cultura Raúl Otero Reichee',
    hora: '15:00',
    fecha: 'jue, 31 de diciembre',
  },
  'evento-teatro-4': {
    titulo: ' Ahora Tenés La Música en Tus Manos',
    lugar: 'Teatro Casa Municipal de Cultura Raúl Otero Reiche',
    hora: '19:30',
    fecha: 'sab, 26 de diciembre',
  },
}

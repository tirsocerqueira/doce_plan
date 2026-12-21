import type { Destination } from '../types/destination'

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=85`

export const destinations: Destination[] = [
  {
    id: 'moncao-melgaco', month: 1, name: 'Monção y Melgaço', country: 'Portugal', region: 'Alto Minho',
    description: 'Una escapada de vinos, fortaleza y paisajes entre viñedos junto al río Miño.', image: image('photo-1500530855697-b586d89ba3ee'), coordinates: [42.0778,-8.481], distanceFromVigo: '70 km', estimatedDrivingTime: '1 h 15 min', bestTime: 'Todo el año', duration: '1 fin de semana', type: 'Gastronomía y cultura', difficulty: 'Fácil',
    itinerary: [
      { name: 'Fortaleza de Monção', description: 'Recorre el casco amurallado y sus calles históricas.', location: 'Monção', time: '2 h' },
      { name: 'Palacio da Brejoeira', description: 'Descubre una bodega emblemática y sus jardines.', location: 'Pinheiros', time: '1 h 30 min' },
      { name: 'Centro histórico de Melgaço', description: 'Termina el día con calma entre plazas y calles antiguas.', location: 'Melgaço', time: '1 h' },
    ],
    pointsOfInterest: ['Fortaleza de Monção', 'Palacio da Brejoeira', 'Río Miño'], hikingRoutes: [], restaurants: ['Datos de establecimientos pendientes de verificar'], tips: ['Reserva la visita al palacio con antelación.', 'Lleva abrigo incluso en primavera.']
  },
  {
    id: 'braga-guimaraes', month: 2, name: 'Braga y Guimarães', country: 'Portugal', region: 'Minho',
    description: 'Historia viva, escaleras monumentales y el encanto medieval de una ciudad cuna.', image: image('photo-1528127269322-539801943592'), coordinates: [41.5503,-8.4201], distanceFromVigo: '125 km', estimatedDrivingTime: '1 h 45 min', bestTime: 'Primavera u otoño', duration: '1 fin de semana', type: 'Patrimonio y gastronomía', difficulty: 'Moderada',
    itinerary: [
      { name: 'Bom Jesus do Monte', description: 'Sube por sus escalinatas o utiliza el funicular.', location: 'Braga', time: '2 h' },
      { name: 'Centro histórico de Braga', description: 'Sé Catedral, plazas y calles comerciales.', location: 'Braga', time: '2 h' },
      { name: 'Guimarães', description: 'Castillo y Palacio de los Duques al atardecer.', location: 'Guimarães', time: '3 h' },
    ],
    pointsOfInterest: ['Bom Jesus', 'Catedral de Braga', 'Castillo de Guimarães'], hikingRoutes: [], restaurants: ['Datos de establecimientos pendientes de verificar'], tips: ['Combina las dos ciudades en dos días.']
  },
  {
    id: 'ruta-pedra-auga', month: 3, name: 'Ruta da Pedra e da Auga', country: 'Galicia', region: 'Pontevedra',
    description: 'Molinos de agua, bosque húmedo y monasterios en una de las rutas naturales más evocadoras.', image: image('photo-1441974231531-c6227db76b6e'), coordinates: [42.6104,-8.708], distanceFromVigo: '74 km', estimatedDrivingTime: '1 h', bestTime: 'Primavera y otoño', duration: '1 día', type: 'Senderismo y naturaleza', difficulty: 'Moderada',
    itinerary: [
      { name: 'Inicio de la ruta', description: 'Camina entre molinos restaurados y arroyos.', location: 'Armenteira', time: '3 h' },
      { name: 'Monasterio de Armenteira', description: 'Visita el entorno patrimonial antes del regreso.', location: 'Armenteira', time: '1 h' },
      { name: 'Cambados', description: 'Desayuno o comida final junto a la ría.', location: 'Cambados', time: '2 h' },
    ],
    pointsOfInterest: ['Molinos', 'Cascadas', 'Monasterio de Armenteira'], hikingRoutes: [{ name: 'Ruta da Pedra e da Auga', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'Armenteira', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['La ruta puede presentar barro después de lluvias.']
  },
  {
    id: 'fragas-eume', month: 4, name: 'Fragas do Eume', country: 'Galicia', region: 'A Coruña',
    description: 'Bosque atlántico primigenio, río Eume y monasterios ocultos entre la vegetación.', image: image('photo-1448375240586-882707db888b'), coordinates: [43.4209,-8.064], distanceFromVigo: '180 km', estimatedDrivingTime: '2 h', bestTime: 'Primavera', duration: '1 día', type: 'Senderismo', difficulty: 'Moderada',
    itinerary: [{ name: 'Monasterio de Caaveiro', description: 'Ruta fluvial hasta el monasterio.', location: 'Parque Natural', time: '3 h' }, { name: 'Puentes y senderos', description: 'Recorre el bosque junto al río.', location: 'Eume', time: '2 h' }, { name: 'Pontedeume', description: 'Cierre urbano en el casco histórico.', location: 'Pontedeume', time: '1 h' }],
    pointsOfInterest: ['Fragas do Eume', 'Caaveiro', 'Pontedeume'], hikingRoutes: [{ name: 'Ruta al Monasterio de Caaveiro', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'A la entrada del parque', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['Consultar cierres y accesos antes de salir.']
  },
  {
    id: 'soajo-lindoso', month: 5, name: 'Soajo y Lindoso', country: 'Portugal', region: 'Peneda-Gerês',
    description: 'Espigueiros, granito, aldeas tradicionales y montaña verde al norte de Portugal.', image: image('photo-1500534314209-a25ddb2bd429'), coordinates: [41.879,-8.264], distanceFromVigo: '155 km', estimatedDrivingTime: '2 h 15 min', bestTime: 'Primavera y verano', duration: '2 días', type: 'Montaña y turismo rural', difficulty: 'Moderada',
    itinerary: [{ name: 'Espigueiros de Soajo', description: 'Recorre el conjunto tradicional de granito.', location: 'Soajo', time: '1 h' }, { name: 'Castillo de Lindoso', description: 'Visita el castillo y sus vistas.', location: 'Lindoso', time: '1 h 30 min' }, { name: 'Parque Nacional', description: 'Descubre senderos y paisajes de montaña.', location: 'Peneda-Gerês', time: '3 h' }],
    pointsOfInterest: ['Espigueiros', 'Castillo de Lindoso', 'Aldea de Soajo'], hikingRoutes: [{ name: 'Senderos locales', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Variable', start: 'Soajo / Lindoso', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['Condiciones de montaña variables; revisa la previsión.']
  },
  {
    id: 'costa-vela', month: 6, name: 'Costa da Vela', country: 'Galicia', region: 'Pontevedra',
    description: 'Acantilados atlánticos, faros solitarios y vistas hacia las Islas Cíes.', image: image('photo-1507525428034-b723cf961d3e'), coordinates: [42.255,-8.857], distanceFromVigo: '55 km', estimatedDrivingTime: '55 min', bestTime: 'Verano', duration: '1 día', type: 'Costa y fotografía', difficulty: 'Fácil',
    itinerary: [{ name: 'Cabo Home', description: 'Caminata por los acantilados y miradores.', location: 'Cangas', time: '2 h' }, { name: 'Faro de Punta Robaleira', description: 'Atalaya sobre el Atlántico.', location: 'Costa da Vela', time: '1 h' }, { name: 'Playa de Melide', description: 'Tarde de playa y puesta de sol.', location: 'Donón', time: '3 h' }],
    pointsOfInterest: ['Cabo Home', 'Punta Robaleira', 'Monte do Facho'], hikingRoutes: [{ name: 'Cabo Home — Monte do Facho', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'Cabo Home', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['Ir a primera hora para aparcar con facilidad.']
  },
  {
    id: 'a-coruna', month: 7, name: 'Coruña', country: 'Galicia', region: 'A Coruña',
    description: 'Un clásico urbano junto al océano: torres, playas, acantilados y gastronomía.', image: image('photo-1513735492246-483525079686'), coordinates: [43.3623,-8.4115], distanceFromVigo: '240 km', estimatedDrivingTime: '2 h 45 min', bestTime: 'Junio a septiembre', duration: '2 días', type: 'Ciudad y costa', difficulty: 'Fácil',
    itinerary: [{ name: 'Torre de Hércules', description: 'Recorre el faro romano y el entorno escultórico.', location: 'Coruña', time: '2 h' }, { name: 'Riazor y Orzán', description: 'Playas, paseo marítimo y la ciudad.', location: 'Coruña', time: '3 h' }, { name: 'Mera y Dexo', description: 'Acantilados y vistas al océano como complemento.', location: 'Oleiros', time: '2 h' }, { name: 'Concierto de Arde Bogotá', description: 'Concierto durante la escapada. Fecha, hora y recinto pendientes de confirmar.', location: 'Coruña', time: 'Por confirmar' }],
    pointsOfInterest: ['Torre de Hércules', 'Ciudad Vieja', 'Monte de San Pedro', 'Concierto de Arde Bogotá'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Reserva alojamiento para la escapada de julio.', 'Confirmar fecha, hora y recinto del concierto de Arde Bogotá.']
  },
  {
    id: 'viana-castelo', month: 8, name: 'Viana do Castelo', country: 'Portugal', region: 'Alto Minho',
    description: 'Azulejos, playas atlánticas y una basílica con vistas sobre la desembocadura del Lima.', image: image('photo-1499793983690-e29da59ef1c2'), coordinates: [41.6932,-8.832], distanceFromVigo: '95 km', estimatedDrivingTime: '1 h 20 min', bestTime: 'Verano', duration: '2 días', type: 'Costa y ciudad', difficulty: 'Fácil',
    itinerary: [{ name: 'Santa Luzia', description: 'Subida y vistas panorámicas sobre la costa.', location: 'Viana', time: '2 h' }, { name: 'Centro histórico', description: 'Praça da República y calles históricas.', location: 'Viana', time: '2 h' }, { name: 'Cabedelo', description: 'Playas y puesta de sol junto al río Lima.', location: 'Cabedelo', time: '3 h' }],
    pointsOfInterest: ['Santa Luzia', 'Praça da República', 'Cabedelo'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['El funicular está sujeto a horarios locales.']
  },
  {
    id: 'peneda-geres', month: 9, name: 'Peneda-Gerês', country: 'Portugal', region: 'Gerês',
    description: 'Cascadas, pozas naturales y paisajes de montaña en uno de los parques más salvajes.', image: image('photo-1464822759023-fed622ff2c3b'), coordinates: [41.812,-8.131], distanceFromVigo: '165 km', estimatedDrivingTime: '2 h 30 min', bestTime: 'Primavera y otoño', duration: '2 días', type: 'Naturaleza y senderismo', difficulty: 'Moderada',
    itinerary: [{ name: 'Cascada do Arado', description: 'Primera parada en un entorno de cascadas.', location: 'Gerês', time: '2 h' }, { name: 'Pedra Bela', description: 'Mirador panorámico sobre embalses y montes.', location: 'Gerês', time: '1 h' }, { name: 'Pozas naturales', description: 'Baño o descanso en una zona natural vigilada.', location: 'Gerês', time: '3 h' }],
    pointsOfInterest: ['Cascada do Arado', 'Pedra Bela', 'Portela do Homem'], hikingRoutes: [{ name: 'Rutas locales del parque', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Variable', start: 'Consultar información oficial', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['Respeta restricciones de aparcamiento y acceso a pozas.']
  },
  {
    id: 'ribeira-sacra', month: 10, name: 'Ribeira Sacra', country: 'Galicia', region: 'Ourense y Lugo',
    description: 'Cañones de pizarra, viñedos en terrazas y monasterios sobre el Sil.', image: image('photo-1473448912268-2022ce9509d8'), coordinates: [42.416,-7.6], distanceFromVigo: '170 km', estimatedDrivingTime: '2 h', bestTime: 'Otoño', duration: '2 días', type: 'Paisaje y vino', difficulty: 'Moderada',
    itinerary: [{ name: 'Mirador de Vilouxe', description: 'Primera vista sobre el cañón del Sil.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Mirador de Cabezoás', description: 'Continúa hacia los meandros del río.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Catamarán opcional', description: 'Paseo por el cañón según disponibilidad.', location: 'Embalse', time: '2 h' }],
    pointsOfInterest: ['Cañón del Sil', 'Vilouxe', 'Cabezoás', 'Viñedos'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Reserva el catamarán con antelación en temporada.']
  },
  {
    id: 'courel', month: 11, name: 'O Courel', country: 'Galicia', region: 'Lugo',
    description: 'Bosques de colores intensos, aldeas de piedra y cumbres que parecen otra tierra.', image: image('photo-1501854140801-50d01698950b'), coordinates: [42.63,-7.13], distanceFromVigo: '220 km', estimatedDrivingTime: '2 h 45 min', bestTime: 'Otoño', duration: '2 días', type: 'Montaña y fotografía', difficulty: 'Moderada',
    itinerary: [{ name: 'Devesa da Rogueira', description: 'Sendero entre robles y castaños.', location: 'Courel', time: '4 h' }, { name: 'Seoane do Courel', description: 'Paseo por un núcleo tradicional.', location: 'Seoane', time: '1 h' }, { name: 'Aldeas y miradores', description: 'Circuito fotográfico al atardecer.', location: 'Courel', time: '2 h' }],
    pointsOfInterest: ['Devesa da Rogueira', 'Seoane do Courel', 'Aldeas tradicionales'], hikingRoutes: [{ name: 'Devesa da Rogueira', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'Seoane do Courel', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['El otoño ofrece mejores colores, pero con menor luz diurna.']
  },
  {
    id: 'ourense-ribadavia', month: 12, name: 'Ourense y Ribadavia', country: 'Galicia', region: 'Ourense',
    description: 'Termas, patrimonio romano y el Ribeiro para cerrar el año entre calma y vino.', image: image('photo-1548013146-72479768bada'), coordinates: [42.3409,-7.8641], distanceFromVigo: '105 km', estimatedDrivingTime: '1 h 15 min', bestTime: 'Todo el año', duration: '1 fin de semana', type: 'Termalismo y gastronomía', difficulty: 'Fácil',
    itinerary: [{ name: 'Termas de Outariz', description: 'Baños termales junto al río Miño.', location: 'Ourense', time: '2 h' }, { name: 'Casco histórico', description: 'Puente Romano y calles medievales.', location: 'Ourense', time: '2 h' }, { name: 'Ribadavia', description: 'Barrio judío y vinos del Ribeiro.', location: 'Ribadavia', time: '3 h' }],
    pointsOfInterest: ['Outariz', 'Puente Romano', 'Barrio judío'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Lleva ropa de baño y una toalla para las termas.']
  },
]

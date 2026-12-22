import type { Destination } from '../types/destination'

export const costaDaVelaImage = `${import.meta.env.BASE_URL}images/costa-da-vela.jpg`

export const destinations: Destination[] = [
  {
    id: 'moncao-melgaco', month: 1, name: 'A Guarda', country: 'Galicia', region: 'Pontevedra',
    description: 'Una escapada de costa y patrimonio junto a la desembocadura del río Miño.', image: `${import.meta.env.BASE_URL}images/a-guarda.webp`, coordinates: [41.9019,-8.8738], distanceFromVigo: '56 km aprox.', estimatedDrivingTime: '55 min aprox.', bestTime: 'Todo el año', duration: '1 día', type: 'Costa y patrimonio', difficulty: 'Fácil',
    itinerary: [
      { name: 'Monte de Santa Trega', description: 'Visita el castro y disfruta de las vistas sobre la costa y el Miño.', location: 'A Guarda', time: '2 h' },
      { name: 'Puerto de A Guarda y comida', description: 'Pasea por el puerto y haz una parada para comer.', location: 'A Guarda', time: '1 h 30 min' },
      { name: 'Desembocadura del Miño', description: 'Contempla el encuentro del río con el Atlántico.', location: 'A Guarda', time: '1 h' },
    ],
    pointsOfInterest: ['Monte de Santa Trega', 'Puerto de A Guarda', 'Desembocadura del Miño'], hikingRoutes: [], restaurants: ['Datos de establecimientos pendientes de verificar'], tips: ['Comprueba los horarios de acceso a Santa Trega antes de la visita.']
  },
  {
    id: 'cambados-illa-arousa', month: 2, name: 'Cambados e Illa de Arousa', country: 'Galicia', region: 'Pontevedra',
    description: 'Una escapada entre las calles históricas de Cambados y los paisajes costeros de A Illa de Arousa.', image: `${import.meta.env.BASE_URL}images/cambados.jpg`, coordinates: [42.5136,-8.813], distanceFromVigo: '53 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Todo el año', duration: '1 día', type: 'Costa y patrimonio', difficulty: 'Fácil',
    itinerary: [{ name: 'A Illa de Arousa', description: 'Recorre la isla y disfruta de sus paisajes junto a la ría.', location: 'A Illa de Arousa', time: '3 h' }, { name: 'Comida en Cambados', description: 'Haz una pausa para disfrutar de la gastronomía local.', location: 'Cambados', time: '1 h 30 min' }, { name: 'Cambados', description: 'Pasea por el casco histórico y la plaza de Fefiñáns.', location: 'Cambados', time: '2 h' }, { name: 'Cata de vinos', description: 'Descubriremos vinos para empezar nuestra bodega en nuestro piso.', location: 'Cambados', time: 'Por confirmar' }],
    pointsOfInterest: ['Plaza de Fefiñáns', 'A Illa de Arousa', 'Parque Natural de Carreirón'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Comprueba las condiciones del tiempo antes de visitar la isla.']
  },
  {
    id: 'braga-guimaraes', month: 3, name: 'Combarro', country: 'Galicia', region: 'Pontevedra',
    description: 'Hórreos junto al mar, calles empedradas y casas marineras en uno de los pueblos más pintorescos de Pontevedra.', image: `${import.meta.env.BASE_URL}images/combarro.webp`, coordinates: [42.4315,-8.7058], distanceFromVigo: '37 km aprox.', estimatedDrivingTime: '30 min aprox.', bestTime: 'Primavera y verano', duration: '1 día', type: 'Patrimonio y gastronomía', difficulty: 'Fácil',
    itinerary: [
      { name: 'Casco histórico y hórreos', description: 'Recorre las calles de piedra y los hórreos junto a la ría.', location: 'Combarro', time: '2 h' },
      { name: 'Cruceiros y paseo marítimo', description: 'Descubre los cruceiros y disfruta del paseo junto al mar.', location: 'Combarro', time: '1 h 30 min' },
      { name: 'Comida en Combarro', description: 'Haz una pausa para comer y disfrutar de la gastronomía local.', location: 'Combarro', time: '1 h 30 min' },
    ],
    pointsOfInterest: ['Hórreos de Combarro', 'Cruceiros', 'Casco histórico'], hikingRoutes: [], restaurants: ['Datos de establecimientos pendientes de verificar'], tips: ['Llega temprano, especialmente en verano, para recorrer el casco con menos gente.']
  },
  {
    id: 'ruta-pedra-auga', month: 4, name: 'Santa María de Oia', country: 'Galicia', region: 'Pontevedra',
    description: 'Una escapada entre el patrimonio del monasterio de Santa María de Oia y los paisajes abiertos del Atlántico.', image: `${import.meta.env.BASE_URL}images/santa-maria-de-oia.jpg`, coordinates: [42.001,-8.876], distanceFromVigo: '40 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Primavera y otoño', duration: '1 día', type: 'Patrimonio y costa', difficulty: 'Fácil',
    itinerary: [
      { name: 'Monasterio de Santa María de Oia', description: 'Descubre el monasterio junto al Atlántico; consulta antes las opciones y horarios de visita.', location: 'Oia', time: '1 h 30 min' },
      { name: 'Paseo por la costa de Oia', description: 'Recorre el litoral y disfruta de las vistas abiertas al océano.', location: 'Oia', time: '2 h' },
      { name: 'Comida en Oia', description: 'Haz una pausa para comer y disfrutar de la gastronomía local.', location: 'Oia', time: '1 h 30 min' },
    ],
    pointsOfInterest: ['Monasterio de Santa María de Oia', 'Costa de Oia', 'Océano Atlántico'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Comprueba las opciones de visita al monasterio antes de ir.']
  },
  {
    id: 'costa-vela', month: 5, name: 'Costa da Vela', country: 'Galicia', region: 'Pontevedra',
    description: 'Acantilados atlánticos, faros solitarios y vistas hacia las Islas Cíes.', image: costaDaVelaImage, coordinates: [42.255,-8.857], distanceFromVigo: '39 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Primavera y verano', duration: '1 día', type: 'Costa y fotografía', difficulty: 'Fácil',
    itinerary: [{ name: 'Cabo Home', description: 'Caminata por los acantilados y miradores.', location: 'Cangas', time: '2 h' }, { name: 'Faro de Punta Robaleira', description: 'Atalaya sobre el Atlántico.', location: 'Costa da Vela', time: '1 h' }, { name: 'Playa de Melide', description: 'Tarde de playa y puesta de sol.', location: 'Donón', time: '3 h' }],
    pointsOfInterest: ['Cabo Home', 'Punta Robaleira', 'Monte do Facho'], hikingRoutes: [{ name: 'Cabo Home — Monte do Facho', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'Cabo Home', verified: false }], restaurants: ['Datos pendientes de verificar'], tips: ['Ir a primera hora para aparcar con facilidad.']
  },
  {
    id: 'caminha', month: 6, name: 'Caminha', country: 'Portugal', region: 'Alto Minho',
    description: 'Una escapada entre el casco histórico de Caminha, la desembocadura del Miño y la costa atlántica.', image: `${import.meta.env.BASE_URL}images/caminha-flux.jpg`, coordinates: [41.875,-8.839], distanceFromVigo: '59 km aprox.', estimatedDrivingTime: '1 h aprox.', bestTime: 'Pendiente de verificar', duration: '1 día', type: 'Costa y patrimonio', difficulty: 'Fácil',
    itinerary: [{ name: 'Centro histórico de Caminha', description: 'Paseo por el centro y la Praça Conselheiro Silva Torres.', location: 'Caminha', time: 'Pendiente de verificar' }, { name: 'Foz do Minho', description: 'Descubre el entorno de la desembocadura del Miño.', location: 'Caminha', time: 'Pendiente de verificar' }, { name: 'Praia de Moledo', description: 'Una parada junto al Atlántico en la costa de Caminha.', location: 'Moledo', time: 'Pendiente de verificar' }],
    pointsOfInterest: ['Centro histórico', 'Foz do Minho', 'Praia de Moledo'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Verificar distancias, horarios y condiciones de acceso antes de la escapada.']
  },
  {
    id: 'a-coruna', month: 7, name: 'Coruña', country: 'Galicia', region: 'A Coruña',
    description: 'Un día en Malpica junto al Atlántico, seguido de un concierto en Coruña.', image: `${import.meta.env.BASE_URL}images/a-coruna.jpg`, coordinates: [43.3623,-8.4115], distanceFromVigo: '159 km aprox.', estimatedDrivingTime: '1 h 50 min aprox.', bestTime: 'Junio a septiembre', duration: '1 día', type: 'Ciudad y costa', difficulty: 'Fácil',
    itinerary: [{ name: 'Día en Malpica', description: 'Pasa el día descubriendo el puerto marinero y paseando junto a la costa.', location: 'Malpica de Bergantiños', time: 'Todo el día' }, { name: 'Concierto de Arde Bogotá', description: 'Después de Malpica, disfruta del concierto en Coruña. Fecha, hora y recinto pendientes de confirmar.', location: 'Coruña', time: 'Por confirmar' }],
    pointsOfInterest: ['Puerto de Malpica', 'Costa de Malpica', 'Concierto de Arde Bogotá'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Reserva alojamiento para la escapada de julio.', 'Ten en cuenta el desplazamiento entre Malpica y Coruña antes del concierto.', 'Confirmar fecha, hora y recinto del concierto de Arde Bogotá.']
  },
  {
    id: 'corrubedo', month: 8, name: 'Corrubedo', country: 'Galicia', region: 'A Coruña',
    description: 'Una escapada entre las dunas, las lagunas y la costa atlántica de Corrubedo.', image: `${import.meta.env.BASE_URL}images/corrubedo.webp`, coordinates: [42.5759,-9.0858], distanceFromVigo: '102 km aprox.', estimatedDrivingTime: '1 h 20 min aprox.', bestTime: 'Verano', duration: '1 día', type: 'Costa y naturaleza', difficulty: 'Fácil',
    itinerary: [{ name: 'Puerto y costa de Corrubedo', description: 'Pasea por el pueblo marinero y disfruta de las vistas al Atlántico.', location: 'Corrubedo', time: '2 h' }, { name: 'Comida en Corrubedo', description: 'Haz una pausa para disfrutar de la gastronomía local.', location: 'Corrubedo', time: '1 h 30 min' }, { name: 'Parque natural de Corrubedo', description: 'Descubre las dunas y lagunas siguiendo los senderos habilitados.', location: 'Corrubedo', time: '2 h' }],
    pointsOfInterest: ['Dunas de Corrubedo', 'Lagunas de Carregal y Vixán', 'Puerto de Corrubedo'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Respeta las zonas protegidas y utiliza los senderos habilitados.']
  },
  {
    id: 'peneda-geres', month: 9, name: 'San Vicente do Mar y O Grove', country: 'Galicia', region: 'Pontevedra',
    description: 'Una escapada entre playas, paseos junto al Atlántico y el ambiente marinero de O Grove.', image: `${import.meta.env.BASE_URL}images/san-vicente-do-mar.jpg`, coordinates: [42.4948,-8.8649], distanceFromVigo: '70 km aprox.', estimatedDrivingTime: '55 min aprox.', bestTime: 'Verano y otoño', duration: '1 día', type: 'Costa y gastronomía', difficulty: 'Fácil',
    itinerary: [{ name: 'San Vicente do Mar', description: 'Pasea junto al mar y disfruta del paisaje costero.', location: 'San Vicente do Mar', time: '2 h' }, { name: 'O Grove', description: 'Recorre el puerto y las calles de la villa marinera.', location: 'O Grove', time: '1 h 30 min' }, { name: 'Comida en O Grove', description: 'Haz una pausa para disfrutar de la gastronomía local.', location: 'O Grove', time: '1 h 30 min' }, { name: 'Concierto en El Náutico', description: 'Disfruta de un concierto en El Náutico. Fecha y hora pendientes de confirmar.', location: 'San Vicente do Mar', time: 'Por confirmar' }],
    pointsOfInterest: ['Paseo de San Vicente do Mar', 'Puerto de O Grove', 'Playa de A Lanzada'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Comprueba las condiciones del tiempo antes de recorrer la costa.']
  },
  {
    id: 'ribeira-sacra', month: 10, name: 'Ribeira Sacra', country: 'Galicia', region: 'Ourense y Lugo',
    description: 'Cañones de pizarra, viñedos en terrazas y monasterios sobre el Sil.', image: `${import.meta.env.BASE_URL}images/ribeira-sacra.webp`, coordinates: [42.416,-7.6], distanceFromVigo: '141 km aprox.', estimatedDrivingTime: '2 h aprox.', bestTime: 'Otoño', duration: '2 días', type: 'Paisaje y vino', difficulty: 'Moderada',
    itinerary: [{ name: 'Mirador de Vilouxe', description: 'Primera vista sobre el cañón del Sil.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Mirador de Cabezoás', description: 'Continúa hacia los meandros del río.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Catamarán opcional', description: 'Paseo por el cañón según disponibilidad.', location: 'Embalse', time: '2 h' }],
    pointsOfInterest: ['Cañón del Sil', 'Vilouxe', 'Cabezoás', 'Viñedos'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Reserva el catamarán con antelación en temporada.']
  },
  {
    id: 'aldan-cabo-udra', month: 11, name: 'Aldán', country: 'Galicia', region: 'Pontevedra',
    description: 'Una escapada entre la ría de Aldán y los paisajes costeros de Cabo Udra.', image: `${import.meta.env.BASE_URL}images/aldan-cabo-udra.avif`, coordinates: [42.2875,-8.807], distanceFromVigo: '30 km aprox.', estimatedDrivingTime: '25 min aprox.', bestTime: 'Todo el año', duration: '1 día', type: 'Costa y naturaleza', difficulty: 'Fácil',
    itinerary: [{ name: 'Ruta por Cabo Udra', description: 'Recorre la costa y disfruta de las vistas desde el cabo.', location: 'Bueu', time: '2 h' }, { name: 'Comida en Aldán', description: 'Haz una pausa para disfrutar de la gastronomía local.', location: 'Aldán', time: '1 h 30 min' }, { name: 'Puerto de Aldán', description: 'Pasea por el puerto y descubre el entorno de la ría.', location: 'Aldán', time: '2 h' }, { name: 'Bosque Encantado de Aldán', description: 'Descubre los senderos y el entorno del bosque.', location: 'Aldán', time: '1 h aprox.' }],
    pointsOfInterest: ['Puerto de Aldán', 'Ría de Aldán', 'Bosque Encantado de Aldán', 'Cabo Udra'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Comprueba el tiempo antes de recorrer la costa y respeta los senderos habilitados.']
  },
  {
    id: 'santiago-compostela', month: 12, name: 'Santiago de Compostela', country: 'Galicia', region: 'A Coruña',
    description: 'Una escapada por las calles históricas y los jardines de Santiago de Compostela.', image: `${import.meta.env.BASE_URL}images/santiago-compostela.avif`, coordinates: [42.8806,-8.5448], distanceFromVigo: '91 km aprox.', estimatedDrivingTime: '1 h 15 min aprox.', bestTime: 'Todo el año', duration: '1 día', type: 'Patrimonio y gastronomía', difficulty: 'Fácil',
    itinerary: [{ name: 'Catedral y plaza del Obradoiro', description: 'Descubre la catedral y su entorno en el corazón de Santiago.', location: 'Santiago de Compostela', time: '2 h' }, { name: 'Comida en Santiago', description: 'Haz una pausa para disfrutar de la gastronomía local.', location: 'Santiago de Compostela', time: '1 h 30 min' }, { name: 'Casco histórico y Alameda', description: 'Pasea por las calles antiguas y los jardines de la Alameda.', location: 'Santiago de Compostela', time: '2 h' }],
    pointsOfInterest: ['Catedral de Santiago', 'Plaza del Obradoiro', 'Parque de la Alameda'], hikingRoutes: [], restaurants: ['Datos pendientes de verificar'], tips: ['Comprueba los horarios de visita a la catedral antes de salir.']
  },
]

import type { Destination } from '../types/destination'

export const costaDaVelaImage = `${import.meta.env.BASE_URL}images/costa-da-vela.jpg`

export const destinationIdAliases: Record<string, string> = {
  'moncao-melgaco': 'a-guarda',
  'braga-guimaraes': 'combarro',
  'ruta-pedra-auga': 'santa-maria-de-oia',
}

export function resolveDestinationId(id: string): string {
  return destinationIdAliases[id] || id
}

export const spotifyPlaylists = [
  'https://open.spotify.com/playlist/7kpP6N6mAUz902JFMWuTMv',
  'https://open.spotify.com/playlist/1o5GbLD9qcT7KHgRqAhoGn',
  'https://open.spotify.com/playlist/1HX5aWYtiKSttsprHcTNxO',
  'https://open.spotify.com/playlist/6FKaZ0nacdY3nVFODYPH84',
  'https://open.spotify.com/playlist/6sa3IrrKxeJdGvmbKc7RpA',
  'https://open.spotify.com/playlist/0C9ALjIu3BmzUzRpAC91Kw',
  'https://open.spotify.com/playlist/1hEWYhHUm31AIvFZ7k0Jsf',
  'https://open.spotify.com/playlist/5zNKfWHVAKoEEeOZhNnjhZ',
  'https://open.spotify.com/playlist/0I9VT0Rs1DYxsvi7tllvSY',
  'https://open.spotify.com/playlist/3tKNs7HXA42lPtbqAvMvLj',
  'https://open.spotify.com/playlist/1nmu9nW6SSjOs32vZzIFQ2',
  'https://open.spotify.com/playlist/1iiRCYJFHpovvct8lYIDQu',
]

export const destinations: Destination[] = [
  {
    id: 'a-guarda', month: 1, name: 'A Guarda', country: 'Galicia', region: 'Pontevedra',
    description: 'Recorremos la costa y descubrimos el patrimonio junto a la desembocadura del río Miño.', image: `${import.meta.env.BASE_URL}images/a-guarda.webp`, coordinates: [41.9019,-8.8738], distanceFromVigo: '56 km aprox.', estimatedDrivingTime: '55 min aprox.', bestTime: 'Todo el año', duration: '1 día', difficulty: 'Fácil',
    itinerary: [
      { name: 'Monte de Santa Trega', description: 'Subimos al monte para visitar los castros y disfrutar de las vistas sobre la costa y el Miño.', location: 'A Guarda', time: '2 h' },
      { name: 'Puerto de A Guarda y comida', description: 'Paseamos por el puerto y hacemos una parada para comer.', location: 'A Guarda', time: '1 h 30 min' },
      { name: 'Desembocadura del Miño', description: 'Contemplamos el encuentro del río con el Atlántico.', location: 'A Guarda', time: '1 h' },
    ],
    pointsOfInterest: ['Monte de Santa Trega', 'Puerto de A Guarda', 'Desembocadura del Miño'], hikingRoutes: [{
      name: 'Subida al Monte de Santa Trega', distance: '6,8 km aprox.', duration: '2 h 14 min aprox.', elevation: '330 m aprox. de subida', difficulty: 'Moderada (estimada)', start: 'A Guarda', verified: true,
      sourceUrl: 'https://www.wikiloc.com/hiking-trails/subida-monte-santa-tecla-19110408',
      schematic: 'M 40.9 5 L 21.9 14.5 L 26.1 14.2 L 14.5 29.1 L 17.9 30.9 L 5.7 43.7 L 5 59 L 25.5 48.2 L 48.7 46.2 L 59 40.9 L 57.5 20.6 L 42.1 6.3',
    }],
    gastronomyOptions: [
      { name: 'Marisquería Riveiriña', url: 'https://www.google.com/maps/place/Marisquer%C3%ADa+Riveiri%C3%B1a/@41.8985365,-8.9127511,5754m/data=!3m1!1e3!4m10!1m2!2m1!1srestaurantes+a+guarda+puerto!3m6!1s0xd25eb2b3e3eac01:0x18d5151de32557fc!8m2!3d41.8985365!4d-8.8746423!15sChxyZXN0YXVyYW50ZXMgYSBndWFyZGEgcHVlcnRvWh4iHHJlc3RhdXJhbnRlcyBhIGd1YXJkYSBwdWVydG-SARJzZWFmb29kX3Jlc3RhdXJhbnSaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVUmFhSFJZUzBGM0VBReABAPoBBAgAED0!16s%2Fg%2F1v941bjb?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D' },
      { name: 'Restaurante Alborada', url: 'https://www.google.com/maps/place/Restaurante+Alborada/@41.8994559,-8.9117398,5754m/data=!3m1!1e3!4m10!1m2!2m1!1srestaurantes+a+guarda+puerto!3m6!1s0xd25ea86a9ce27c7:0x822f681ab2c24200!8m2!3d41.8983414!4d-8.8748945!15sChxyZXN0YXVyYW50ZXMgYSBndWFyZGEgcHVlcnRvWh4iHHJlc3RhdXJhbnRlcyBhIGd1YXJkYSBwdWVydG-SAQpyZXN0YXVyYW50mgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDIwNWNrOVZiRUpsYW14eFpGVktSbUpFWnpCVGEzQnlWREJhUzFkR1JSQULgAQD6AQQIABBD!16s%2Fg%2F1tgf91st?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D' },
      { name: 'Restaurante Area Grande', url: 'https://www.google.com/maps/place/Restaurante+Area+Grande/@41.8997281,-8.9118982,5754m/data=!3m1!1e3!4m10!1m2!2m1!1srestaurantes+a+guarda+puerto!3m6!1s0xd25ea8ba0b76ad3:0xc5f23b7c1f220462!8m2!3d41.9106133!4d-8.8763842!15sChxyZXN0YXVyYW50ZXMgYSBndWFyZGEgcHVlcnRvWh4iHHJlc3RhdXJhbnRlcyBhIGd1YXJkYSBwdWVydG-SARNnYWxpY2lhbl9yZXN0YXVyYW50mgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVU14YjFCcFltVjNFQUXgAQD6AQQIABA3!16s%2Fg%2F1tdljkyw?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D' },
    ]
  },
  {
    id: 'combarro', month: 2, name: 'Combarro', country: 'Galicia', region: 'Pontevedra',
    description: 'Descubrimos hórreos junto al mar, calles empedradas y casas marineras en uno de los pueblos más pintorescos de Pontevedra.', image: `${import.meta.env.BASE_URL}images/combarro.webp`, coordinates: [42.4315,-8.7058], distanceFromVigo: '37 km aprox.', estimatedDrivingTime: '30 min aprox.', bestTime: 'Primavera y verano', duration: '1 día', difficulty: 'Fácil',
    itinerary: [
      { name: 'Casco histórico y hórreos', description: 'Recorremos las calles de piedra y los hórreos junto a la ría.', location: 'Combarro', time: '2 h' },
      { name: 'Cruceiros y paseo marítimo', description: 'Descubrimos los cruceiros y paseamos junto al mar.', location: 'Combarro', time: '1 h 30 min' },
      { name: 'Comida en Combarro', description: 'Hacemos una pausa para comer y disfrutar de la gastronomía local.', location: 'Combarro', time: '1 h 30 min' },
    ],
    pointsOfInterest: ['Hórreos de Combarro', 'Cruceiros', 'Casco histórico'], hikingRoutes: []
  },
  {
    id: 'cambados-illa-arousa', month: 3, name: 'Cambados e Illa de Arousa', country: 'Galicia', region: 'Pontevedra',
    description: 'Recorremos las calles históricas de Cambados y los paisajes costeros de A Illa de Arousa.', image: `${import.meta.env.BASE_URL}images/cambados.jpg`, coordinates: [42.5136,-8.813], distanceFromVigo: '53 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Todo el año', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'A Illa de Arousa', description: 'Recorremos la isla y disfrutamos de sus paisajes junto a la ría.', location: 'A Illa de Arousa', time: '3 h' }, { name: 'Comida en Cambados', description: 'Hacemos una pausa para disfrutar de la gastronomía local.', location: 'Cambados', time: '1 h 30 min' }, { name: 'Cambados', description: 'Paseamos por el casco histórico y la plaza de Fefiñáns.', location: 'Cambados', time: '2 h' }, { name: 'Cata de vinos', description: 'Probamos vinos para empezar nuestra bodega en casa.', location: 'Cambados', time: '1 h 30 min aprox.' }],
    pointsOfInterest: ['Plaza de Fefiñáns', 'A Illa de Arousa', 'Parque Natural de Carreirón'], hikingRoutes: [{ name: 'Ruta GPS', distance: 'Pendiente', duration: 'Pendiente', elevation: 'Pendiente', difficulty: 'Pendiente', start: 'Pendiente', verified: false }]
  },
  {
    id: 'santa-maria-de-oia', month: 4, name: 'Santa María de Oia', country: 'Galicia', region: 'Pontevedra',
    description: 'Descubrimos el monasterio de Santa María de Oia y los paisajes abiertos del Atlántico.', image: `${import.meta.env.BASE_URL}images/santa-maria-de-oia.jpg`, coordinates: [42.001,-8.876], distanceFromVigo: '40 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Primavera y otoño', duration: '1 día', difficulty: 'Fácil',
    itinerary: [
      { name: 'Paseo por la costa de Oia', description: 'Recorremos el litoral y disfrutamos de las vistas abiertas al océano.', location: 'Oia', time: '2 h' },
      { name: 'Comida en Oia', description: 'Hacemos una pausa para comer y disfrutar de la gastronomía local.', location: 'Oia', time: '1 h 30 min' },
      { name: 'Monasterio de Santa María de Oia', description: 'Descubrimos el monasterio junto al Atlántico.', location: 'Oia', time: '1 h 30 min' },
    ],
    pointsOfInterest: ['Monasterio de Santa María de Oia', 'Costa de Oia', 'Océano Atlántico'], hikingRoutes: [{ name: 'Ruta GPS', distance: 'Pendiente', duration: 'Pendiente', elevation: 'Pendiente', difficulty: 'Pendiente', start: 'Pendiente', verified: false }]
  },
  {
    id: 'costa-vela', month: 5, name: 'Costa da Vela', country: 'Galicia', region: 'Pontevedra',
    description: 'Recorremos acantilados atlánticos y nos acercamos a faros solitarios con vistas a las Islas Cíes.', image: costaDaVelaImage, coordinates: [42.255,-8.857], distanceFromVigo: '39 km aprox.', estimatedDrivingTime: '45 min aprox.', bestTime: 'Primavera y verano', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'Cabo Home', description: 'Caminamos por los acantilados y descubrimos sus miradores.', location: 'Cangas', time: '2 h' }, { name: 'Faro de Punta Robaleira', description: 'Nos acercamos a esta atalaya sobre el Atlántico.', location: 'Costa da Vela', time: '1 h' }, { name: 'Playa de Melide', description: 'Pasamos la tarde en la playa y disfrutamos de la puesta de sol.', location: 'Donón', time: '3 h' }],
    pointsOfInterest: ['Cabo Home', 'Punta Robaleira', 'Monte do Facho'], hikingRoutes: [{ name: 'Cabo Home — Monte do Facho', distance: 'Pendiente de verificar', duration: 'Pendiente de verificar', elevation: 'Pendiente de verificar', difficulty: 'Moderada', start: 'Cabo Home', verified: false }]
  },
  {
    id: 'caminha', month: 6, name: 'Caminha', country: 'Portugal', region: 'Alto Minho',
    description: 'Recorremos el casco histórico de Caminha, la desembocadura del Miño y la costa atlántica.', image: `${import.meta.env.BASE_URL}images/caminha-flux.jpg`, coordinates: [41.875,-8.839], distanceFromVigo: '59 km aprox.', estimatedDrivingTime: '1 h aprox.', bestTime: 'Pendiente de verificar', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'Centro histórico de Caminha', description: 'Paseamos por el centro y la Praça Conselheiro Silva Torres.', location: 'Caminha', time: '2 h aprox.' }, { name: 'Foz do Minho', description: 'Descubrimos el entorno de la desembocadura del Miño.', location: 'Caminha', time: '1 h aprox.' }, { name: 'Praia de Moledo', description: 'Nos acercamos a la costa atlántica en Moledo.', location: 'Moledo', time: '2 h aprox.' }],
    pointsOfInterest: ['Centro histórico', 'Foz do Minho', 'Praia de Moledo'], hikingRoutes: []
  },
  {
    id: 'a-coruna', month: 7, name: 'Coruña', country: 'Galicia', region: 'A Coruña',
    description: 'Pasamos el día en Malpica junto al Atlántico y terminamos con un concierto en Coruña.', image: `${import.meta.env.BASE_URL}images/a-coruna.jpg`, coordinates: [43.3623,-8.4115], distanceFromVigo: '159 km aprox.', estimatedDrivingTime: '1 h 50 min aprox.', bestTime: 'Junio a septiembre', duration: '2 días', difficulty: 'Fácil',
    itinerary: [{ name: 'Día en Malpica', description: 'Descubrimos el puerto marinero y paseamos junto a la costa.', location: 'Malpica de Bergantiños', time: 'Todo el día' }, { name: 'Concierto de Arde Bogotá', description: 'Después de Malpica, disfrutamos del concierto en Coruña; aún tenemos que confirmar la fecha, la hora y el recinto.', location: 'Coruña', time: '2 h 30 min aprox.' }],
    pointsOfInterest: ['Puerto de Malpica', 'Costa de Malpica', 'Concierto de Arde Bogotá'], hikingRoutes: []
  },
  {
    id: 'corrubedo', month: 8, name: 'Corrubedo', country: 'Galicia', region: 'A Coruña',
    description: 'Descubrimos las dunas, las lagunas y la costa atlántica de Corrubedo.', image: `${import.meta.env.BASE_URL}images/corrubedo.webp`, coordinates: [42.5759,-9.0858], distanceFromVigo: '102 km aprox.', estimatedDrivingTime: '1 h 20 min aprox.', bestTime: 'Verano', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'Puerto y costa de Corrubedo', description: 'Paseamos por el pueblo marinero y disfrutamos de las vistas al Atlántico.', location: 'Corrubedo', time: '2 h' }, { name: 'Comida en Corrubedo', description: 'Hacemos una pausa para disfrutar de la gastronomía local.', location: 'Corrubedo', time: '1 h 30 min' }, { name: 'Parque natural de Corrubedo', description: 'Descubrimos las dunas y lagunas por los senderos habilitados.', location: 'Corrubedo', time: '2 h' }],
    pointsOfInterest: ['Dunas de Corrubedo', 'Lagunas de Carregal y Vixán', 'Puerto de Corrubedo'], hikingRoutes: []
  },
  {
    id: 'peneda-geres', month: 9, name: 'San Vicente do Mar y O Grove', country: 'Galicia', region: 'Pontevedra',
    description: 'Disfrutamos de las playas, los paseos junto al Atlántico y el ambiente marinero de O Grove.', image: `${import.meta.env.BASE_URL}images/san-vicente-do-mar.jpg`, coordinates: [42.4948,-8.8649], distanceFromVigo: '70 km aprox.', estimatedDrivingTime: '55 min aprox.', bestTime: 'Verano y otoño', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'San Vicente do Mar', description: 'Paseamos junto al mar y disfrutamos del paisaje costero.', location: 'San Vicente do Mar', time: '2 h' }, { name: 'O Grove', description: 'Recorremos el puerto y las calles de la villa marinera.', location: 'O Grove', time: '1 h 30 min' }, { name: 'Comida en O Grove', description: 'Hacemos una pausa para disfrutar de la gastronomía local.', location: 'O Grove', time: '1 h 30 min' }, { name: 'Concierto en El Náutico', description: 'Disfrutamos de un concierto en El Náutico; aún tenemos que confirmar la fecha y la hora.', location: 'San Vicente do Mar', time: '2 h aprox.' }],
    pointsOfInterest: ['Paseo de San Vicente do Mar', 'Puerto de O Grove', 'Playa de A Lanzada'], hikingRoutes: []
  },
  {
    id: 'ribeira-sacra', month: 10, name: 'Ribeira Sacra', country: 'Galicia', region: 'Ourense y Lugo',
    description: 'Recorremos cañones de pizarra, viñedos en terrazas y monasterios sobre el Sil.', image: `${import.meta.env.BASE_URL}images/ribeira-sacra.webp`, coordinates: [42.416,-7.6], distanceFromVigo: '141 km aprox.', estimatedDrivingTime: '2 h aprox.', bestTime: 'Otoño', duration: '2 días', difficulty: 'Moderada',
    itinerary: [{ name: 'Mirador de Vilouxe', description: 'Contemplamos el cañón del Sil desde el mirador.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Mirador de Cabezoás', description: 'Seguimos hasta los meandros del río.', location: 'Ribeira Sacra', time: '1 h' }, { name: 'Catamarán opcional', description: 'Recorremos el cañón en catamarán, según disponibilidad.', location: 'Embalse', time: '2 h' }],
    pointsOfInterest: ['Cañón del Sil', 'Vilouxe', 'Cabezoás', 'Viñedos'], hikingRoutes: []
  },
  {
    id: 'aldan-cabo-udra', month: 11, name: 'Aldán', country: 'Galicia', region: 'Pontevedra',
    description: 'Recorremos la ría de Aldán y los paisajes costeros de Cabo Udra.', image: `${import.meta.env.BASE_URL}images/aldan-cabo-udra.avif`, coordinates: [42.2875,-8.807], distanceFromVigo: '30 km aprox.', estimatedDrivingTime: '25 min aprox.', bestTime: 'Todo el año', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'Ruta por Cabo Udra', description: 'Recorremos la costa y disfrutamos de las vistas desde el cabo.', location: 'Bueu', time: '2 h' }, { name: 'Comida en Aldán', description: 'Hacemos una pausa para disfrutar de la gastronomía local.', location: 'Aldán', time: '1 h 30 min' }, { name: 'Puerto de Aldán', description: 'Paseamos por el puerto y descubrimos el entorno de la ría.', location: 'Aldán', time: '2 h' }, { name: 'Bosque Encantado de Aldán', description: 'Recorremos los senderos y descubrimos el entorno del bosque.', location: 'Aldán', time: '1 h aprox.' }],
    pointsOfInterest: ['Puerto de Aldán', 'Ría de Aldán', 'Bosque Encantado de Aldán', 'Cabo Udra'], hikingRoutes: [{ name: 'Ruta GPS', distance: 'Pendiente', duration: 'Pendiente', elevation: 'Pendiente', difficulty: 'Pendiente', start: 'Pendiente', verified: false }]
  },
  {
    id: 'santiago-compostela', month: 12, name: 'Santiago de Compostela', country: 'Galicia', region: 'A Coruña',
    description: 'Recorremos las calles históricas y los jardines de Santiago de Compostela.', image: `${import.meta.env.BASE_URL}images/santiago-compostela.avif`, coordinates: [42.8806,-8.5448], distanceFromVigo: '91 km aprox.', estimatedDrivingTime: '1 h 15 min aprox.', bestTime: 'Todo el año', duration: '1 día', difficulty: 'Fácil',
    itinerary: [{ name: 'Catedral y plaza del Obradoiro', description: 'Visitamos la catedral y recorremos su entorno en el corazón de Santiago.', location: 'Santiago de Compostela', time: '2 h' }, { name: 'Comida en Santiago', description: 'Hacemos una pausa para disfrutar de la gastronomía local.', location: 'Santiago de Compostela', time: '1 h 30 min' }, { name: 'Casco histórico y Alameda', description: 'Paseamos por las calles antiguas y los jardines de la Alameda.', location: 'Santiago de Compostela', time: '2 h' }],
    pointsOfInterest: ['Catedral de Santiago', 'Plaza del Obradoiro', 'Parque de la Alameda'], hikingRoutes: []
  },
]

import type { Locale } from "@/lib/store/lang"

export interface HotelRate {
  hotel: string
  price: number
}

export interface ItineraryDay {
  day: string
  title: string
  activities: string[]
  note?: string
}

export interface PackageTranslation {
  name: string
  duration: string
  badge: string
  description: string
  longDescription: string
  itinerary: ItineraryDay[]
  includes: string[]
  excludes: string[]
}

export interface Package {
  slug: string
  price: number
  hotelRates: HotelRate[]
  image: string
  images: string[]
  translations: Record<Locale, PackageTranslation>
}

export interface HotelInfo {
  name: string
  checkIn: string
  checkOut: string
  translations: Record<Locale, { description: string; features: string[] }>
}

export interface PackageTerm {
  key: string
  translations: Record<Locale, { title: string; content: string }>
}

export const packageHotels: HotelInfo[] = [
  {
    name: "Hotel Sumaq Plaza",
    checkIn: "11:00 a. m.",
    checkOut: "10:30 a. m.",
    translations: {
      es: {
        description:
          "Ubicado a media cuadra de la plaza central, con ambiente ecoamigable y decoración típica.",
        features: [
          "Habitaciones cómodas",
          "Desayuno incluido (según noches del paquete)",
          "Servicio a la habitación",
          "Wi-Fi y TV",
          "Agua caliente y baño privado",
        ],
      },
      en: {
        description:
          "Located half a block from the main square, featuring an eco-friendly atmosphere and traditional decor.",
        features: [
          "Comfortable rooms",
          "Breakfast included (according to package nights)",
          "Room service",
          "Wi-Fi & TV",
          "Hot water & private bathroom",
        ],
      },
      pt: {
        description:
          "Localizado a meia quadra da praça central, com ambiente ecológico e decoração típica.",
        features: [
          "Quartos confortáveis",
          "Café da manhã incluso (conforme noites do pacote)",
          "Serviço de quarto",
          "Wi-Fi e TV",
          "Água quente e banheiro privativo",
        ],
      },
    },
  },
  {
    name: "Hotel Internazionale",
    checkIn: "11:00 a. m.",
    checkOut: "10:30 a. m.",
    translations: {
      es: {
        description:
          "Confort superior con equipamiento completo para una estadía placentera en Ayacucho.",
        features: [
          "Habitaciones cómodas",
          "Desayuno americano (según noches del paquete)",
          "Wi-Fi y TV Smart",
          "Agua caliente y baño privado",
          "Cochera, frigobar y calefactor",
        ],
      },
      en: {
        description:
          "Superior comfort with full amenities for a pleasant stay in Ayacucho.",
        features: [
          "Comfortable rooms",
          "American breakfast (according to package nights)",
          "Wi-Fi & Smart TV",
          "Hot water & private bathroom",
          "Garage, minibar & heater",
        ],
      },
      pt: {
        description:
          "Conforto superior com infraestrutura completa para uma estadia agradável em Ayacucho.",
        features: [
          "Quartos confortáveis",
          "Café da manhã americano (conforme noites do pacote)",
          "Wi-Fi e Smart TV",
          "Água quente e banheiro privativo",
          "Garagem, frigobar e aquecedor",
        ],
      },
    },
  },
]

export const packageTerms: PackageTerm[] = [
  {
    key: "reservas",
    translations: {
      es: {
        title: "Reservas y Pagos",
        content:
          "Compra mínima para 2 personas (aplica en habitación matrimonial o doble con dos camas individuales). Se reserva con el 50% vía transferencia, depósito o Yape (enviando comprobante y datos completos de los viajeros al WhatsApp 983 076 161). El 50% restante se paga el día del recojo en el aeropuerto o terrapuerto.",
      },
      en: {
        title: "Bookings & Payments",
        content:
          "Minimum purchase of 2 people (matrimonial or twin room). Reserve with a 50% deposit via bank transfer, deposit, or Yape (sending receipt and full traveler details to WhatsApp +51 983 076 161). The remaining 50% is paid upon pickup at the airport or bus terminal.",
      },
      pt: {
        title: "Reservas e Pagamentos",
        content:
          "Compra mínima para 2 pessoas (quarto de casal ou duplo). Reserve com 50% via transferência, depósito ou Yape (enviando comprovante e dados completos dos viajantes para o WhatsApp +51 983 076 161). Os 50% restantes são pagos no embarque no aeroporto ou rodoviária.",
      },
    },
  },
  {
    key: "vigencia",
    translations: {
      es: {
        title: "Vigencia",
        content:
          "Tarifas válidas durante todo el 2026, excepto en Año Nuevo, Semana Santa, Fiestas Patrias, feriados largos y festividades locales.",
      },
      en: {
        title: "Validity",
        content:
          "Rates valid throughout 2026, except New Year, Holy Week, Independence Holidays (Fiestas Patrias), long weekends, and local festivities.",
      },
      pt: {
        title: "Vigência",
        content:
          "Tarifas válidas durante todo o ano de 2026, exceto Ano Novo, Semana Santa, Fiestas Patrias, feriados prolongados e festividades locais.",
      },
    },
  },
  {
    key: "ninos",
    translations: {
      es: {
        title: "Política de Niños",
        content:
          "Menores de 4 años no pagan y comparten servicios con sus padres. De 5 años a más pagan tarifa completa.",
      },
      en: {
        title: "Children Policy",
        content:
          "Children under 4 years old travel free sharing services with their parents. Ages 5 and older pay the full rate.",
      },
      pt: {
        title: "Política para Crianças",
        content:
          "Menores de 4 anos não pagam e compartilham os serviços com os pais. A partir de 5 anos pagam tarifa integral.",
      },
    },
  },
  {
    key: "puntualidad",
    translations: {
      es: {
        title: "Servicio y Puntualidad",
        content:
          "Todos los tours son en servicio compartido y los asientos se asignan por orden de llegada. La tolerancia de espera es de 10 minutos; pasado ese tiempo no hay derecho a reembolso ni reprogramación.",
      },
      en: {
        title: "Service & Punctuality",
        content:
          "All tours operate as shared service and seats are assigned on a first-come, first-served basis. Waiting tolerance is 10 minutes; after this time there is no refund or rescheduling.",
      },
      pt: {
        title: "Serviço e Pontualidade",
        content:
          "Todos os passeios são em serviço compartilhado e os assentos são atribuídos por ordem de chegada. A tolerância de espera é de 10 minutos; após esse prazo não há direito a reembolso ou remarcação.",
      },
    },
  },
  {
    key: "cancelaciones",
    translations: {
      es: {
        title: "Cancelaciones",
        content:
          "No se realizan devoluciones ni reembolsos por cancelación voluntaria, enfermedad, retiro anticipado o conducta inadecuada. El check-out tardío es asumido por el pasajero directamente en el hotel.",
      },
      en: {
        title: "Cancellations",
        content:
          "No refunds or returns apply for voluntary cancellation, illness, early departure, or inappropriate conduct. Late check-out fees are paid directly by the guest at the hotel.",
      },
      pt: {
        title: "Cancelamentos",
        content:
          "Não há devoluções ou reembolsos por cancelamento voluntário, doença, saída antecipada ou conduta inadequada. O late check-out é pago diretamente pelo passageiro no hotel.",
      },
    },
  },
  {
    key: "que-llevar",
    translations: {
      es: {
        title: "¿Qué llevar?",
        content:
          "Zapatillas para caminata, lentes de sol, gorra, bloqueador solar, repelente, traje de baño, ropa ligera y ropa abrigadora.",
      },
      en: {
        title: "What to bring?",
        content:
          "Hiking shoes, sunglasses, hat/cap, sunscreen, insect repellent, swimwear, light clothing, and warm layers.",
      },
      pt: {
        title: "O que levar?",
        content:
          "Tênis para caminhada, óculos de sol, boné, protetor solar, repelente, roupa de banho, roupas leves e agasalho.",
      },
    },
  },
]

export const packages: Package[] = [
  {
    slug: "paquete-ayacucho-completo",
    price: 530,
    hotelRates: [
      { hotel: "Hotel Sumaq Plaza", price: 530 },
      { hotel: "Hotel Internazionale", price: 570 },
    ],
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    ],
    translations: {
      es: {
        name: "Paquete Ayacucho Completo",
        duration: "5 Días y 4 Noches",
        badge: "Más completo",
        description:
          "La experiencia total en Ayacucho: City Tour + Intiwarkuna, Wari y Quinua, Huanta y Pikimachay, Cascadas de Ruqruqa y Vilcashuamán.",
        longDescription:
          "Disfruta de 5 días inolvidables recorriendo lo mejor de la historia, cultura y naturaleza de Ayacucho. Incluye recojo del aeropuerto o terrapuerto, 4 noches de alojamiento con desayunos y todos los tours guiados con entradas principales.",
        itinerary: [
          {
            day: "Día 1",
            title: "City Tour + Mirador Intiwarkuna",
            activities: [
              "Recojo del aeropuerto o terrapuerto.",
              "City Tour (4:00 p.m. - 7:00 p.m.): Plaza de Armas y fachada de la Catedral, casona y museo, Barrio Artesanal de Santa Ana y Mirador de Acuchimay.",
              "Mirador Intiwarkuna (7:30 p.m. - 9:30 p.m.): Avistamiento nocturno de Ayacucho y recorrido por todo el circuito temático para fotos.",
            ],
            note: "Incluye recojo del hotel, guía y tickets de entrada. No incluye ticket al puente tibetano ni gastos de comida.",
          },
          {
            day: "Día 2",
            title: "Tours Wari + Quinua (9:30 a.m. - 4:30 p.m.)",
            activities: [
              "Visita al Complejo Arqueológico de Wari y su Museo de Sitio con explicación histórica.",
              "Pueblo de Quinua y sus artesanías (taller para hacer cerámica propia).",
              "Santuario Histórico de la Pampa de Ayacucho.",
              "Opcional: Pantano de Shrek.",
            ],
            note: "Incluye recojo del hotel, guía, ticket de entrada y asistencia constante. No incluye ticket al pantano ni gastos de comida.",
          },
          {
            day: "Día 3",
            title: "Tours Huanta y Cueva de Pikimachay (9:30 a.m. - 5:00 p.m.)",
            activities: [
              "Caminata de 45 minutos hacia la Cueva de Pikimachay y recorrido interior.",
              "City tour por Huanta y visita a la Catarata de Ocochaca.",
            ],
            note: "Incluye recojo del hotel, guía, ticket de entrada y asistencia constante. No incluye gastos de comida.",
          },
          {
            day: "Día 4",
            title: "Tours Cascadas Ruqruqa (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Trekking de 15 minutos y visita a la Plaza de Quispillaccta.",
              "Cascadas de Ruqruqa y pozas turquesas (aptas para bañarse; llevar traje de baño).",
            ],
            note: "Incluye recojo del hotel, guía, ticket de entrada y asistencia constante. No incluye gastos de comida.",
          },
          {
            day: "Día 5",
            title: "Tours Vilcashuamán (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Llegada a las Puyas de Raimondi y recorrido por el Complejo Arqueológico de Intihuatana.",
              "Baños del Inca (Fuente de la Eterna Juventud), Laguna de Pumacocha y Ciudadela Inca de Vilcashuamán.",
            ],
            note: "Incluye recojo del hotel, guía, tickets a Puyas e Intihuatana y asistencia constante. No incluye gastos de comida ni recorrido en bote.",
          },
        ],
        includes: [
          "Recojo del terrapuerto o aeropuerto",
          "4 noches de alojamiento y 4 desayunos en el hotel",
          "Recojo del hotel para todos los tours",
          "Tours guiados y asistencia constante",
          "Tickets a Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana, museos y Occochaca",
        ],
        excludes: [
          "Ingresos opcionales (puente tibetano, pantano o bote)",
          "Traslado de retorno al aeropuerto / terrapuerto",
          "Gastos de alimentación (almuerzos / cenas)",
          "Otros servicios no mencionados",
        ],
      },
      en: {
        name: "Complete Ayacucho Package",
        duration: "5 Days & 4 Nights",
        badge: "Most complete",
        description:
          "The full Ayacucho experience: City Tour + Intiwarkuna, Wari & Quinua, Huanta & Pikimachay, Ruqruqa Waterfalls, and Vilcashuamán.",
        longDescription:
          "Enjoy 5 unforgettable days exploring the finest history, culture, and nature of Ayacucho. Includes airport or bus terminal pickup, 4 nights of accommodation with breakfast, and guided tours with main entrance tickets.",
        itinerary: [
          {
            day: "Day 1",
            title: "City Tour + Intiwarkuna Viewpoint",
            activities: [
              "Pickup from the airport or bus terminal.",
              "City Tour (4:00 p.m. - 7:00 p.m.): Main Square, Cathedral facade, historic mansion & museum, Santa Ana Artisan Quarter, and Acuchimay Viewpoint.",
              "Intiwarkuna Viewpoint (7:30 p.m. - 9:30 p.m.): Nighttime view of Ayacucho and themed photo circuit.",
            ],
            note: "Includes hotel pickup, guide, and entrance tickets. Tibetan bridge ticket and meals not included.",
          },
          {
            day: "Day 2",
            title: "Wari + Quinua Tour (9:30 a.m. - 4:30 p.m.)",
            activities: [
              "Wari Archaeological Complex and Site Museum with guided historical tour.",
              "Quinua town and pottery workshop (make your own ceramic piece).",
              "Historic Sanctuary of Pampa de Ayacucho.",
              "Optional: Shrek Wetland.",
            ],
            note: "Includes hotel pickup, guide, entrance ticket, and constant assistance. Wetland ticket and meals not included.",
          },
          {
            day: "Day 3",
            title: "Huanta & Pikimachay Cave Tour (9:30 a.m. - 5:00 p.m.)",
            activities: [
              "45-minute hike to Pikimachay Cave and guided exploration.",
              "Huanta city tour and Ocochaca Waterfall.",
            ],
            note: "Includes hotel pickup, guide, entrance ticket, and constant assistance. Meals not included.",
          },
          {
            day: "Day 4",
            title: "Ruqruqa Waterfalls Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "15-minute trek and visit to Quispillaccta Square.",
              "Ruqruqa Waterfalls and turquoise pools (suitable for swimming; bring swimwear).",
            ],
            note: "Includes hotel pickup, guide, entrance ticket, and constant assistance. Meals not included.",
          },
          {
            day: "Day 5",
            title: "Vilcashuamán Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Puyas de Raimondi and Intihuatana Archaeological Complex.",
              "Inca Baths (Fountain of Eternal Youth), Pumacocha Lagoon, and Vilcashuamán Inca Citadel.",
            ],
            note: "Includes hotel pickup, guide, Puyas & Intihuatana tickets, and constant assistance. Meals and boat ride not included.",
          },
        ],
        includes: [
          "Airport or bus terminal pickup",
          "4 nights hotel accommodation & 4 breakfasts",
          "Hotel pickup for all tours",
          "Guided tours & constant assistance",
          "Entrance tickets to Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana, museums & Ocochaca",
        ],
        excludes: [
          "Optional tickets (Tibetan bridge, wetland, or boat ride)",
          "Return transfer to airport / bus terminal",
          "Meals (lunches / dinners)",
          "Other unmentioned services",
        ],
      },
      pt: {
        name: "Pacote Ayacucho Completo",
        duration: "5 Dias e 4 Noites",
        badge: "Mais completo",
        description:
          "A experiência total em Ayacucho: City Tour + Intiwarkuna, Wari e Quinua, Huanta e Pikimachay, Cachoeiras de Ruqruqa e Vilcashuamán.",
        longDescription:
          "Desfrute de 5 dias inesquecíveis percorrendo o melhor da história, cultura e natureza de Ayacucho. Inclui traslado de chegada, 4 noites de hospedagem com café da manhã e passeios guiados com ingressos principais.",
        itinerary: [
          {
            day: "Dia 1",
            title: "City Tour + Mirante Intiwarkuna",
            activities: [
              "Recepção no aeroporto ou rodoviária.",
              "City Tour (16:00 - 19:00): Praça de Armas, fachada da Catedral, casarão e museu, Bairro Artesanal de Santa Ana e Mirante de Acuchimay.",
              "Mirante Intiwarkuna (19:30 - 21:30): Vista noturna de Ayacucho e circuito temático para fotos.",
            ],
            note: "Inclui busca no hotel, guia e ingressos. Não inclui ponte tibetana nem refeições.",
          },
          {
            day: "Dia 2",
            title: "Tours Wari + Quinua (9:30 - 16:30)",
            activities: [
              "Complexo Arqueológico de Wari e Museu de Sítio com explicação histórica.",
              "Povoado de Quinua e oficina de cerâmica artesanal.",
              "Santuário Histórico da Pampa de Ayacucho.",
              "Opcional: Pântano do Shrek.",
            ],
            note: "Inclui busca no hotel, guia, ingresso e assistência constante. Não inclui ingresso ao pântano nem refeições.",
          },
          {
            day: "Dia 3",
            title: "Tours Huanta e Caverna de Pikimachay (9:30 - 17:00)",
            activities: [
              "Caminhada de 45 minutos até a Caverna de Pikimachay e visita guiada.",
              "City tour por Huanta e Catarata de Ocochaca.",
            ],
            note: "Inclui busca no hotel, guia, ingresso e assistência constante. Não inclui refeições.",
          },
          {
            day: "Dia 4",
            title: "Tours Cachoeiras Ruqruqa (8:00 - 18:00)",
            activities: [
              "Trekking de 15 minutos e visita à Praça de Quispillaccta.",
              "Cachoeiras de Ruqruqa e poços azul-turquesa (próprios para banho; levar roupa de banho).",
            ],
            note: "Inclui busca no hotel, guia, ingresso e assistência constante. Não inclui refeições.",
          },
          {
            day: "Dia 5",
            title: "Tours Vilcashuamán (8:00 - 18:00)",
            activities: [
              "Puyas de Raimondi e Complexo Arqueológico de Intihuatana.",
              "Banhos do Inca, Lagoa de Pumacocha e Cidadela Inca de Vilcashuamán.",
            ],
            note: "Inclui busca no hotel, guia, ingressos para Puyas e Intihuatana e assistência constante. Não inclui refeições nem passeio de barco.",
          },
        ],
        includes: [
          "Recepção na rodoviária ou aeroporto",
          "4 noites de hospedagem e 4 cafés da manhã no hotel",
          "Busca no hotel para todos os passeios",
          "Passeios guiados e assistência constante",
          "Ingressos para Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana, museus e Ocochaca",
        ],
        excludes: [
          "Ingressos opcionais (ponte tibetana, pântano ou barco)",
          "Traslado de retorno ao aeroporto / rodoviária",
          "Alimentação (almoços / jantares)",
          "Outros serviços não mencionados",
        ],
      },
    },
  },
  {
    slug: "paquete-ayacucho-explorador",
    price: 420,
    hotelRates: [
      { hotel: "Hotel Sumaq Plaza", price: 420 },
      { hotel: "Hotel Internazionale", price: 450 },
    ],
    image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    ],
    translations: {
      es: {
        name: "Paquete Ayacucho Explorador",
        duration: "4 Días y 3 Noches",
        badge: "Más popular",
        description:
          "Recorre lo esencial en 4 días: City Tour + Intiwarkuna, Wari y Quinua, Cascadas de Ruqruqa y la ciudadela inca de Vilcashuamán.",
        longDescription:
          "El equilibrio perfecto entre cultura, historia y naturaleza. Incluye recojo del aeropuerto o terrapuerto, 3 noches de hotel con desayunos y 4 días completos de excursiones guiadas.",
        itinerary: [
          {
            day: "Día 1",
            title: "City Tour + Mirador Intiwarkuna",
            activities: [
              "Recojo del aeropuerto o terrapuerto.",
              "City Tour (4:00 p.m. - 7:00 p.m.): Plaza de Armas, fachada de la Catedral, casona y museo, Barrio Artesanal de Santa Ana y Mirador de Acuchimay.",
              "Mirador Intiwarkuna (7:30 p.m. - 9:30 p.m.): Avistamiento nocturno de Ayacucho y circuito temático fotográfico (no incluye puente tibetano).",
            ],
          },
          {
            day: "Día 2",
            title: "Tours Wari + Quinua (9:30 a.m. - 4:30 p.m.)",
            activities: [
              "Complejo Arqueológico de Wari y Museo de Sitio.",
              "Pueblo de Quinua (taller de cerámica) y Santuario Histórico de la Pampa de Ayacucho.",
              "Visita opcional al Pantano de Shrek (entrada no incluida).",
            ],
          },
          {
            day: "Día 3",
            title: "Tours Cascadas Ruqruqa (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Trekking de 15 minutos y Plaza de Quispillaccta.",
              "Cascadas de Ruqruqa y pozas turquesas (llevar traje de baño).",
            ],
          },
          {
            day: "Día 4",
            title: "Tours Vilcashuamán (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Puyas de Raimondi y Complejo Arqueológico de Intihuatana.",
              "Baños del Inca, Laguna de Pumacocha (paseo en bote no incluido) y Ciudadela Inca de Vilcashuamán.",
            ],
          },
        ],
        includes: [
          "Recojo del terrapuerto o aeropuerto",
          "3 noches en el hotel y 3 desayunos en el hotel",
          "Recojo del hotel para los tours",
          "Tours guiados y asistencia constante",
          "Tickets a Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana y museos",
        ],
        excludes: [
          "Ingresos opcionales (puente tibetano, pantano o bote)",
          "Traslado de retorno al aeropuerto / terrapuerto",
          "Gastos de comida",
          "Otros servicios no mencionados",
        ],
      },
      en: {
        name: "Ayacucho Explorer Package",
        duration: "4 Days & 3 Nights",
        badge: "Most popular",
        description:
          "Cover the highlights in 4 days: City Tour + Intiwarkuna, Wari & Quinua, Ruqruqa Waterfalls, and the Inca citadel of Vilcashuamán.",
        longDescription:
          "The ideal balance of culture, history, and nature. Includes airport or bus terminal pickup, 3 nights of hotel accommodation with breakfast, and 4 days of guided excursions.",
        itinerary: [
          {
            day: "Day 1",
            title: "City Tour + Intiwarkuna Viewpoint",
            activities: [
              "Airport or bus terminal pickup.",
              "City Tour (4:00 p.m. - 7:00 p.m.): Main Square, Cathedral facade, mansion & museum, Santa Ana Artisan Quarter, and Acuchimay Viewpoint.",
              "Intiwarkuna Viewpoint (7:30 p.m. - 9:30 p.m.): Nighttime view and themed photo circuit (Tibetan bridge not included).",
            ],
          },
          {
            day: "Day 2",
            title: "Wari + Quinua Tour (9:30 a.m. - 4:30 p.m.)",
            activities: [
              "Wari Archaeological Complex and Site Museum.",
              "Quinua town (pottery workshop) and Historic Sanctuary of Pampa de Ayacucho.",
              "Optional visit to Shrek Wetland (entrance not included).",
            ],
          },
          {
            day: "Day 3",
            title: "Ruqruqa Waterfalls Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "15-minute trek and Quispillaccta Square.",
              "Ruqruqa Waterfalls and turquoise pools (bring swimwear).",
            ],
          },
          {
            day: "Day 4",
            title: "Vilcashuamán Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Puyas de Raimondi and Intihuatana Archaeological Complex.",
              "Inca Baths, Pumacocha Lagoon (boat ride not included), and Vilcashuamán Inca Citadel.",
            ],
          },
        ],
        includes: [
          "Airport or bus terminal pickup",
          "3 hotel nights & 3 breakfasts",
          "Hotel pickup for tours",
          "Guided tours & constant assistance",
          "Entrance tickets to Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana & museums",
        ],
        excludes: [
          "Optional tickets",
          "Return transfer to airport / bus terminal",
          "Meals",
          "Other unmentioned services",
        ],
      },
      pt: {
        name: "Pacote Ayacucho Explorador",
        duration: "4 Dias e 3 Noites",
        badge: "Mais popular",
        description:
          "Conheça o essencial em 4 dias: City Tour + Intiwarkuna, Wari e Quinua, Cachoeiras de Ruqruqa e a cidadela inca de Vilcashuamán.",
        longDescription:
          "O equilíbrio perfeito entre cultura, história e natureza. Inclui traslado de chegada, 3 noites de hotel com café da manhã e 4 dias de passeios guiados.",
        itinerary: [
          {
            day: "Dia 1",
            title: "City Tour + Mirante Intiwarkuna",
            activities: [
              "Recepção no aeroporto ou rodoviária.",
              "City Tour (16:00 - 19:00): Praça de Armas, fachada da Catedral, casarão e museu, Bairro Artesanal de Santa Ana e Mirante de Acuchimay.",
              "Mirante Intiwarkuna (19:30 - 21:30): Vista noturna e circuito temático fotográfico (não inclui ponte tibetana).",
            ],
          },
          {
            day: "Dia 2",
            title: "Tours Wari + Quinua (9:30 - 16:30)",
            activities: [
              "Complexo Arqueológico de Wari e Museu de Sítio.",
              "Povoado de Quinua (oficina de cerâmica) e Santuário Histórico da Pampa de Ayacucho.",
              "Visita opcional ao Pântano do Shrek (ingresso não incluso).",
            ],
          },
          {
            day: "Dia 3",
            title: "Tours Cachoeiras Ruqruqa (8:00 - 18:00)",
            activities: [
              "Trekking de 15 minutos e Praça de Quispillaccta.",
              "Cachoeiras de Ruqruqa e poços azul-turquesa (levar roupa de banho).",
            ],
          },
          {
            day: "Dia 4",
            title: "Tours Vilcashuamán (8:00 - 18:00)",
            activities: [
              "Puyas de Raimondi e Complexo Arqueológico de Intihuatana.",
              "Banhos do Inca, Lagoa de Pumacocha (passeio de barco não incluso) e Cidadela Inca de Vilcashuamán.",
            ],
          },
        ],
        includes: [
          "Recepção na rodoviária ou aeroporto",
          "3 noites no hotel e 3 cafés da manhã",
          "Busca no hotel para os passeios",
          "Passeios guiados e assistência constante",
          "Ingressos para Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi, Intihuatana e museus",
        ],
        excludes: [
          "Ingressos opcionais",
          "Traslado de retorno ao aeroporto / rodoviária",
          "Gastos com alimentação",
          "Outros serviços não mencionados",
        ],
      },
    },
  },
  {
    slug: "paquete-ayacucho-express",
    price: 335,
    hotelRates: [
      { hotel: "Hotel Sumaq Plaza", price: 335 },
      { hotel: "Hotel Internazionale", price: 355 },
    ],
    image: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    ],
    translations: {
      es: {
        name: "Paquete Ayacucho Express",
        duration: "3 Días y 2 Noches",
        badge: "Escapada ideal",
        description:
          "3 días intensos con Wari + Quinua, Mirador Intiwarkuna, Cascadas de Ruqruqa y el legado inca de Vilcashuamán.",
        longDescription:
          "Ideal para un fin de semana largo. Incluye recojo de llegada, 2 noches de hotel con desayunos y los 3 circuitos imperdibles de Ayacucho con entradas y guía.",
        itinerary: [
          {
            day: "Día 1",
            title: "Tours Wari + Quinua + Mirador Intiwarkuna",
            activities: [
              "Recojo del aeropuerto o terrapuerto.",
              "Tour Wari + Quinua (9:30 a.m. - 4:30 p.m.): Complejo Arqueológico de Wari y Museo de Sitio, Pueblo de Quinua y taller de cerámica, Santuario Histórico de la Pampa de Ayacucho y visita opcional al Pantano de Shrek (entrada no incluida).",
              "Mirador Intiwarkuna (7:30 p.m. - 9:30 p.m.): Avistamiento nocturno y circuito temático (puente tibetano no incluido).",
            ],
          },
          {
            day: "Día 2",
            title: "Tours Cascadas Ruqruqa (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Trekking de 15 minutos y Plaza de Quispillaccta.",
              "Cascadas de Ruqruqa y pozas turquesas para bañarse.",
            ],
          },
          {
            day: "Día 3",
            title: "Tours Vilcashuamán (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Puyas de Raimondi y Complejo Arqueológico de Intihuatana.",
              "Baños del Inca, Laguna de Pumacocha (bote no incluido) y Ciudadela Inca de Vilcashuamán.",
            ],
          },
        ],
        includes: [
          "Recojo del terrapuerto o aeropuerto",
          "2 noches en el hotel y 2 desayunos en el hotel",
          "Recojo del hotel para los tours",
          "Tours guiados y asistencia constante",
          "Tickets a Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi e Intihuatana",
        ],
        excludes: [
          "Ingresos opcionales (puente tibetano, pantano o bote)",
          "Traslado de retorno al aeropuerto / terrapuerto",
          "Gastos de comida",
          "Otros servicios no mencionados",
        ],
      },
      en: {
        name: "Ayacucho Express Package",
        duration: "3 Days & 2 Nights",
        badge: "Ideal getaway",
        description:
          "3 action-packed days featuring Wari + Quinua, Intiwarkuna Viewpoint, Ruqruqa Waterfalls, and Vilcashuamán.",
        longDescription:
          "Ideal for a long weekend. Includes arrival pickup, 2 hotel nights with breakfast, and Ayacucho's top 3 guided circuits with main entrance tickets.",
        itinerary: [
          {
            day: "Day 1",
            title: "Wari + Quinua + Intiwarkuna Viewpoint",
            activities: [
              "Airport or bus terminal pickup.",
              "Wari + Quinua Tour (9:30 a.m. - 4:30 p.m.): Wari Archaeological Complex & Site Museum, Quinua pottery workshop, Pampa de Ayacucho Historic Sanctuary, and optional Shrek Wetland (entrance not included).",
              "Intiwarkuna Viewpoint (7:30 p.m. - 9:30 p.m.): Nighttime view and themed circuit (Tibetan bridge not included).",
            ],
          },
          {
            day: "Day 2",
            title: "Ruqruqa Waterfalls Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "15-minute trek and Quispillaccta Square.",
              "Ruqruqa Waterfalls and turquoise pools for swimming.",
            ],
          },
          {
            day: "Day 3",
            title: "Vilcashuamán Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Puyas de Raimondi and Intihuatana Archaeological Complex.",
              "Inca Baths, Pumacocha Lagoon (boat not included), and Vilcashuamán Inca Citadel.",
            ],
          },
        ],
        includes: [
          "Airport or bus terminal pickup",
          "2 hotel nights & 2 breakfasts",
          "Hotel pickup for tours",
          "Guided tours & constant assistance",
          "Entrance tickets to Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi & Intihuatana",
        ],
        excludes: [
          "Optional tickets",
          "Return transfer to airport / bus terminal",
          "Meals",
          "Other unmentioned services",
        ],
      },
      pt: {
        name: "Pacote Ayacucho Express",
        duration: "3 Dias e 2 Noites",
        badge: "Fuga ideal",
        description:
          "3 dias intensos com Wari + Quinua, Mirante Intiwarkuna, Cachoeiras de Ruqruqa e o legado inca de Vilcashuamán.",
        longDescription:
          "Ideal para um feriado prolongado. Inclui recepção na chegada, 2 noites de hotel com café da manhã e os 3 circuitos imperdíveis de Ayacucho.",
        itinerary: [
          {
            day: "Dia 1",
            title: "Tours Wari + Quinua + Mirante Intiwarkuna",
            activities: [
              "Recepção no aeroporto ou rodoviária.",
              "Tour Wari + Quinua (9:30 - 16:30): Complexo Arqueológico de Wari e Museu de Sítio, Povoado de Quinua e oficina de cerâmica, Santuário Histórico da Pampa de Ayacucho e visita opcional ao Pântano do Shrek (ingresso não incluso).",
              "Mirante Intiwarkuna (19:30 - 21:30): Vista noturna e circuito temático (ponte tibetana não inclusa).",
            ],
          },
          {
            day: "Dia 2",
            title: "Tours Cachoeiras Ruqruqa (8:00 - 18:00)",
            activities: [
              "Trekking de 15 minutos e Praça de Quispillaccta.",
              "Cachoeiras de Ruqruqa e poços azul-turquesa para banho.",
            ],
          },
          {
            day: "Dia 3",
            title: "Tours Vilcashuamán (8:00 - 18:00)",
            activities: [
              "Puyas de Raimondi e Complexo Arqueológico de Intihuatana.",
              "Banhos do Inca, Lagoa de Pumacocha (barco não incluso) e Cidadela Inca de Vilcashuamán.",
            ],
          },
        ],
        includes: [
          "Recepção na rodoviária ou aeroporto",
          "2 noites no hotel e 2 cafés da manhã",
          "Busca no hotel para os passeios",
          "Passeios guiados e assistência constante",
          "Ingressos para Wari, Pampa de Ayacucho, Intiwarkuna, Ruqruqa, Puyas de Raimondi e Intihuatana",
        ],
        excludes: [
          "Ingressos opcionais",
          "Traslado de retorno ao aeroporto / rodoviária",
          "Gastos com alimentação",
          "Outros serviços não mencionados",
        ],
      },
    },
  },
  {
    slug: "paquete-ayacucho-aventurero",
    price: 215,
    hotelRates: [
      { hotel: "Hotel Sumaq Plaza", price: 215 },
      { hotel: "Hotel Internazionale", price: 225 },
    ],
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    ],
    translations: {
      es: {
        name: "Paquete Ayacucho Aventurero",
        duration: "2 Días y 1 Noche",
        badge: "Fin de semana",
        description:
          "Escapada rápida de 2 días: Wari + Quinua, Mirador nocturno Intiwarkuna y las pozas turquesas de las Cascadas de Ruqruqa.",
        longDescription:
          "Perfecto para quienes tienen poco tiempo y quieren combinar historia y aventura natural. Incluye recojo de llegada, 1 noche de hotel con desayuno y 2 días de tours guiados.",
        itinerary: [
          {
            day: "Día 1",
            title: "Tours Wari + Quinua + Mirador Intiwarkuna",
            activities: [
              "Recojo del aeropuerto o terrapuerto.",
              "Tour Wari + Quinua (9:30 a.m. - 4:30 p.m.): Complejo Arqueológico de Wari y Museo de Sitio, Pueblo de Quinua y taller de cerámica, Santuario Histórico de la Pampa de Ayacucho y visita opcional al Pantano de Shrek (entrada no incluida).",
              "Mirador Intiwarkuna (7:30 p.m. - 9:30 p.m.): Avistamiento nocturno y circuito temático (puente tibetano no incluido).",
            ],
          },
          {
            day: "Día 2",
            title: "Tours Cascadas Ruqruqa (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "Trekking de 15 minutos y Plaza de Quispillaccta.",
              "Cascadas de Ruqruqa y pozas turquesas para bañarse.",
            ],
          },
        ],
        includes: [
          "Recojo del terrapuerto o aeropuerto",
          "1 noche en el hotel y 1 desayuno en el hotel",
          "Recojo del hotel para los tours",
          "Tours guiados y asistencia constante",
          "Tickets a Wari, Pampa de Ayacucho, Intiwarkuna y Cascadas de Ruqruqa",
        ],
        excludes: [
          "Ingresos opcionales (puente tibetano o pantano)",
          "Traslado de retorno al aeropuerto / terrapuerto",
          "Gastos de comida",
          "Otros servicios no mencionados",
        ],
      },
      en: {
        name: "Ayacucho Adventurer Package",
        duration: "2 Days & 1 Night",
        badge: "Weekend",
        description:
          "Quick 2-day getaway: Wari + Quinua, Intiwarkuna Night Viewpoint, and the turquoise pools of Ruqruqa Waterfalls.",
        longDescription:
          "Perfect for travelers short on time looking to combine history and nature. Includes arrival pickup, 1 hotel night with breakfast, and 2 days of guided tours.",
        itinerary: [
          {
            day: "Day 1",
            title: "Wari + Quinua + Intiwarkuna Viewpoint",
            activities: [
              "Airport or bus terminal pickup.",
              "Wari + Quinua Tour (9:30 a.m. - 4:30 p.m.): Wari Archaeological Complex & Site Museum, Quinua pottery workshop, Pampa de Ayacucho Historic Sanctuary, and optional Shrek Wetland (entrance not included).",
              "Intiwarkuna Viewpoint (7:30 p.m. - 9:30 p.m.): Nighttime view and themed circuit (Tibetan bridge not included).",
            ],
          },
          {
            day: "Day 2",
            title: "Ruqruqa Waterfalls Tour (8:00 a.m. - 6:00 p.m.)",
            activities: [
              "15-minute trek and Quispillaccta Square.",
              "Ruqruqa Waterfalls and turquoise pools for swimming.",
            ],
          },
        ],
        includes: [
          "Airport or bus terminal pickup",
          "1 hotel night & 1 breakfast",
          "Hotel pickup for tours",
          "Guided tours & constant assistance",
          "Entrance tickets to Wari, Pampa de Ayacucho, Intiwarkuna & Ruqruqa Waterfalls",
        ],
        excludes: [
          "Optional tickets",
          "Return transfer to airport / bus terminal",
          "Meals",
          "Other unmentioned services",
        ],
      },
      pt: {
        name: "Pacote Ayacucho Aventureiro",
        duration: "2 Dias e 1 Noite",
        badge: "Fim de semana",
        description:
          "Escapada rápida de 2 dias: Wari + Quinua, Mirante noturno Intiwarkuna e os poços azul-turquesa das Cachoeiras de Ruqruqa.",
        longDescription:
          "Perfeito para quem tem pouco tempo e deseja combinar história e aventura natural. Inclui recepção na chegada, 1 noite de hotel com café da manhã e 2 dias de passeios guiados.",
        itinerary: [
          {
            day: "Dia 1",
            title: "Tours Wari + Quinua + Mirante Intiwarkuna",
            activities: [
              "Recepção no aeroporto ou rodoviária.",
              "Tour Wari + Quinua (9:30 - 16:30): Complexo Arqueológico de Wari e Museu de Sítio, Povoado de Quinua e oficina de cerâmica, Santuário Histórico da Pampa de Ayacucho e visita opcional ao Pântano do Shrek (ingresso não incluso).",
              "Mirante Intiwarkuna (19:30 - 21:30): Vista noturna e circuito temático (ponte tibetana não inclusa).",
            ],
          },
          {
            day: "Dia 2",
            title: "Tours Cachoeiras Ruqruqa (8:00 - 18:00)",
            activities: [
              "Trekking de 15 minutos e Praça de Quispillaccta.",
              "Cachoeiras de Ruqruqa e poços azul-turquesa para banho.",
            ],
          },
        ],
        includes: [
          "Recepção na rodoviária ou aeroporto",
          "1 noite no hotel e 1 café da manhã",
          "Busca no hotel para os passeios",
          "Passeios guiados e assistência constante",
          "Ingressos para Wari, Pampa de Ayacucho, Intiwarkuna e Cachoeiras de Ruqruqa",
        ],
        excludes: [
          "Ingressos opcionais",
          "Traslado de retorno ao aeroporto / rodoviária",
          "Gastos com alimentação",
          "Outros serviços não mencionados",
        ],
      },
    },
  },
]

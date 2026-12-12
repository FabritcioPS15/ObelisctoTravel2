import type { Locale } from "@/lib/store/lang"

export type TourCategory =
  | "cascadas"
  | "abismo-volcan-nevado"
  | "aventura-naturaleza"
  | "aguas-termales"
  | "historia-cultura"
  | "city-tours"
  | "tour-2-dias"

export interface TourCategoryInfo {
  id: TourCategory
  labels: Record<Locale, string>
  tagline: Record<Locale, string>
}

export const tourCategories: TourCategoryInfo[] = [
  {
    id: "cascadas",
    labels: { es: "Cascadas", en: "Waterfalls", pt: "Cachoeiras" },
    tagline: {
      es: "Cascadas y quebradas de gran caudal",
      en: "Waterfalls and gorges of great flow",
      pt: "Cachoeiras e desfiladeiros de grande vazão",
    },
  },
  {
    id: "abismo-volcan-nevado",
    labels: {
      es: "Abismo, Volcán y Nevado",
      en: "Abyss, Volcano & Snow-capped",
      pt: "Abismo, Vulcão e Nevado",
    },
    tagline: {
      es: "Abismos, volcanes y nevados de altura",
      en: "Canyons, volcanoes and high peaks",
      pt: "Abismos, vulcões e picos nevados",
    },
  },
  {
    id: "aventura-naturaleza",
    labels: {
      es: "Aventura y Naturaleza",
      en: "Adventure & Nature",
      pt: "Aventura e Natureza",
    },
    tagline: {
      es: "Trekking, rapel y naturaleza salvaje",
      en: "Trekking, rappelling and wild nature",
      pt: "Trekking, rapel e natureza selvagem",
    },
  },
  {
    id: "aguas-termales",
    labels: { es: "Aguas Termales", en: "Hot Springs", pt: "Águas Termais" },
    tagline: {
      es: "Relax en aguas termales naturales",
      en: "Relax in natural hot springs",
      pt: "Relaxe em águas termais naturais",
    },
  },
  {
    id: "historia-cultura",
    labels: {
      es: "Historia y Cultura",
      en: "History & Culture",
      pt: "História e Cultura",
    },
    tagline: {
      es: "Ruinas Wari, museos y cultura andina",
      en: "Wari ruins, museums and Andean culture",
      pt: "Ruínas Wari, museus e cultura andina",
    },
  },
  {
    id: "city-tours",
    labels: { es: "City Tours", en: "City Tours", pt: "City Tours" },
    tagline: {
      es: "Recorre el centro histórico de Ayacucho",
      en: "Explore Ayacucho's historic center",
      pt: "Explore o centro histórico de Ayacucho",
    },
  },
  {
    id: "tour-2-dias",
    labels: { es: "Tour de 2 Días", en: "2-Day Tour", pt: "Tour de 2 Dias" },
    tagline: {
      es: "Itinerarios de dos días para conocer más",
      en: "Two-day itineraries to see more",
      pt: "Roteiros de dois dias para conhecer mais",
    },
  },
]

export interface TourTranslation {
  name: string
  duration: string
  groupSize: string
  description: string
  longDescription: string
  highlights: string[]
  includes: string[]
}

export interface Tour {
  slug: string
  category: TourCategory
  price: number
  image: string
  images: string[]
  whatsappMsg: string
  translations: Record<Locale, TourTranslation>
}

const baseIncludes: Record<Locale, string[]> = {
  es: ["Guía oficial de turismo", "Movilidad turística", "Entradas"],
  en: ["Official tour guide", "Tourist transport", "Entrance tickets"],
  pt: ["Guia oficial de turismo", "Transporte turístico", "Ingressos"],
}

export const tours: Tour[] = [
  // ========================
  // CASCADAS
  // ========================
  {
    slug: "aguas-turquesas-millpu",
    category: "cascadas",
    price: 75,
    image: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cascadas de Millpu",
    translations: {
      es: {
        name: "Cascadas de Millpu",
        duration: "8:00 a. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Caminata de 20 minutos hasta el mirador de Millpu para contemplar el cañón con pozas turquesas, recorrer sus cascadas y llegar a Ñawin.",
        longDescription:
          "Una caminata de 20 minutos te lleva hasta el mirador de Millpu, desde donde se ve un cañón con pozas de color turquesa. Luego recorrerás las cascadas de Millpu y llegarás a Ñawin, el \"Ojo del Agua\".",
        highlights: [
          "Mirador de Millpu",
          "Pozas de color turquesa",
          "Cascadas de Millpu",
          "Ñawin (Ojo del Agua)",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Millpu Waterfalls",
        duration: "8:00 a.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 20-minute walk to the Millpu viewpoint overlooking a canyon with turquoise pools, waterfalls, and Ñawin, the \"Eye of Water\".",
        longDescription:
          "A 20-minute hike takes you to the Millpu viewpoint, overlooking a canyon filled with turquoise pools. Afterward, you will walk along the Millpu waterfalls and reach Ñawin, the \"Eye of Water\".",
        highlights: [
          "Millpu Viewpoint",
          "Turquoise natural pools",
          "Millpu Waterfalls",
          "Ñawin (Eye of Water)",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cachoeiras de Millpu",
        duration: "8:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Caminhada de 20 minutos até o mirante de Millpu para admirar o cânion com poços azul-turquesa, percorrer as cachoeiras e chegar a Ñawin.",
        longDescription:
          "Uma caminhada de 20 minutos leva você até o mirante de Millpu, de onde se vê um cânion com poços de cor azul-turquesa. Em seguida, percorrerá as cachoeiras de Millpu até chegar a Ñawin, o \"Olho d'Água\".",
        highlights: [
          "Mirante de Millpu",
          "Poços azul-turquesa",
          "Cachoeiras de Millpu",
          "Ñawin (Olho d'Água)",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "cascadas-de-ruqruqa",
    category: "cascadas",
    price: 75,
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cascadas de Ruqruqa",
    translations: {
      es: {
        name: "Cascadas de Ruqruqa",
        duration: "8:00 a. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Visita las plazas de Chuschi y Quispillacta y realiza un trekking de 15 minutos hasta las cascadas y pozas de Ruqruqa.",
        longDescription:
          "En el camino visitarás las plazas de Chuschi y Quispillacta. Después harás un trekking de 15 minutos hasta las cascadas y las pozas de Ruqruqa.",
        highlights: [
          "Plaza de Chuschi",
          "Plaza de Quispillacta",
          "Trekking de 15 minutos",
          "Cascadas y pozas de Ruqruqa",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Ruqruqa Waterfalls",
        duration: "8:00 a.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Visit the main squares of Chuschi and Quispillacta before a 15-minute trek to the Ruqruqa waterfalls and natural pools.",
        longDescription:
          "Along the way you will visit the plazas of Chuschi and Quispillacta. Then you will take a 15-minute trek to the waterfalls and pools of Ruqruqa.",
        highlights: [
          "Chuschi Square",
          "Quispillacta Square",
          "15-minute trek",
          "Ruqruqa waterfalls & pools",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cachoeiras de Ruqruqa",
        duration: "8:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Visite as praças de Chuschi e Quispillacta e faça um trekking de 15 minutos até as cachoeiras e poços de Ruqruqa.",
        longDescription:
          "No caminho você visitará as praças de Chuschi e Quispillacta. Depois fará um trekking de 15 minutos até as cachoeiras e os poços de Ruqruqa.",
        highlights: [
          "Praça de Chuschi",
          "Praça de Quispillacta",
          "Trekking de 15 minutos",
          "Cachoeiras e poços de Ruqruqa",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "cascadas-de-sarhua",
    category: "cascadas",
    price: 135,
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=800&q=80",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cascadas de Sarhua",
    translations: {
      es: {
        name: "Cascadas de Sarhua",
        duration: "4:00 a. m. a 8:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Inicia en la plaza de Sarhua con un trekking de 1 hora junto al río rodeado de flora y fauna hasta las cascadas y cataratas.",
        longDescription:
          "El tour comienza en la plaza de Sarhua. Sigue un trekking de 1 hora a la orilla del río, con flora y fauna, hasta las cascadas y cataratas. Si lo deseas, puedes llegar opcionalmente a unas aguas termales.",
        highlights: [
          "Plaza de Sarhua",
          "Trekking de 1 hora junto al río",
          "Flora, fauna y cataratas",
          "Aguas termales (opcional)",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Sarhua Waterfalls",
        duration: "4:00 a.m. – 8:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Start at Sarhua Square followed by a 1-hour riverside trek surrounded by local flora and fauna to stunning waterfalls.",
        longDescription:
          "The tour begins at the Sarhua main square, followed by a 1-hour riverside trek with local flora and fauna up to the cascades and waterfalls. Optionally, you can continue to nearby hot springs.",
        highlights: [
          "Sarhua Square",
          "1-hour riverside trek",
          "Flora, fauna & waterfalls",
          "Hot springs (optional)",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cachoeiras de Sarhua",
        duration: "4:00 – 20:00",
        groupSize: "1–15 pax",
        description:
          "Começa na praça de Sarhua com um trekking de 1 hora à beira do rio, entre flora e fauna, até as cachoeiras e cascatas.",
        longDescription:
          "O passeio começa na praça de Sarhua. Segue com um trekking de 1 hora às margens do rio, com flora e fauna, até as cachoeiras e cataratas. Se desejar, você pode ir opcionalmente às águas termais.",
        highlights: [
          "Praça de Sarhua",
          "Trekking de 1 hora à beira do rio",
          "Flora, fauna e cataratas",
          "Águas termais (opcional)",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "cataratas-de-cangallo",
    category: "cascadas",
    price: 80,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cataratas de Cangallo",
    translations: {
      es: {
        name: "Cataratas de Cangallo",
        duration: "8:00 a. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Recorre tres cataratas: Pumapaccha, Batán y Qorimaqma, además de la plaza de Cangallo y opcionalmente la piscina Wawapuquio.",
        longDescription:
          "Visitarás tres cataratas: Pumapaccha, Batán y Qorimaqma. También conocerás la plaza de Cangallo. Opcionalmente puedes pasar por la piscina Wawapuquio.",
        highlights: [
          "Catarata Pumapaccha",
          "Catarata Batán y Qorimaqma",
          "Plaza de Cangallo",
          "Piscina Wawapuquio (opcional)",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Cangallo Waterfalls",
        duration: "8:00 a.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Visit three waterfalls: Pumapaccha, Batán, and Qorimaqma, along with Cangallo Square and optionally the Wawapuquio pool.",
        longDescription:
          "You will visit three waterfalls: Pumapaccha, Batán, and Qorimaqma, as well as the main square of Cangallo. Optionally, you can stop by the Wawapuquio pool.",
        highlights: [
          "Pumapaccha Waterfall",
          "Batán & Qorimaqma Waterfalls",
          "Cangallo Square",
          "Wawapuquio Pool (optional)",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cataratas de Cangallo",
        duration: "8:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Visite três cataratas: Pumapaccha, Batán e Qorimaqma, além da praça de Cangallo e, opcionalmente, a piscina Wawapuquio.",
        longDescription:
          "Você visitará três cataratas: Pumapaccha, Batán e Qorimaqma. Também conhecerá a praça de Cangallo e, opcionalmente, poderá passar pela piscina Wawapuquio.",
        highlights: [
          "Catarata Pumapaccha",
          "Catarata Batán e Qorimaqma",
          "Praça de Cangallo",
          "Piscina Wawapuquio (opcional)",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // ABISMO, VOLCÁN Y NEVADO
  // ========================
  {
    slug: "abismo-de-punkupata",
    category: "abismo-volcan-nevado",
    price: 80,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Abismo de Punkupata",
    translations: {
      es: {
        name: "Abismo de Punkupata",
        duration: "4:00 a. m. a 2:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Tour de madrugada con avistamiento de vicuñas y aves, caminata sobre el acantilado del abismo y paisajes andinos.",
        longDescription:
          "Es un tour de madrugada. En el camino podrás ver vicuñas y aves. Al llegar al abismo caminarás sobre el acantilado y disfrutarás de la flora y fauna del lugar.",
        highlights: [
          "Salida de madrugada",
          "Avistamiento de vicuñas y aves",
          "Caminata sobre el acantilado",
          "Flora y fauna andina",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Punkupata Abyss",
        duration: "4:00 a.m. – 2:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Early-morning expedition featuring vicuña and bird watching, a cliffside walk at the abyss, and Andean landscapes.",
        longDescription:
          "An early-morning tour where you can spot vicuñas and birds along the route. Upon reaching the abyss, you will walk along the cliffside and enjoy the surrounding flora and fauna.",
        highlights: [
          "Early-morning departure",
          "Vicuña & bird watching",
          "Cliffside walk",
          "Andean flora & fauna",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Abismo de Punkupata",
        duration: "4:00 – 14:00",
        groupSize: "1–15 pax",
        description:
          "Tour de madrugada com observação de vicunhas e aves, caminhada pelo penhasco do abismo e paisagens andinas.",
        longDescription:
          "É um passeio de madrugada. No caminho você poderá ver vicunhas e aves. Ao chegar ao abismo, caminhará sobre o penhasco e desfrutará da flora e fauna locais.",
        highlights: [
          "Saída de madrugada",
          "Observação de vicunhas e aves",
          "Caminhada sobre o penhasco",
          "Flora e fauna andina",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "volcan-pachapupum",
    category: "abismo-volcan-nevado",
    price: 135,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Volcán Pachapupum",
    translations: {
      es: {
        name: "Volcán Pachapupum",
        duration: "4:00 a. m. a 8:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Visita la catarata Wisqiri y la plaza de Huancasancos, asciende al cráter del volcán Pachapupum y relájate en aguas termales.",
        longDescription:
          "Comienza con la catarata Wisqiri y la plaza de Huancasancos. Luego visitarás el volcán Pachapupum y subirás hasta su cráter. Para cerrar la jornada, descansarás en aguas termales.",
        highlights: [
          "Catarata Wisqiri",
          "Plaza de Huancasancos",
          "Ascenso al cráter Pachapupum",
          "Descanso en aguas termales",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Pachapupum Volcano",
        duration: "4:00 a.m. – 8:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Visit Wisqiri Waterfall and Huancasancos Square, hike up to the Pachapupum volcano crater, and unwind in hot springs.",
        longDescription:
          "Begin with Wisqiri Waterfall and Huancasancos Square. Then visit the Pachapupum volcano and climb to its crater. To close the day, relax in natural hot springs.",
        highlights: [
          "Wisqiri Waterfall",
          "Huancasancos Square",
          "Pachapupum crater climb",
          "Hot springs relaxation",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Vulcão Pachapupum",
        duration: "4:00 – 20:00",
        groupSize: "1–15 pax",
        description:
          "Visite a catarata Wisqiri e a praça de Huancasancos, suba até a cratera do vulcão Pachapupum e relaxe em águas termais.",
        longDescription:
          "Começa com a catarata Wisqiri e a praça de Huancasancos. Em seguida, você visitará o vulcão Pachapupum e subirá até sua cratera. Para encerrar o dia, descansará em águas termais.",
        highlights: [
          "Catarata Wisqiri",
          "Praça de Huancasancos",
          "Subida à cratera Pachapupum",
          "Descanso em águas termais",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "nevado-ritipata",
    category: "abismo-volcan-nevado",
    price: 150,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Nevado Ritipata",
    translations: {
      es: {
        name: "Nevado Ritipata",
        duration: "5:00 a. m. a 5:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Caminata de 30 minutos hasta la laguna Ñawi, rodeada de un impresionante paisaje nevado ideal para fotografías.",
        longDescription:
          "Después de una caminata de 30 minutos llegarás a la laguna Ñawi, rodeada de paisaje nevado. Es un lugar ideal para tomar fotografías.",
        highlights: [
          "Caminata de 30 minutos",
          "Laguna Ñawi",
          "Paisaje nevado de altura",
          "Mirador fotográfico",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Ritipata Snow-Capped Mountain",
        duration: "5:00 a.m. – 5:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 30-minute hike to Ñawi Lagoon, surrounded by a breathtaking snow-covered landscape ideal for photography.",
        longDescription:
          "After a 30-minute hike you will reach Ñawi Lagoon, surrounded by a snowy mountain landscape. It is an ideal spot for photography.",
        highlights: [
          "30-minute hike",
          "Ñawi Lagoon",
          "Snow-capped scenery",
          "Photography spots",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Nevado Ritipata",
        duration: "5:00 – 17:00",
        groupSize: "1–15 pax",
        description:
          "Caminhada de 30 minutos até a lagoa Ñawi, cercada por uma paisagem nevada impressionante ideal para fotografias.",
        longDescription:
          "Após uma caminhada de 30 minutos, você chegará à lagoa Ñawi, rodeada por paisagem nevada. É um lugar ideal para tirar fotografias.",
        highlights: [
          "Caminhada de 30 minutos",
          "Lagoa Ñawi",
          "Paisagem nevada",
          "Ponto fotográfico",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // AVENTURA Y NATURALEZA
  // ========================
  {
    slug: "cenote-de-chapalla",
    category: "aventura-naturaleza",
    price: 80,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cenote de Chapalla",
    translations: {
      es: {
        name: "Cenote de Chapalla",
        duration: "8:00 a. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Caminata de 15 minutos entre flora y fauna hasta el cenote de Chapalla y visita a la cueva Anjaramachay y sus aguas subterráneas.",
        longDescription:
          "Tras una caminata de 15 minutos entre flora y fauna, llegarás al cenote de Chapalla. Después visitarás la cueva Anjaramachay y sus aguas subterráneas.",
        highlights: [
          "Caminata de 15 minutos",
          "Cenote de Chapalla",
          "Cueva Anjaramachay",
          "Aguas subterráneas",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Chapalla Cenote",
        duration: "8:00 a.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 15-minute walk through flora and fauna to Chapalla Cenote, followed by Anjaramachay Cave and its underground waters.",
        longDescription:
          "After a 15-minute walk surrounded by local flora and fauna, you will arrive at the Chapalla Cenote. Afterward, you will visit Anjaramachay Cave and its underground waters.",
        highlights: [
          "15-minute nature walk",
          "Chapalla Cenote",
          "Anjaramachay Cave",
          "Underground waters",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cenote de Chapalla",
        duration: "8:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Caminhada de 15 minutos entre flora e fauna até o cenote de Chapalla e visita à caverna Anjaramachay e suas águas subterrâneas.",
        longDescription:
          "Após uma caminhada de 15 minutos entre flora e fauna, você chegará ao cenote de Chapalla. Depois visitará a caverna Anjaramachay e suas águas subterrâneas.",
        highlights: [
          "Caminhada de 15 minutos",
          "Cenote de Chapalla",
          "Caverna Anjaramachay",
          "Águas subterrâneas",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "canones-de-qorihuillca",
    category: "aventura-naturaleza",
    price: 85,
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cañones de Qorihuillca",
    translations: {
      es: {
        name: "Cañones de Qorihuillca",
        duration: "9:00 a. m. – 12:00 p. m. / 2:00 p. m. – 5:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Caminata de 1 hora y 30 minutos por el cañón con flora y fauna, práctica de rápel y espectaculares vistas panorámicas.",
        longDescription:
          "Recorrerás el cañón en una caminata de 1 hora y 30 minutos, con flora y fauna, y harás rápel. También tendrás vistas del cañón. Disponible en dos turnos diarios.",
        highlights: [
          "Caminata de 1 h 30 min por el cañón",
          "Práctica de rápel",
          "Vistas panorámicas del cañón",
          "Dos horarios disponibles",
        ],
        includes: [...baseIncludes.es, "Equipo para rápel"],
      },
      en: {
        name: "Qorihuillca Canyons",
        duration: "9:00 a.m. – 12:00 p.m. / 2:00 p.m. – 5:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 1.5-hour hike through the canyon surrounded by flora and fauna, rappelling, and panoramic canyon views.",
        longDescription:
          "Explore the canyon on a 1 hour 30 minute hike with local flora and fauna, enjoy a rappelling session, and take in sweeping canyon views. Available in morning and afternoon departures.",
        highlights: [
          "1.5-hour canyon hike",
          "Rappelling experience",
          "Panoramic canyon views",
          "Two daily departures",
        ],
        includes: [...baseIncludes.en, "Rappelling gear"],
      },
      pt: {
        name: "Cânions de Qorihuillca",
        duration: "9:00 – 12:00 / 14:00 – 17:00",
        groupSize: "1–15 pax",
        description:
          "Caminhada de 1 hora e 30 minutos pelo cânion com flora e fauna, rapel e vistas panorâmicas do cânion.",
        longDescription:
          "Você percorrerá o cânion em uma caminhada de 1 hora e 30 minutos, com flora e fauna, e fará rapel, além de apreciar vistas incríveis do cânion. Disponível em dois turnos.",
        highlights: [
          "Caminhada de 1h30 pelo cânion",
          "Prática de rapel",
          "Vistas panorâmicas do cânion",
          "Dois horários disponíveis",
        ],
        includes: [...baseIncludes.pt, "Equipamento de rapel"],
      },
    },
  },
  {
    slug: "deportes-aventura-mantra",
    category: "aventura-naturaleza",
    price: 80,
    image: "https://images.unsplash.com/photo-1533692328991-08159ff19fca?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1533692328991-08159ff19fca?w=800&q=80",
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Deportes de aventura en Mantra",
    translations: {
      es: {
        name: "Deportes de aventura en Mantra",
        duration: "10:00 a. m. – 12:00 p. m. / 2:00 p. m. – 4:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Adrenalina pura con sky bike, puente colgante extremo, columpio extremo, palestra, canopy y 1 km en cuatrimoto.",
        longDescription:
          "Incluye sky bike, puente colgante extremo, columpio extremo, palestra (pared de escalada), canopy y un recorrido de 1 km en cuatrimoto. Disponible en turnos de mañana y tarde.",
        highlights: [
          "Sky bike y canopy",
          "Puente y columpio extremo",
          "Palestra (pared de escalada)",
          "1 km en cuatrimoto",
        ],
        includes: [
          ...baseIncludes.es,
          "Circuito completo de aventura",
        ],
      },
      en: {
        name: "Adventure Sports at Mantra",
        duration: "10:00 a.m. – 12:00 p.m. / 2:00 p.m. – 4:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Pure adrenaline with sky bike, extreme suspension bridge, extreme swing, climbing wall, zipline, and 1 km ATV ride.",
        longDescription:
          "Includes sky bike, extreme suspension bridge, extreme swing, climbing wall, canopy zipline, and a 1 km ATV ride. Available in morning and afternoon sessions.",
        highlights: [
          "Sky bike & canopy zipline",
          "Extreme bridge & swing",
          "Climbing wall",
          "1 km ATV ride",
        ],
        includes: [...baseIncludes.en, "Full adventure circuit"],
      },
      pt: {
        name: "Esportes de Aventura em Mantra",
        duration: "10:00 – 12:00 / 14:00 – 16:00",
        groupSize: "1–15 pax",
        description:
          "Adrenalina pura com sky bike, ponte pênsil extrema, balanço extremo, parede de escalada, tirolesa e 1 km de quadriciclo.",
        longDescription:
          "Inclui sky bike, ponte pênsil extrema, balanço extremo, parede de escalada, tirolesa (canopy) e um percurso de 1 km de quadriciclo.",
        highlights: [
          "Sky bike e tirolesa",
          "Ponte e balanço extremo",
          "Parede de escalada",
          "1 km de quadriciclo",
        ],
        includes: [...baseIncludes.pt, "Circuito completo de aventura"],
      },
    },
  },
  {
    slug: "laguna-esmeralda",
    category: "aventura-naturaleza",
    price: 150,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Laguna Esmeralda",
    translations: {
      es: {
        name: "Laguna Esmeralda",
        duration: "6:00 a. m. a 6:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Disfruta de la flora y fauna, pasea en tabla de paddleboard, navega en bote y camina por la orilla de la laguna.",
        longDescription:
          "Podrás ver la flora y fauna, pasear en tabla de paddleboard, navegar en bote y caminar por la orilla de la laguna.",
        highlights: [
          "Paseo en paddleboard",
          "Navegación en bote",
          "Caminata por la orilla",
          "Flora y fauna local",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Esmeralda Lagoon",
        duration: "6:00 a.m. – 6:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Enjoy local flora and fauna, go paddleboarding, take a boat ride, and walk along the scenic shores of the lagoon.",
        longDescription:
          "Spot local flora and fauna, ride a paddleboard, go boating, and enjoy a relaxing walk along the shoreline of Esmeralda Lagoon.",
        highlights: [
          "Paddleboarding",
          "Boat ride",
          "Lakeshore walk",
          "Local flora & fauna",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Lagoa Esmeralda",
        duration: "6:00 – 18:00",
        groupSize: "1–15 pax",
        description:
          "Desfrute da flora e fauna, passeie de paddleboard, navegue de barco e caminhe pela margem da lagoa.",
        longDescription:
          "Você poderá observar a flora e fauna, passear em prancha de paddleboard, navegar de barco e caminhar pela margem da lagoa.",
        highlights: [
          "Passeio de paddleboard",
          "Navegação de barco",
          "Caminhada pela margem",
          "Flora e fauna locais",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "rio-mantaro-mayocc",
    category: "aventura-naturaleza",
    price: 140,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Río Mantaro – Mayocc",
    translations: {
      es: {
        name: "Río Mantaro – Mayocc",
        duration: "7:00 a. m. a 6:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Disfruta del paisaje del río Mantaro con flora y fauna, además de paddleboard, paseo en bote y natación.",
        longDescription:
          "Disfrutarás del paisaje con flora y fauna. Además podrás hacer paddleboard, pasear en bote y nadar.",
        highlights: [
          "Paisaje del río Mantaro",
          "Paddleboard",
          "Paseo en bote",
          "Natación y flora y fauna",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Mantaro River – Mayocc",
        duration: "7:00 a.m. – 6:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Enjoy the Mantaro River landscape with local flora and fauna, plus paddleboarding, boating, and swimming.",
        longDescription:
          "Take in scenic river landscapes with local flora and fauna, and enjoy paddleboarding, boat rides, and swimming in Mayocc.",
        highlights: [
          "Mantaro River scenery",
          "Paddleboarding",
          "Boat ride",
          "Swimming & wildlife",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Rio Mantaro – Mayocc",
        duration: "7:00 – 18:00",
        groupSize: "1–15 pax",
        description:
          "Aproveite a paisagem do rio Mantaro com flora e fauna, além de paddleboard, passeio de barco e natação.",
        longDescription:
          "Você desfrutará da paisagem com flora e fauna, além de poder praticar paddleboard, passear de barco e nadar.",
        highlights: [
          "Paisagem do rio Mantaro",
          "Paddleboard",
          "Passeio de barco",
          "Natação, flora e fauna",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "ecoturismo-el-chibolo",
    category: "aventura-naturaleza",
    price: 120,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Ecoturismo en El Chibolo",
    translations: {
      es: {
        name: "Ecoturismo en El Chibolo",
        duration: "9:30 a. m. a 4:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Espacio de juegos y diversión al aire libre que incluye el Arco Iris, las Burbujas Flotantes y otras actividades recreativas.",
        longDescription:
          "Es un espacio de juegos y diversión al aire libre. Incluye el Arco Iris, las Burbujas Flotantes y otros juegos.",
        highlights: [
          "El Arco Iris",
          "Burbujas Flotantes",
          "Juegos al aire libre",
          "Diversión en naturaleza",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Ecotourism at El Chibolo",
        duration: "9:30 a.m. – 4:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "An outdoor recreation and fun park featuring the Rainbow attraction, Floating Bubbles, and additional outdoor games.",
        longDescription:
          "An outdoor space for games and fun in nature. Includes the Rainbow attraction, Floating Bubbles, and other recreational activities.",
        highlights: [
          "The Rainbow attraction",
          "Floating Bubbles",
          "Outdoor games",
          "Family-friendly nature",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Ecoturismo em El Chibolo",
        duration: "9:30 – 16:00",
        groupSize: "1–15 pax",
        description:
          "Espaço de jogos e diversão ao ar livre que inclui o Arco-Íris, as Bolhas Flutuantes e outras atividades.",
        longDescription:
          "É um espaço de jogos e diversão ao ar livre. Inclui o Arco-Íris, as Bolhas Flutuantes e outros jogos.",
        highlights: [
          "O Arco-Íris",
          "Bolhas Flutuantes",
          "Jogos ao ar livre",
          "Diversão na natureza",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // AGUAS TERMALES
  // ========================
  {
    slug: "aguas-termales-colpa",
    category: "aguas-termales",
    price: 55,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Aguas termales de Colpa",
    translations: {
      es: {
        name: "Aguas termales de Colpa",
        duration: "9:30 a. m. a 3:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Trekking de 10 minutos con flora y fauna hasta una catarata y un cañón con pozas turquesas, más ingreso a la piscina termal.",
        longDescription:
          "Harás un trekking de 10 minutos con flora y fauna hasta una catarata y un cañón con pozas turquesas. Incluye el ingreso a la piscina termal.",
        highlights: [
          "Trekking de 10 minutos",
          "Catarata y cañón turquesa",
          "Ingreso a piscina termal",
          "Flora y fauna",
        ],
        includes: [...baseIncludes.es, "Ingreso a la piscina termal"],
      },
      en: {
        name: "Colpa Hot Springs",
        duration: "9:30 a.m. – 3:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 10-minute trek through flora and fauna to a waterfall and canyon with turquoise pools, plus entry to the thermal pool.",
        longDescription:
          "Enjoy a 10-minute trek surrounded by flora and fauna to a waterfall and a canyon with turquoise pools. Includes admission to the thermal pool.",
        highlights: [
          "10-minute trek",
          "Waterfall & turquoise canyon",
          "Thermal pool admission",
          "Flora & fauna",
        ],
        includes: [...baseIncludes.en, "Thermal pool admission"],
      },
      pt: {
        name: "Águas Termais de Colpa",
        duration: "9:30 – 15:00",
        groupSize: "1–15 pax",
        description:
          "Trekking de 10 minutos com flora e fauna até uma catarata e cânion com poços turquesas, mais entrada na piscina termal.",
        longDescription:
          "Você fará um trekking de 10 minutos com flora e fauna até uma catarata e um cânion com poços turquesas. Inclui a entrada na piscina termal.",
        highlights: [
          "Trekking de 10 minutos",
          "Catarata e cânion turquesa",
          "Entrada na piscina termal",
          "Flora e fauna",
        ],
        includes: [...baseIncludes.pt, "Entrada na piscina termal"],
      },
    },
  },
  {
    slug: "aguas-termales-cobriza",
    category: "aguas-termales",
    price: 150,
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Aguas termales de Cobriza",
    translations: {
      es: {
        name: "Aguas termales de Cobriza",
        duration: "4:00 a. m. a 8:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Viaje escénico de unas 5 horas observando flora y fauna hasta las relajantes aguas termomedicinales de Cobriza.",
        longDescription:
          "Es un viaje de unas 5 horas hasta las aguas termomedicinales de Cobriza. En el camino verás flora y fauna.",
        highlights: [
          "Aguas termomedicinales de Cobriza",
          "Ruta panorámica de ~5 horas",
          "Observación de flora y fauna",
          "Jornada de relajación total",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Cobriza Hot Springs",
        duration: "4:00 a.m. – 8:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A scenic 5-hour journey with flora and fauna along the way to the therapeutic thermal waters of Cobriza.",
        longDescription:
          "A roughly 5-hour scenic trip to the thermo-medicinal waters of Cobriza, with opportunities to appreciate regional flora and fauna along the route.",
        highlights: [
          "Cobriza thermo-medicinal waters",
          "~5-hour scenic drive",
          "Flora & fauna along the route",
          "Full-day relaxation",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Águas Termais de Cobriza",
        duration: "4:00 – 20:00",
        groupSize: "1–15 pax",
        description:
          "Viagem panorâmica de cerca de 5 horas observando flora e fauna até as águas termomedicinais de Cobriza.",
        longDescription:
          "É uma viagem de cerca de 5 horas até as águas termomedicinais de Cobriza. No caminho você verá flora e fauna.",
        highlights: [
          "Águas termomedicinais de Cobriza",
          "Rota panorâmica de ~5 horas",
          "Observação de flora e fauna",
          "Dia inteiro de relaxamento",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // HISTORIA Y CULTURA
  // ========================
  {
    slug: "vilcashuaman",
    category: "historia-cultura",
    price: 70,
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cultura Inca – Vilcashuamán",
    translations: {
      es: {
        name: "Cultura Inca – Vilcashuamán",
        duration: "8:00 a. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Observa las Puyas de Raimondi, visita el complejo Intiwatana, la laguna de Pumacocha y la ciudadela inca de Vilcashuamán.",
        longDescription:
          "Verás las Puyas de Raimondi y visitarás el complejo Intiwatana y la laguna de Pumacocha. En la ciudadela de Vilcashuamán conocerás los Baños del Inca, el torreón y otros atractivos.",
        highlights: [
          "Puyas de Raimondi",
          "Complejo Intiwatana y laguna Pumacocha",
          "Ciudadela de Vilcashuamán",
          "Baños del Inca y torreón",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Inca Culture – Vilcashuamán",
        duration: "8:00 a.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "See the Puyas de Raimondi, visit the Intiwatana complex and Pumacocha Lagoon, and explore the Inca citadel of Vilcashuamán.",
        longDescription:
          "See the Puyas de Raimondi and visit the Intiwatana complex and Pumacocha Lagoon. In the citadel of Vilcashuamán you will explore the Inca Baths, the watchtower, and other landmarks.",
        highlights: [
          "Puyas de Raimondi",
          "Intiwatana & Pumacocha Lagoon",
          "Vilcashuamán Citadel",
          "Inca Baths & Watchtower",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cultura Inca – Vilcashuamán",
        duration: "8:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Veja as Puyas de Raimondi, visite o complexo Intiwatana, a lagoa de Pumacocha e a cidadela inca de Vilcashuamán.",
        longDescription:
          "Você verá as Puyas de Raimondi e visitará o complexo Intiwatana e a lagoa de Pumacocha. Na cidadela de Vilcashuamán conhecerá os Banhos do Inca, o torreão e outros atrativos.",
        highlights: [
          "Puyas de Raimondi",
          "Complexo Intiwatana e lagoa Pumacocha",
          "Cidadela de Vilcashuamán",
          "Banhos do Inca e torreão",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "wari-quinua-pampa",
    category: "historia-cultura",
    price: 50,
    image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cultura Wari y Quinua",
    translations: {
      es: {
        name: "Cultura Wari y Quinua",
        duration: "9:30 a. m. a 4:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Recorre el Complejo Arqueológico Wari y su museo de sitio, el pueblo artesanal de Quinua y el Santuario Histórico de la Pampa de Ayacucho.",
        longDescription:
          "Incluye el Complejo Arqueológico Wari y su museo de sitio. Luego visitarás el pueblo de Quinua, con sus artesanías, y el Santuario Histórico de la Pampa de Ayacucho. Opcionalmente puedes conocer el pantano de Sherk.",
        highlights: [
          "Complejo Arqueológico Wari y museo",
          "Pueblo artesanal de Quinua",
          "Santuario Histórico Pampa de Ayacucho",
          "Pantano de Sherk (opcional)",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Wari Culture & Quinua",
        duration: "9:30 a.m. – 4:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Explore the Wari Archaeological Complex and site museum, the artisan town of Quinua, and the Historic Sanctuary of Pampa de Ayacucho.",
        longDescription:
          "Includes the Wari Archaeological Complex and its site museum. Next, visit the town of Quinua with its traditional crafts and the Historic Sanctuary of Pampa de Ayacucho. Optionally, visit the Sherk wetland.",
        highlights: [
          "Wari Complex & site museum",
          "Quinua artisan town",
          "Pampa de Ayacucho Sanctuary",
          "Sherk Wetland (optional)",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Cultura Wari e Quinua",
        duration: "9:30 – 16:00",
        groupSize: "1–15 pax",
        description:
          "Conheça o Complexo Arqueológico Wari e seu museu, o povoado artesanal de Quinua e o Santuário Histórico da Pampa de Ayacucho.",
        longDescription:
          "Inclui o Complexo Arqueológico Wari e seu museu de sítio. Depois você visitará o povoado de Quinua, com seu artesanato, e o Santuário Histórico da Pampa de Ayacucho. Opcionalmente poderá conhecer o pântano de Sherk.",
        highlights: [
          "Complexo Arqueológico Wari e museu",
          "Povoado artesanal de Quinua",
          "Santuário Histórico Pampa de Ayacucho",
          "Pântano de Sherk (opcional)",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "pikimachay-y-huanta",
    category: "historia-cultura",
    price: 60,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Cueva de Pikimachay y Huanta",
    translations: {
      es: {
        name: "Cueva de Pikimachay y Huanta",
        duration: "9:30 a. m. a 5:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Caminata de 45 minutos a la cueva de Pikimachay, puente colonial Ayawarcuna, city tour por Huanta y catarata de Ocochaca.",
        longDescription:
          "Después de una caminata de 45 minutos llegarás a la cueva de Pikimachay. El recorrido sigue con el puente colonial Ayawarcuna, un city tour por Huanta y la catarata de Ocochaca.",
        highlights: [
          "Cueva de Pikimachay (caminata 45 min)",
          "Puente colonial Ayawarcuna",
          "City tour por Huanta",
          "Catarata de Ocochaca",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Pikimachay Cave & Huanta",
        duration: "9:30 a.m. – 5:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "A 45-minute hike to Pikimachay Cave, the colonial Ayawarcuna bridge, a Huanta city tour, and Ocochaca Waterfall.",
        longDescription:
          "After a 45-minute hike you will reach Pikimachay Cave. The route continues with the colonial Ayawarcuna bridge, a city tour of Huanta, and Ocochaca Waterfall.",
        highlights: [
          "Pikimachay Cave (45-min hike)",
          "Colonial Ayawarcuna Bridge",
          "Huanta City Tour",
          "Ocochaca Waterfall",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Caverna de Pikimachay e Huanta",
        duration: "9:30 – 17:00",
        groupSize: "1–15 pax",
        description:
          "Caminhada de 45 minutos até a caverna de Pikimachay, ponte colonial Ayawarcuna, city tour por Huanta e catarata de Ocochaca.",
        longDescription:
          "Após uma caminhada de 45 minutos, você chegará à caverna de Pikimachay. O passeio continua pela ponte colonial Ayawarcuna, um city tour por Huanta e a catarata de Ocochaca.",
        highlights: [
          "Caverna de Pikimachay (caminhada 45 min)",
          "Ponte colonial Ayawarcuna",
          "City tour por Huanta",
          "Catarata de Ocochaca",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // CITY TOURS
  // ========================
  {
    slug: "city-tour-ayacucho",
    category: "city-tours",
    price: 35,
    image: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&q=80",
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el City Tour Ayacucho",
    translations: {
      es: {
        name: "City Tour Ayacucho",
        duration: "4:00 p. m. a 7:00 p. m.",
        groupSize: "1–15 pax",
        description:
          "Recorre la Plaza de Armas, fachada de la Catedral, casona con museo, barrio artesanal y termina en el mirador de Acuchimay.",
        longDescription:
          "Recorrerás la Plaza de Armas y la fachada de la Catedral. También visitarás una casona con museo y el barrio artesanal. Terminarás en el mirador de Acuchimay.",
        highlights: [
          "Plaza de Armas y Catedral",
          "Casona con museo",
          "Barrio artesanal",
          "Mirador de Acuchimay",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Ayacucho City Tour",
        duration: "4:00 p.m. – 7:00 p.m.",
        groupSize: "1–15 pax",
        description:
          "Walk through the Main Square, Cathedral facade, a historic mansion museum, the artisan quarter, and Acuchimay Viewpoint.",
        longDescription:
          "Tour the Main Square and the Cathedral facade, visit a colonial mansion with a museum and the artisan neighborhood, and finish at the Acuchimay Viewpoint.",
        highlights: [
          "Main Square & Cathedral",
          "Historic mansion museum",
          "Artisan neighborhood",
          "Acuchimay Viewpoint",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "City Tour Ayacucho",
        duration: "16:00 – 19:00",
        groupSize: "1–15 pax",
        description:
          "Percorra a Praça de Armas, a fachada da Catedral, um casarão com museu, o bairro artesanal e o mirante de Acuchimay.",
        longDescription:
          "Você percorrerá a Praça de Armas e a fachada da Catedral. Também visitará um casarão com museu e o bairro artesanal, terminando no mirante de Acuchimay.",
        highlights: [
          "Praça de Armas e Catedral",
          "Casarão com museu",
          "Bairro artesanal",
          "Mirante de Acuchimay",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },
  {
    slug: "tour-nocturno-intiwarkuna",
    category: "city-tours",
    price: 40,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
      "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el Tour nocturno Intiwarkuna",
    translations: {
      es: {
        name: "Tour nocturno Intiwarkuna",
        duration: "7:30 p. m. a 9:30 p. m.",
        groupSize: "1–15 pax",
        description:
          "Vista nocturna de Ayacucho recorriendo todo el circuito temático de Intiwarkuna, con opción adicional de piqueos y tragos.",
        longDescription:
          "Es una vista nocturna de Ayacucho. Recorrerás todo el circuito de Intiwarkuna y sus distintas temáticas. Como adicional, puedes pedir piqueos y tragos.",
        highlights: [
          "Vista nocturna de Ayacucho",
          "Circuito completo de Intiwarkuna",
          "Espacios temáticos",
          "Piqueos y tragos (adicional)",
        ],
        includes: [...baseIncludes.es],
      },
      en: {
        name: "Intiwarkuna Night Tour",
        duration: "7:30 p.m. – 9:30 p.m.",
        groupSize: "1–15 pax",
        description:
          "Nighttime view of Ayacucho across the full Intiwarkuna themed circuit, with optional snacks and drinks available.",
        longDescription:
          "Enjoy a panoramic night view of Ayacucho while touring the entire Intiwarkuna circuit and its themed areas. Snacks and drinks are available as an optional add-on.",
        highlights: [
          "Night view of Ayacucho",
          "Full Intiwarkuna circuit",
          "Themed viewpoints",
          "Snacks & drinks (optional add-on)",
        ],
        includes: [...baseIncludes.en],
      },
      pt: {
        name: "Tour Noturno Intiwarkuna",
        duration: "19:30 – 21:30",
        groupSize: "1–15 pax",
        description:
          "Vista noturna de Ayacucho percorrendo todo o circuito temático de Intiwarkuna, com opção adicional de petiscos e drinks.",
        longDescription:
          "É uma vista noturna de Ayacucho. Você percorrerá todo o circuito de Intiwarkuna e suas diferentes temáticas. Como adicional, pode pedir petiscos e drinks.",
        highlights: [
          "Vista noturna de Ayacucho",
          "Circuito completo de Intiwarkuna",
          "Áreas temáticas",
          "Petiscos e drinks (adicional)",
        ],
        includes: [...baseIncludes.pt],
      },
    },
  },

  // ========================
  // TOUR DE 2 DÍAS
  // ========================
  {
    slug: "casa-de-los-pitufos-pampachiri",
    category: "tour-2-dias",
    price: 300,
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    ],
    whatsappMsg: "Hola, me interesa el tour Casa de los Pitufos – Pampachiri (2 días)",
    translations: {
      es: {
        name: "Casa de los Pitufos – Pampachiri (2 días)",
        duration: "2 días (6:00 a. m. a 8:30 p. m.)",
        groupSize: "1–15 pax",
        description:
          "Visita el Complejo Arqueológico de Sondor, la laguna de Pacucha, el Bosque de Piedras de Pampachiri y la Casa de los Pitufos. Incluye pernocte.",
        longDescription:
          "Visitarás el Complejo Arqueológico de Sondor y la laguna de Pacucha. Luego conocerás el Bosque de Piedras de Pampachiri y la Casa de los Pitufos. Incluye pernocte en Pampachiri.",
        highlights: [
          "Complejo Arqueológico de Sondor",
          "Laguna de Pacucha",
          "Bosque de Piedras de Pampachiri",
          "Casa de los Pitufos + pernocte",
        ],
        includes: [...baseIncludes.es, "Pernocte en Pampachiri"],
      },
      en: {
        name: "Smurf Houses – Pampachiri (2 Days)",
        duration: "2 days (6:00 a.m. – 8:30 p.m.)",
        groupSize: "1–15 pax",
        description:
          "Visit the Sondor Archaeological Complex, Pacucha Lagoon, the Pampachiri Stone Forest, and the Smurf Houses. Overnight stay included.",
        longDescription:
          "Visit the Sondor Archaeological Complex and Pacucha Lagoon. Then explore the Pampachiri Stone Forest and the iconic Smurf Houses. Includes overnight accommodation in Pampachiri.",
        highlights: [
          "Sondor Archaeological Complex",
          "Pacucha Lagoon",
          "Pampachiri Stone Forest",
          "Smurf Houses + overnight stay",
        ],
        includes: [...baseIncludes.en, "Overnight stay in Pampachiri"],
      },
      pt: {
        name: "Casa dos Smurfs – Pampachiri (2 dias)",
        duration: "2 dias (6:00 – 20:30)",
        groupSize: "1–15 pax",
        description:
          "Visite o Complexo Arqueológico de Sondor, a lagoa de Pacucha, a Floresta de Pedras de Pampachiri e a Casa dos Smurfs. Inclui pernoite.",
        longDescription:
          "Você visitará o Complexo Arqueológico de Sondor e a lagoa de Pacucha. Em seguida conhecerá a Floresta de Pedras de Pampachiri e a Casa dos Smurfs. Inclui pernoite em Pampachiri.",
        highlights: [
          "Complexo Arqueológico de Sondor",
          "Lagoa de Pacucha",
          "Floresta de Pedras de Pampachiri",
          "Casa dos Smurfs + pernoite",
        ],
        includes: [...baseIncludes.pt, "Pernoite em Pampachiri"],
      },
    },
  },
]

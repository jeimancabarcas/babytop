import { Pack, SizeInfo, Review, FAQItem } from "./types";

export const PACKS: Pack[] = [
  {
    id: 1,
    name: "Cero Distracciones - Unitario",
    description: "1 Body de la Selección Colombia",
    price: 70000,
    oldPrice: 80000,
    badge: "ENVÍO GRATIS",
    rawPriceLabel: "Ahorra $10,000 • Envío GRATIS • Pago Contraentrega",
    shippingCost: 0,
    itemsCount: 1,
  },
  {
    id: 2,
    name: "Dupla Mundialista - Combo Favorito",
    description: "2 Bodys (¡Úsalos en cada partido o ten uno de repuesto!)",
    price: 120000,
    oldPrice: 160000,
    badge: "ENVÍO GRATIS + MÁS VENDIDO",
    rawPriceLabel: "Ahorra $40,000 ($60,000 c/u) • Envío GRATIS • Pago Contraentrega",
    shippingCost: 0,
    itemsCount: 2,
  },
  {
    id: 3,
    name: "Tricolor Familiar - Súper Ahorro",
    description: "3 Bodys de la Selección (¡Cámbialos y ten variedad!)",
    price: 165000,
    oldPrice: 240000,
    badge: "ENVÍO GRATIS",
    rawPriceLabel: "Ahorra $75,000 ($55,000 c/u) • Envío GRATIS • Pago Contraentrega",
    shippingCost: 0,
    itemsCount: 3,
  },
];

export const SIZES: SizeInfo[] = [
  { label: "0-3 Meses", age: "0 - 3 meses", weightRange: "3.0 - 5.5 kg", heightRange: "50 - 60 cm" },
  { label: "3-6 Meses", age: "3 - 6 meses", weightRange: "5.5 - 7.5 kg", heightRange: "60 - 67 cm" },
  { label: "6-9 Meses", age: "6 - 9 meses", weightRange: "7.5 - 9.2 kg", heightRange: "67 - 72 cm" },
  { label: "9-12 Meses", age: "9 - 12 meses", weightRange: "9.2 - 11.0 kg", heightRange: "72 - 78 cm" },
  { label: "12-18 Meses", age: "12 - 18 meses", weightRange: "11.0 - 12.5 kg", heightRange: "78 - 84 cm" },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "¿Cómo funciona el Pago Contra Entrega?",
    answer: "¡Es muy fácil y seguro! Haces tu pedido completando tus datos en el formulario y pagas en la puerta de tu casa cuando la transportadora (Coordinadora, Servientrega o Envía) te entregue el paquete. No debes pagar nada por adelantado.",
  },
  {
    question: "¿Cuánto demora en llegar mi pedido?",
    answer: "Los envíos a ciudades principales como Bogotá, Medellín, Cali o Barranquilla toman de 2 a 4 días hábiles. Para otros municipios de Colombia, demora de 3 a 6 días hábiles.",
  },
  {
    question: "¿Cuál es el costo del transporte?",
    answer: "¡El envío es 100% GRATIS para todos nuestros paquetes a nivel nacional! Ya sea que lleves un solo body o un combo, no tienes que pagar absolutamente nada por el transporte o flete.",
  },
  {
    question: "¿De qué material es el body de la Selección?",
    answer: "Es 100% algodón suave de primera calidad. Protege la piel delicada de los bebés, evita las alergias (tela hipoalergénica) y es súper elástico para permitir que tu campeón juegue, gatee y se mueva sin molestias.",
  },
  {
    question: "¿Viene con broches para pañal?",
    answer: "Sí, incorpora 3 broches metálicos a presión muy reforzados en la parte inferior para que el cambio de pañal sea sumamente rápido y cómodo, además de costuras elásticas en el área del cuello (cuello americano) para meterlo fácilmente.",
  },
  {
    question: "¿Ofrecen garantías si no le queda o sale con problemas?",
    answer: "¡Por supuesto! Tu compra está 100% protegida. Tienes garantía de 10 días por producto incompleto, mal funcionamiento, producto roto en el viaje o producto diferente al solicitado.",
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Yeimy Paola Calderón",
    location: "Bogotá, DC",
    rating: 5,
    comment: "¡Excelente calidad! El algodón es súper suave al tacto y no acalora para nada al bebé. Mi hijo de 4 meses se vio hermoso para el partido contra Argentina. Los botones son bien resistentes.",
    date: "Hace 2 días",
    avatarColor: "bg-amber-400 text-amber-950",
    verified: true,
    sizeBought: "3-6 Meses",
  },
  {
    id: "r2",
    author: "Andrés Felipe Mesa",
    location: "Medellín, ANT",
    rating: 5,
    comment: "Llegó super rápido, lo pedí el martes contra entrega y el jueves ya lo tenía en Envigado. El color amarillo es vivo e idéntico a las fotos. Ya lo lavé tres veces y sigue intacto.",
    date: "Hace 5 días",
    avatarColor: "bg-blue-600 text-white",
    verified: true,
    sizeBought: "6-9 Meses",
  },
  {
    id: "r3",
    author: "María Camila Ortiz",
    location: "Cali, VAC",
    rating: 5,
    comment: "Pedí el combo de 3 bodys para regalar a mis sobrinos. Llegaron rápido y el diseño es precioso, excelente calidad del algodón. Excelente atención de la tienda, me chatearon por el estado del despacho.",
    date: "Hace 1 semana",
    avatarColor: "bg-red-600 text-white",
    verified: true,
    sizeBought: "9-12 Meses",
  },
  {
    id: "r4",
    author: "Carlos Arturo Hoyos",
    location: "Barranquilla, ATL",
    rating: 5,
    comment: "Perfecto para el calor de Barranquilla porque el algodón es bien fresquito. Se lo puse a mi nieta y es sumamente cómodo para gatear. El envío gratis de la oferta es buenísimo.",
    date: "Hace 1 semana",
    avatarColor: "bg-amber-500 text-amber-950",
    verified: true,
    sizeBought: "12-18 Meses",
  },
  {
    id: "r5",
    author: "Manuela Restrepo",
    location: "Manizales, CAL",
    rating: 4,
    comment: "Súper lindo, las costuras vienen pulidas y se estira bien en la cabecita para ponerlo. Mi bebé pesa 8.5 kg y la talla 6-9 meses le quedó justa pero cómoda. Si está muy gordito, sugiero pedir una talla más.",
    date: "Hace 2 semanas",
    avatarColor: "bg-teal-500 text-white",
    verified: true,
    sizeBought: "6-9 Meses",
  }
];

export const COLOMBIAN_TERRITORI: { department: string; cities: string[] }[] = [
  {
    department: "Bogotá D.C.",
    cities: ["Bogotá D.C."],
  },
  {
    department: "Antioquia",
    cities: ["Medellín", "Envigado", "Sabaneta", "Itagüí", "Bello", "Rionegro", "Apartadó", "Caucasia", "Copacabana", "La Estrella", "Marinilla"],
  },
  {
    department: "Valle del Cauca",
    cities: ["Cali", "Palmira", "Buga", "Tuluá", "Cartago", "Jamundí", "Yumbo", "Buenaventura", "Florida"],
  },
  {
    department: "Atlántico",
    cities: ["Barranquilla", "Soledad", "Malambo", "Sabanalarga", "Puerto Colombia", "Galapa"],
  },
  {
    department: "Santander",
    cities: ["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta", "Barrancabermeja", "San Gil", "Socorro"],
  },
  {
    department: "Cundinamarca",
    cities: ["Soacha", "Chía", "Zipaquirá", "Facatativá", "Fusagasugá", "Madrid", "Funza", "Mosquera", "Cajicá", "Girardot"],
  },
  {
    department: "Bolívar",
    cities: ["Cartagena de Indias", "Magangué", "Turbaco", "Arjona", "El Carmen de Bolívar"],
  },
  {
    department: "Risaralda",
    cities: ["Pereira", "Dosquebradas", "Santa Rosa de Cabal", "La Virginia"],
  },
  {
    department: "Caldas",
    cities: ["Manizales", "Villamaría", "Chinchiná", "La Dorada", "Riosucio"],
  },
  {
    department: "Quindío",
    cities: ["Armenia", "Calarcá", "Tebaida", "Montenegro", "Quimbaya"],
  },
  {
    department: "Norte de Santander",
    cities: ["Cúcuta", "Villa del Rosario", "Los Patios", "Ocaña", "Pamplona"],
  },
  {
    department: "Tolima",
    cities: ["Ibagué", "Espinal", "Melgar", "Mariquita", "Líbano"],
  },
  {
    department: "Huila",
    cities: ["Neiva", "Pitalito", "Garzón", "La Plata"],
  },
  {
    department: "Córdoba",
    cities: ["Montería", "Cereté", "Sahagún", "Lorica", "Montelíbano"],
  },
  {
    department: "Magdalena",
    cities: ["Santa Marta", "Ciénaga", "Fundación", "El Banco"],
  },
  {
    department: "Meta",
    cities: ["Villavicencio", "Acacías", "Granada", "Puerto López"],
  },
  {
    department: "Cesar",
    cities: ["Valledupar", "Aguachica", "Agustín Codazzi", "Bosconia"],
  },
  {
    department: "Nariño",
    cities: ["Pasto", "Ipiales", "Tumaco", "Túquerres"],
  },
  {
    department: "Sucre",
    cities: ["Sincelejo", "Corozal", "San Marcos", "Sampués"]
  }
];

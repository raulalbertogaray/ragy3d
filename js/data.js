// ===== RAGY 3D — catálogo de productos =====
// Podés editar, agregar o quitar productos acá. El ícono es un id de forma (ver icons() en cart.js).

const PRODUCTS = [
  {
    id: "p1",
    name: "Soporte para celular",
    category: "Hogar",
    material: "PLA",
    price: 6500,
    icon: "phone",
    desc: "Soporte ajustable de escritorio, ideal para videollamadas."
  },
  {
    id: "p2",
    name: "Maceta geométrica",
    category: "Hogar",
    material: "ABS",
    price: 7200,
    icon: "pot",
    desc: "Diseño facetado de bajo poligonaje, con plato incluido."
  },
  {
    id: "p3",
    name: "Figura coleccionable",
    category: "Figuras",
    material: "PLA",
    price: 12900,
    icon: "figure",
    desc: "Alta definición, ideal para vitrina o regalo."
  },
  {
    id: "p4",
    name: "Llavero personalizado",
    category: "Accesorios",
    material: "TPU",
    price: 2800,
    icon: "keychain",
    desc: "Flexible y resistente. Nombre, logo o diseño a elección."
  },
  {
    id: "p5",
    name: "Organizador de escritorio",
    category: "Oficina",
    material: "PLA",
    price: 9800,
    icon: "organizer",
    desc: "Compartimentos para lapiceras, clips y notas."
  },
  {
    id: "p6",
    name: "Lámpara LED modular",
    category: "Hogar",
    material: "PLA",
    price: 15400,
    icon: "lamp",
    desc: "Estructura geométrica translúcida, apta para tira LED."
  },
  {
    id: "p7",
    name: "Engranaje decorativo",
    category: "Decoración",
    material: "ABS",
    price: 5200,
    icon: "gear",
    desc: "Set de engranajes funcionales para pared steampunk."
  },
  {
    id: "p8",
    name: "Prototipo a medida",
    category: "A pedido",
    material: "A elección",
    price: 0,
    icon: "custom",
    desc: "Enviá tu diseño (STL) o idea y cotizamos a medida."
  },
  {
    id: "p9",
    name: "Imagen del cliente",
    category: "A pedido",
    material: "A elección",
    price: 0,
    icon: "image",
    desc: "Imprimimos tu propia imagen o diseño (enviánosla por el medio que elijas: WhatsApp, email o la red que prefieras)."
  },
];

const CATEGORIES = ["Todos", ...new Set(PRODUCTS.map(p => p.category))];

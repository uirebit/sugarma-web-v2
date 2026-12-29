// Cabeceras de cada sección y listas cortas de la página.
export const CABECERAS = {
  quienes: {
    antetitulo: 'Quiénes somos',
    titulo: 'Más de cuatro décadas siendo el eslabón que no se rompe.',
    texto: 'Nacimos en 1983 para hacer que cada semilla llegue donde debe, cuando debe y en las condiciones adecuadas.',
    ambar: true,
  },
  servicios: {
    antetitulo: 'Servicios',
    titulo: 'Una gestión integral, desde el almacén hasta el destino',
    texto: 'Cubrimos las fases esenciales de la operativa para que cada campaña avance con seguridad, continuidad y control.',
  },
  casos: {
    antetitulo: 'Nuestra respuesta ante cada reto',
    titulo: 'Problemas reales. Soluciones concretas.',
    texto: 'Estos escenarios explican cómo organizamos la respuesta operativa, sin atribuir resultados o métricas que todavía no estén acreditados.',
  },
  calidad: {
    antetitulo: 'Calidad ISO 9001',
    titulo: 'Calidad que se demuestra en cada proceso',
    texto: 'Nuestro sistema de gestión de la calidad certificado refleja el compromiso con el control de la operativa, la satisfacción del cliente y la mejora continua.',
  },
  soporte: {
    antetitulo: 'Soporte',
    titulo: 'Tu pedido, atendido en todo momento',
    texto: 'Respondemos a consultas sobre pedidos, entregas, devoluciones e incidencias con atención directa.',
    ambar: true,
  },
  contacto: {
    antetitulo: 'Contacto',
    titulo: 'Hablemos de tu operativa',
    texto: 'Si necesitas información sobre un pedido, una entrega o nuestros servicios, envíanos tu consulta y la estudiaremos.',
  },
};

export const PORTADA_DATOS = [
  { dato: 'Desde 1983', texto: 'Más de cuatro décadas de experiencia' },
  { dato: 'ISO 9001', texto: 'Sistema de gestión de la calidad' },
  { dato: 'Trazabilidad', texto: 'En cada operación' },
];

export const ALIANZA_DATOS = [
  { dato: 'Experiencia', texto: 'Conocimiento operativo especializado' },
  { dato: 'Continuidad', texto: 'La misma dedicación durante la transición' },
  { dato: 'Compromiso', texto: 'Calidad, trazabilidad y servicio' },
];

export const PASOS_CONTACTO = [
  { n: '01', titulo: 'Pedidos y entregas', texto: 'Indica el número de pedido o albarán.' },
  { n: '02', titulo: 'Incidencias y devoluciones', texto: 'Describe el producto afectado y qué ha ocurrido.' },
  { n: '03', titulo: 'Servicios', texto: 'Cuéntanos el destino, los requisitos de acceso y la necesidad operativa.' },
];

export const PIE = [
  {
    titulo: 'Quiénes somos',
    enlaces: [
      { label: 'Misión y valores', href: '/#mision' },
      { label: 'Historia y equipo', href: '/#historia' },
      { label: 'Pioneer, próximamente Vylor', href: '/#alianza' },
      { label: 'Calidad ISO 9001', href: '/#calidad' },
    ],
  },
  {
    titulo: 'Servicios',
    enlaces: [
      { label: 'Almacenamiento', href: '/#almacenamiento' },
      { label: 'Logística y distribución', href: '/#logistica' },
      { label: 'Gestión de incidencias', href: '/#incidencias' },
      { label: 'Fincas especiales', href: '/#fincas' },
    ],
  },
  {
    titulo: 'Soporte',
    enlaces: [
      { label: 'Preguntas frecuentes', href: '/#faqs' },
      { label: 'Formulario de contacto', href: '/#contacto' },
      { label: 'Seguimiento de pedidos', href: '/#seguimiento' },
      { label: 'Atención directa', href: '/#atencion-directa' },
    ],
  },
];

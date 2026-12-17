/* global React, ReactDOM */
const {
  useState,
  useEffect,
  useRef
} = React;

// =====================================================================
// Marker for unverified data — flagged "por confirmar" so the client
// knows exactly which figures/dates/claims need real data. Toggle via Tweaks.
// =====================================================================
function M({
  children,
  note = 'por confirmar'
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "marker",
    "data-note": note
  }, children, /*#__PURE__*/React.createElement("i", {
    className: "marker-flag"
  }, note));
}

// =====================================================================
// Information architecture (mirrors the client sitemap)
// =====================================================================
const NAV = [{
  label: 'Quiénes somos',
  href: '#quienes',
  children: [{
    label: 'Misión y valores',
    href: '#mision'
  }, {
    label: 'Historia y equipo',
    href: '#historia'
  }, {
    label: 'Alianza Pioneer-Vylor',
    href: '#alianza'
  }, {
    label: 'Calidad ISO 9001',
    href: '#calidad'
  }]
}, {
  label: 'Servicios',
  href: '#servicios',
  children: [{
    label: 'Almacenamiento',
    href: '#almacenamiento'
  }, {
    label: 'Logística y distribución',
    href: '#logistica'
  }, {
    label: 'Gestión de incidencias',
    href: '#incidencias'
  }, {
    label: 'Fincas especiales',
    href: '#fincas'
  }]
}, {
  label: 'Casos reales',
  href: '#casos',
  children: [{
    label: 'Optimización de cargas',
    href: '#caso-cargas'
  }, {
    label: 'Gestión de fincas restringidas',
    href: '#caso-fincas'
  }, {
    label: 'Incidencias y devoluciones',
    href: '#caso-incidencias'
  }]
}, {
  label: 'Soporte',
  href: '#soporte',
  children: [{
    label: 'Preguntas frecuentes',
    href: '#faqs'
  }, {
    label: 'Formulario de contacto',
    href: '#contacto'
  }, {
    label: 'Seguimiento de pedidos',
    href: '#seguimiento'
  }, {
    label: 'Atención directa',
    href: '#atencion-directa'
  }]
}];
const VALUES = [{
  n: '01',
  t: 'Precisión operativa',
  d: 'Cada movimiento se registra y cada lote mantiene su identidad desde la recepción hasta la entrega.'
}, {
  n: '02',
  t: 'Fiabilidad',
  d: 'Coordinamos cada operación para que el producto llegue correctamente y dentro del plazo previsto.'
}, {
  n: '03',
  t: 'Cercanía',
  d: 'Ofrecemos atención directa y una comunicación ágil para dar una respuesta concreta.'
}, {
  n: '04',
  t: 'Adaptabilidad',
  d: 'Gestionamos urgencias, cambios, incidencias y entregas con condiciones especiales de acceso.'
}, {
  n: '05',
  t: 'Mejora continua',
  d: 'Analizamos procesos e incidencias para reducir errores y anticiparnos a cada campaña.'
}];
const HISTORIA = [{
  year: '1983',
  title: 'Nace Sugarma',
  body: 'Comenzamos nuestra actividad vinculados al almacenamiento y la distribución para el sector agrícola.'
}, {
  year: 'Evolución',
  title: 'Especialización y crecimiento',
  body: 'Ampliamos nuestra capacidad operativa y desarrollamos procedimientos específicos para la gestión y distribución de semillas.'
}, {
  year: 'Pioneer',
  title: 'Colaboración con Pioneer',
  body: 'Consolidamos nuestro trabajo para Pioneer, integrando experiencia logística con las exigencias de una marca de referencia.'
}, {
  year: 'Calidad',
  title: 'Certificación ISO 9001',
  body: 'Nuestro sistema de gestión de la calidad obtiene la certificación ISO 9001, orientada al control de procesos y la mejora continua.'
}, {
  year: 'Vylor',
  title: 'Una nueva etapa',
  body: 'Nos preparamos para acompañar la evolución de Pioneer hacia su nueva denominación, manteniendo la misma especialización y calidad de servicio.',
  confirm: true
}];
const SERVICIOS = [{
  id: 'almacenamiento',
  label: 'Almacenamiento',
  desc: 'Gestionamos la recepción, ubicación, conservación y preparación del producto con procedimientos orientados a preservar su calidad.',
  points: ['Identificación y control de lotes', 'Gestión y rotación de existencias', 'Preparación de pedidos y trazabilidad'],
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 21V9l9-6 9 6v12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 21h18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 21v-6h6v6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 12h6"
  }))
}, {
  id: 'logistica',
  label: 'Logística y distribución',
  desc: 'Coordinamos el transporte desde el almacén hasta cada punto de entrega según las necesidades del pedido y la campaña.',
  points: ['Planificación de rutas y entregas', 'Coordinación con transportistas', 'Seguimiento y confirmación de entrega'],
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "6",
    width: "14",
    height: "11",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 9h4l3 4v4h-7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "2"
  }))
}, {
  id: 'incidencias',
  label: 'Gestión de incidencias',
  desc: 'Actuamos ante errores de pedido, entregas fallidas, daños en transporte o devoluciones, documentando cada caso hasta su resolución.',
  points: ['Evaluación de la incidencia', 'Coordinación de la solución', 'Seguimiento hasta el cierre'],
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9v4M12 17h.01"
  }))
}, {
  id: 'fincas',
  label: 'Entregas de acceso especial',
  desc: 'Preparamos soluciones para destinos con restricciones de acceso, horarios concretos o necesidades particulares de descarga.',
  points: ['Coordinación previa del acceso', 'Adaptación a horarios y protocolos', 'Confirmación y registro de recepción'],
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 20h18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 20V9l4-3 4 3v11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 20v-6l4-3 2 1.5V20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12h.01M8 15h.01"
  }))
}];
const CASOS = [{
  id: 'caso-cargas',
  tag: 'Optimización de cargas',
  metric: '01',
  metricLabel: 'campañas de alta demanda',
  title: 'Más volumen, la misma continuidad',
  body: 'Cuando aumenta el volumen, planificamos cargas, rutas y prioridades para aprovechar mejor los recursos y mantener el servicio.'
}, {
  id: 'caso-fincas',
  tag: 'Gestión de fincas restringidas',
  metric: '02',
  metricLabel: 'destinos con acceso restringido',
  title: 'Cada acceso, planificado',
  body: 'Coordinamos previamente la entrega, revisamos las condiciones de entrada y adaptamos el transporte a cada explotación.'
}, {
  id: 'caso-incidencias',
  tag: 'Incidencias y devoluciones',
  metric: '03',
  metricLabel: 'seguimiento hasta el cierre',
  title: 'Una respuesta coordinada',
  body: 'Centralizamos la información, documentamos cada caso y coordinamos a las partes para reducir los tiempos de respuesta.'
}];
const FAQS = [{
  q: '¿Con qué marca trabaja Sugarma?',
  a: 'Sugarma trabaja para Pioneer, marca que próximamente pasará a denominarse Vylor. Durante la transición mantendremos la continuidad del servicio y la atención habitual.'
}, {
  q: '¿Desde cuándo desarrolla su actividad Sugarma?',
  a: 'Sugarma existe desde 1983. Son más de cuatro décadas de experiencia vinculada al almacenamiento, la logística y la distribución en el sector agrícola.'
}, {
  q: '¿Cuenta Sugarma con certificación de calidad?',
  a: 'Sí. Nuestro sistema de gestión de la calidad está certificado conforme a la norma ISO 9001.'
}, {
  q: '¿Cómo se gestiona una incidencia o devolución?',
  a: 'Indica el número de pedido o albarán, el producto afectado y una breve descripción. Registraremos el caso y realizaremos su seguimiento hasta el cierre.'
}, {
  q: '¿Podéis entregar en fincas con acceso especial?',
  a: 'Sí. Organizamos entregas con acceso restringido, ventanas horarias u otros protocolos específicos. Conviene comunicar estas condiciones al solicitar el servicio.'
}, {
  q: '¿Cómo puedo consultar el estado de un pedido?',
  a: 'Contacta con nuestro equipo indicando el número de pedido o albarán. Te facilitaremos la información disponible sobre su preparación o entrega.'
}];
const QUALITY_ITEMS = [{
  n: '01',
  title: 'Procedimientos definidos',
  body: 'Organizamos el trabajo con criterios comunes para mantener el control de cada operación.'
}, {
  n: '02',
  title: 'Control y aprendizaje',
  body: 'Medimos los resultados y analizamos las incidencias para convertirlas en mejoras de proceso.'
}, {
  n: '03',
  title: 'Servicio fiable',
  body: 'La orientación al cliente y la mejora continua guían cada fase de nuestra operativa.'
}];

// =====================================================================
// Header with sitemap dropdowns
// =====================================================================
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);
  return /*#__PURE__*/React.createElement("header", {
    className: "site"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container nav"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#inicio",
    className: "brand",
    "aria-label": "Sugarma \xB7 Inicio",
    onClick: () => setMobileOpen(false)
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand-mark",
    "aria-hidden": "true"
  }, "S"), /*#__PURE__*/React.createElement("span", null, "Sugarma")), /*#__PURE__*/React.createElement("nav", {
    className: "nav-links",
    "aria-label": "Navegaci\xF3n principal"
  }, NAV.map(item => /*#__PURE__*/React.createElement("div", {
    className: "nav-item has-dd",
    key: item.label
  }, /*#__PURE__*/React.createElement("a", {
    href: item.href
  }, item.label, /*#__PURE__*/React.createElement("svg", {
    className: "caret",
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dropdown"
  }, item.children.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.href,
    href: c.href
  }, c.label)))))), /*#__PURE__*/React.createElement("div", {
    className: "nav-cta"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#seguimiento",
    className: "btn btn-secondary"
  }, "Consultar pedido"), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-primary"
  }, "Contactar ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192")), /*#__PURE__*/React.createElement("button", {
    className: "menu-toggle",
    "aria-label": "Men\xFA",
    onClick: () => setMobileOpen(!mobileOpen)
  }, /*#__PURE__*/React.createElement("span", null)))), /*#__PURE__*/React.createElement("div", {
    className: `mobile-menu ${mobileOpen ? 'open' : ''}`
  }, NAV.map(item => /*#__PURE__*/React.createElement("div", {
    className: "m-group",
    key: item.label
  }, /*#__PURE__*/React.createElement("button", {
    className: "m-head",
    onClick: () => setOpenSub(openSub === item.label ? null : item.label)
  }, item.label, /*#__PURE__*/React.createElement("span", {
    className: `m-caret ${openSub === item.label ? 'on' : ''}`
  }, "+")), /*#__PURE__*/React.createElement("div", {
    className: `m-sub ${openSub === item.label ? 'open' : ''}`
  }, item.children.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.href,
    href: c.href,
    onClick: () => setMobileOpen(false)
  }, c.label))))), /*#__PURE__*/React.createElement("div", {
    className: "m-actions"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#seguimiento",
    className: "btn btn-secondary",
    onClick: () => setMobileOpen(false)
  }, "Consultar pedido"), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-primary",
    onClick: () => setMobileOpen(false)
  }, "Contactar"))));
}
function Notice() {
  return /*#__PURE__*/React.createElement("div", {
    className: "notice"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "left"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v4M12 16h.01"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Log\xEDstica de semillas desde 1983"), " \xB7 Precisi\xF3n, trazabilidad y atenci\xF3n directa.")), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "hide-sm"
  }, "Hablemos de tu operativa \u2192")));
}

// =====================================================================
// Hero
// =====================================================================
function Hero({
  variant
}) {
  const meta = /*#__PURE__*/React.createElement("div", {
    className: "hero-meta"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "Desde 1983"), /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "M\xE1s de cuatro d\xE9cadas de experiencia")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "ISO 9001"), /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Sistema de gesti\xF3n de la calidad")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "Trazabilidad"), /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "En cada operaci\xF3n")));
  const inner = /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Log\xEDstica y distribuci\xF3n de semillas desde 1983"), /*#__PURE__*/React.createElement("h1", null, "Cada semilla, en el ", /*#__PURE__*/React.createElement("em", null, "lugar correcto")), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "Gestionamos el almacenamiento, la log\xEDstica y la distribuci\xF3n de semillas con precisi\xF3n, trazabilidad y atenci\xF3n directa. Trabajamos para ", /*#__PURE__*/React.createElement("strong", null, "Pioneer"), ", pr\xF3ximamente Vylor, desde la entrada en almac\xE9n hasta la entrega."), /*#__PURE__*/React.createElement("div", {
    className: "hero-ctas"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#servicios",
    className: variant === 'fullbleed' ? 'btn btn-amber' : 'btn btn-primary'
  }, "Conoce nuestros servicios ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192")), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-secondary",
    style: variant === 'fullbleed' ? {
      background: 'rgba(255,255,255,.1)',
      color: 'var(--bg)',
      borderColor: 'rgba(255,255,255,.3)'
    } : {}
  }, "Contacta con nosotros")), meta);
  return /*#__PURE__*/React.createElement("section", {
    className: "hero",
    "data-variant": variant,
    id: "inicio"
  }, variant === 'fullbleed' ? /*#__PURE__*/React.createElement("div", {
    className: "hero-bleed"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/almacen-exterior.webp",
    alt: "Exterior del almac\xE9n de Sugarma"
  }), /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid reveal"
  }, inner))) : /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, inner), variant !== 'editorial' && /*#__PURE__*/React.createElement("div", {
    className: "hero-image reveal"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/almacen-interior.webp",
    alt: "Interior del almac\xE9n Sugarma con palets de semilla y cami\xF3n de carga"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-stamp"
  }, "Almacenamiento \xB7 log\xEDstica \xB7 distribuci\xF3n"), /*#__PURE__*/React.createElement("div", {
    className: "hero-badge"
  }, "Semillas", /*#__PURE__*/React.createElement("span", {
    className: "yr"
  }, "1983"), "trazabilidad"))), variant === 'editorial' && /*#__PURE__*/React.createElement("div", {
    className: "hero-image reveal",
    style: {
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/almacen-interior.webp",
    alt: "Interior del almac\xE9n Sugarma"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hero-badge"
  }, "Semillas", /*#__PURE__*/React.createElement("span", {
    className: "yr"
  }, "1983"), "trazabilidad"))));
}

// =====================================================================
// Quiénes somos — intro + Misión y valores + Historia y equipo
// =====================================================================
function Quienes() {
  return /*#__PURE__*/React.createElement("section", {
    className: "quienes",
    id: "quienes"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow amber"
  }, "Qui\xE9nes somos"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "M\xE1s de cuatro d\xE9cadas siendo el eslab\xF3n que no se rompe.")), /*#__PURE__*/React.createElement("p", null, "Nacimos en 1983 para hacer que cada semilla llegue donde debe, cuando debe y en las condiciones adecuadas.")), /*#__PURE__*/React.createElement("div", {
    id: "mision",
    className: "anchor"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mision-band reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mision-statement"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Misi\xF3n y valores"), /*#__PURE__*/React.createElement("p", {
    className: "mision-quote"
  }, "No entendemos la log\xEDstica como un simple traslado: protegemos el producto, mantenemos su identidad, coordinamos cada movimiento y ofrecemos informaci\xF3n fiable durante todo el proceso.")), /*#__PURE__*/React.createElement("div", {
    className: "values"
  }, VALUES.map(v => /*#__PURE__*/React.createElement("div", {
    className: "value",
    key: v.n
  }, /*#__PURE__*/React.createElement("h4", null, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, v.n), " ", v.t), /*#__PURE__*/React.createElement("p", null, v.d))))), /*#__PURE__*/React.createElement("div", {
    id: "historia",
    className: "anchor"
  }), /*#__PURE__*/React.createElement("div", {
    className: "historia reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "historia-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Historia y equipo"), /*#__PURE__*/React.createElement("h3", null, "Una trayectoria de cuatro d\xE9cadas"), /*#__PURE__*/React.createElement("p", null, "Una evoluci\xF3n basada en la experiencia, la capacidad operativa y el conocimiento de las necesidades reales de cada campa\xF1a.")), /*#__PURE__*/React.createElement("ol", {
    className: "timeline"
  }, HISTORIA.map((h, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: h.confirm ? 'tl-item confirm' : 'tl-item'
  }, /*#__PURE__*/React.createElement("div", {
    className: "tl-year"
  }, h.year), /*#__PURE__*/React.createElement("div", {
    className: "tl-body"
  }, /*#__PURE__*/React.createElement("h4", null, h.title, h.confirm && /*#__PURE__*/React.createElement("i", {
    className: "tl-flag"
  }, "comunicaci\xF3n oficial por validar")), /*#__PURE__*/React.createElement("p", null, h.body))))))));
}

// =====================================================================
// Alianza Pioneer + certificación ISO band
// =====================================================================
function Alianza() {
  return /*#__PURE__*/React.createElement("section", {
    className: "alianza",
    id: "alianza"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "alianza-grid reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "alianza-main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Pioneer, pr\xF3ximamente Vylor"), /*#__PURE__*/React.createElement("h2", null, "Una colaboraci\xF3n construida sobre la ", /*#__PURE__*/React.createElement("span", {
    className: "pioneer-word"
  }, "especializaci\xF3n")), /*#__PURE__*/React.createElement("p", null, "Sugarma trabaja para Pioneer en la gesti\xF3n log\xEDstica y distribuci\xF3n de sus semillas. Esta colaboraci\xF3n une el conocimiento de una marca de referencia con nuestra experiencia operativa, cercan\xEDa y capacidad de respuesta."), /*#__PURE__*/React.createElement("div", {
    className: "alianza-facts"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fact-num"
  }, "Experiencia"), /*#__PURE__*/React.createElement("div", {
    className: "fact-lbl"
  }, "Conocimiento operativo especializado")), /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fact-num"
  }, "Continuidad"), /*#__PURE__*/React.createElement("div", {
    className: "fact-lbl"
  }, "La misma dedicaci\xF3n durante la transici\xF3n")), /*#__PURE__*/React.createElement("div", {
    className: "fact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fact-num"
  }, "Compromiso"), /*#__PURE__*/React.createElement("div", {
    className: "fact-lbl"
  }, "Calidad, trazabilidad y servicio"))), /*#__PURE__*/React.createElement("p", {
    className: "alianza-note"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 16v-4M12 8h.01"
  })), "La f\xF3rmula oficial y la fecha de la transici\xF3n a Vylor deben validarse antes de publicar.")), /*#__PURE__*/React.createElement("div", {
    className: "alianza-badges"
  }, /*#__PURE__*/React.createElement("div", {
    className: "badge-card pioneer-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "logo-slot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "logo-text"
  }, "PIONEER"), /*#__PURE__*/React.createElement("span", {
    className: "logo-tag"
  }, "[logo oficial \xB7 por confirmar]")), /*#__PURE__*/React.createElement("p", null, "Marca para la que Sugarma presta servicios de log\xEDstica y distribuci\xF3n")), /*#__PURE__*/React.createElement("div", {
    className: "badge-card iso-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "iso-seal"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "Certificaci\xF3n ISO 9001"), /*#__PURE__*/React.createElement("p", null, "Sistema de gesti\xF3n de la calidad")))))));
}

// =====================================================================
// Servicios
// =====================================================================
function Servicios() {
  return /*#__PURE__*/React.createElement("section", {
    className: "servicios",
    id: "servicios"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Servicios"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "Una gesti\xF3n integral, desde el almac\xE9n hasta el destino")), /*#__PURE__*/React.createElement("p", null, "Cubrimos las fases esenciales de la operativa para que cada campa\xF1a avance con seguridad, continuidad y control.")), /*#__PURE__*/React.createElement("div", {
    className: "serv-grid"
  }, SERVICIOS.map((s, i) => /*#__PURE__*/React.createElement("article", {
    id: s.id,
    key: s.id,
    className: "serv-card reveal",
    style: {
      transitionDelay: `${i * 70}ms`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serv-icon"
  }, s.icon), /*#__PURE__*/React.createElement("h3", null, s.label), /*#__PURE__*/React.createElement("p", {
    className: "serv-desc"
  }, s.desc), /*#__PURE__*/React.createElement("ul", {
    className: "serv-points"
  }, s.points.map(p => /*#__PURE__*/React.createElement("li", {
    key: p
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m5 12 5 5L20 7"
  })), p))), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "serv-link"
  }, "Consultar este servicio ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192"))))), /*#__PURE__*/React.createElement("div", {
    className: "cobertura reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "coverage-photo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/camion-carga.webp",
    alt: "Preparaci\xF3n de una expedici\xF3n de semillas"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cobertura-text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow amber"
  }, "Cada entrega, coordinada"), /*#__PURE__*/React.createElement("h3", null, "Del almac\xE9n al destino acordado"), /*#__PURE__*/React.createElement("p", null, "Planificamos rutas y cargas, coordinamos a los transportistas y hacemos seguimiento de cada expedici\xF3n. Para destinos con restricciones, revisamos previamente el acceso, los horarios y la descarga."), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-primary"
  }, "Cu\xE9ntanos tu necesidad ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192"))))));
}
function SpainMap() {
  const pins = [{
    x: 240,
    y: 160,
    label: 'Madrid',
    main: true
  }, {
    x: 195,
    y: 175,
    label: 'Toledo'
  }, {
    x: 290,
    y: 185,
    label: 'Cuenca'
  }, {
    x: 220,
    y: 215,
    label: 'Ciudad Real'
  }, {
    x: 270,
    y: 130,
    label: 'Guadalajara'
  }, {
    x: 165,
    y: 130,
    label: 'Ávila'
  }, {
    x: 195,
    y: 105,
    label: 'Segovia'
  }, {
    x: 320,
    y: 145,
    label: 'Teruel'
  }, {
    x: 155,
    y: 175,
    label: 'Cáceres'
  }, {
    x: 165,
    y: 220,
    label: 'Badajoz'
  }, {
    x: 320,
    y: 220,
    label: 'Albacete'
  }, {
    x: 360,
    y: 175,
    label: 'Valencia'
  }];
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 480 360",
    role: "img",
    "aria-label": "Mapa de zona de cobertura en Espa\xF1a"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: "dots",
    width: "6",
    height: "6",
    patternUnits: "userSpaceOnUse"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: ".7",
    fill: "var(--line-2)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M50,140 C60,110 90,90 130,80 L170,60 C220,55 260,55 300,60 L340,75 C380,80 410,100 425,130 L430,170 C425,200 410,225 395,245 L375,265 C355,275 330,280 305,278 L275,275 C245,278 215,278 185,275 L155,272 C125,275 100,265 80,245 L65,215 C55,190 48,165 50,140 Z",
    fill: "url(#dots)",
    stroke: "var(--line-2)",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "240",
    cy: "160",
    r: "140",
    fill: "var(--green)",
    opacity: "0.06"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "240",
    cy: "160",
    r: "100",
    fill: "var(--green)",
    opacity: "0.10"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "240",
    cy: "160",
    r: "60",
    fill: "var(--green)",
    opacity: "0.16"
  }), pins.map(p => /*#__PURE__*/React.createElement("g", {
    key: p.label,
    transform: `translate(${p.x}, ${p.y})`
  }, /*#__PURE__*/React.createElement("circle", {
    r: p.main ? 10 : 5,
    fill: p.main ? 'var(--amber)' : 'var(--green)',
    stroke: "var(--bg)",
    strokeWidth: "2"
  }), p.main && /*#__PURE__*/React.createElement("circle", {
    r: "20",
    fill: "none",
    stroke: "var(--amber)",
    strokeWidth: "1",
    opacity: ".5"
  }), /*#__PURE__*/React.createElement("text", {
    x: "10",
    y: "4",
    fontSize: "10",
    fill: "var(--ink-2)",
    fontWeight: "500"
  }, p.label))));
}

// =====================================================================
// Casos de éxito
// =====================================================================
function Casos() {
  return /*#__PURE__*/React.createElement("section", {
    className: "casos",
    id: "casos"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Nuestra respuesta ante cada reto"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "Problemas reales. Soluciones concretas.")), /*#__PURE__*/React.createElement("p", null, "Estos escenarios explican c\xF3mo organizamos la respuesta operativa, sin atribuir resultados o m\xE9tricas que todav\xEDa no est\xE9n acreditados.")), /*#__PURE__*/React.createElement("div", {
    className: "casos-grid"
  }, CASOS.map((c, i) => /*#__PURE__*/React.createElement("article", {
    id: c.id,
    key: c.id,
    className: "caso-card reveal",
    style: {
      transitionDelay: `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "caso-tag"
  }, c.tag), /*#__PURE__*/React.createElement("div", {
    className: "caso-metric"
  }, c.metric), /*#__PURE__*/React.createElement("div", {
    className: "caso-metric-lbl"
  }, c.metricLabel), /*#__PURE__*/React.createElement("h3", null, c.title), /*#__PURE__*/React.createElement("p", null, c.body), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "caso-link"
  }, "Ver c\xF3mo lo hacemos ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192")))))));
}

// =====================================================================
// Calidad ISO 9001
// =====================================================================
function Calidad() {
  return /*#__PURE__*/React.createElement("section", {
    className: "testimonials",
    id: "calidad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Calidad ISO 9001"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "Calidad que se demuestra en cada proceso")), /*#__PURE__*/React.createElement("p", null, "Nuestro sistema de gesti\xF3n de la calidad certificado refleja el compromiso con el control de la operativa, la satisfacci\xF3n del cliente y la mejora continua.")), /*#__PURE__*/React.createElement("div", {
    className: "test-grid"
  }, QUALITY_ITEMS.map((item, i) => /*#__PURE__*/React.createElement("article", {
    className: "test quality-card reveal",
    key: item.n,
    style: {
      transitionDelay: `${i * 100}ms`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mark"
  }, item.n), /*#__PURE__*/React.createElement("h3", null, item.title), /*#__PURE__*/React.createElement("p", null, item.body))))));
}

// =====================================================================
// Soporte — Preguntas frecuentes + consulta de pedidos + atención directa
// =====================================================================
function Soporte() {
  const [open, setOpen] = useState(0);
  const [tracking, setTracking] = useState('');
  return /*#__PURE__*/React.createElement("section", {
    className: "soporte",
    id: "soporte"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow amber"
  }, "Soporte"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "Tu pedido, atendido en todo momento")), /*#__PURE__*/React.createElement("p", null, "Respondemos a consultas sobre pedidos, entregas, devoluciones e incidencias con atenci\xF3n directa.")), /*#__PURE__*/React.createElement("div", {
    className: "soporte-grid"
  }, /*#__PURE__*/React.createElement("div", {
    id: "faqs",
    className: "faq reveal"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "block-title"
  }, "Preguntas frecuentes"), /*#__PURE__*/React.createElement("div", {
    className: "faq-list"
  }, FAQS.map((f, i) => /*#__PURE__*/React.createElement("div", {
    className: `faq-item ${open === i ? 'open' : ''}`,
    key: i
  }, /*#__PURE__*/React.createElement("button", {
    className: "faq-q",
    onClick: () => setOpen(open === i ? -1 : i),
    "aria-expanded": open === i
  }, /*#__PURE__*/React.createElement("span", null, f.q), /*#__PURE__*/React.createElement("span", {
    className: "faq-icon",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", {
    className: "faq-a"
  }, /*#__PURE__*/React.createElement("div", {
    className: "faq-a-inner"
  }, /*#__PURE__*/React.createElement("p", null, f.a))))))), /*#__PURE__*/React.createElement("div", {
    className: "soporte-side"
  }, /*#__PURE__*/React.createElement("div", {
    id: "seguimiento",
    className: "side-card reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "side-icon"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "6",
    width: "14",
    height: "11",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 9h4l3 4v4h-7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "2"
  }))), /*#__PURE__*/React.createElement("h4", null, "Seguimiento de pedidos"), /*#__PURE__*/React.createElement("p", null, "Facil\xEDtanos el n\xFAmero de albar\xE1n o pedido y nuestro equipo te ofrecer\xE1 la informaci\xF3n disponible."), /*#__PURE__*/React.createElement("div", {
    className: "track-form"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: tracking,
    onChange: e => setTracking(e.target.value),
    placeholder: "N\xFAmero de pedido o albar\xE1n",
    "aria-label": "N\xFAmero de pedido"
  }), /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-primary"
  }, "Consultar")), /*#__PURE__*/React.createElement("p", {
    className: "track-note"
  }, "La consulta se completa con atenci\xF3n del equipo; la web no muestra estados autom\xE1ticos.")), /*#__PURE__*/React.createElement("div", {
    id: "atencion-directa",
    className: "side-card area-card reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "side-icon"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  }))), /*#__PURE__*/React.createElement("h4", null, "Atenci\xF3n directa"), /*#__PURE__*/React.createElement("p", null, "Para resolver una entrega, devoluci\xF3n o incidencia, ind\xEDcanos la referencia y una breve descripci\xF3n."), /*#__PURE__*/React.createElement("div", {
    className: "area-actions"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contacto",
    className: "btn btn-primary"
  }, "Contactar con soporte")), /*#__PURE__*/React.createElement("p", {
    className: "area-note"
  }, "Una persona del equipo revisar\xE1 la consulta y coordinar\xE1 la respuesta."))))));
}

// =====================================================================
// Contacto (Formulario de contacto)
// =====================================================================
function Contact() {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    pedido: '',
    tipo: '',
    mensaje: '',
    acepta: false
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (key, value) => setForm(current => ({
    ...current,
    [key]: value
  }));
  const submit = event => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.nombre.trim()) nextErrors.nombre = 'Indica tu nombre';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Correo electrónico no válido';
    if (!form.tipo) nextErrors.tipo = 'Selecciona el tipo de consulta';
    if (!form.acepta) nextErrors.acepta = 'Debes aceptar la política de privacidad';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "contact",
    id: "contacto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Contacto"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 16
    }
  }, "Hablemos de tu operativa")), /*#__PURE__*/React.createElement("p", null, "Si necesitas informaci\xF3n sobre un pedido, una entrega o nuestros servicios, env\xEDanos tu consulta y la estudiaremos.")), /*#__PURE__*/React.createElement("div", {
    className: "contact-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "info-card"
  }, /*#__PURE__*/React.createElement("h3", null, "Para darte una respuesta concreta"), /*#__PURE__*/React.createElement("div", {
    className: "info-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "contact-step"
  }, "01"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Pedidos y entregas"), /*#__PURE__*/React.createElement("div", {
    className: "val"
  }, "Indica el n\xFAmero de pedido o albar\xE1n."))), /*#__PURE__*/React.createElement("div", {
    className: "info-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "contact-step"
  }, "02"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Incidencias y devoluciones"), /*#__PURE__*/React.createElement("div", {
    className: "val"
  }, "Describe el producto afectado y qu\xE9 ha ocurrido."))), /*#__PURE__*/React.createElement("div", {
    className: "info-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "contact-step"
  }, "03"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Servicios"), /*#__PURE__*/React.createElement("div", {
    className: "val"
  }, "Cu\xE9ntanos el destino, los requisitos de acceso y la necesidad operativa.")))), /*#__PURE__*/React.createElement("div", {
    className: "contact-validation"
  }, /*#__PURE__*/React.createElement("strong", null, "Datos pendientes antes de publicar"), /*#__PURE__*/React.createElement("p", null, "Direcci\xF3n, tel\xE9fono, correo electr\xF3nico, horario y canal real de env\xEDo del formulario."))), /*#__PURE__*/React.createElement("form", {
    className: "form reveal",
    onSubmit: submit,
    noValidate: true
  }, sent ? /*#__PURE__*/React.createElement("div", {
    className: "form-success"
  }, /*#__PURE__*/React.createElement("h4", null, "Consulta preparada"), /*#__PURE__*/React.createElement("p", null, "Los datos se han validado en esta maqueta. Falta conectar el formulario al canal real antes de publicar.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h3", null, "Enviar consulta"), /*#__PURE__*/React.createElement("p", {
    className: "hint"
  }, "Los campos con asterisco son obligatorios."), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-nombre"
  }, "Nombre ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    id: "f-nombre",
    type: "text",
    value: form.nombre,
    onChange: e => set('nombre', e.target.value),
    className: errors.nombre ? 'error' : ''
  }), errors.nombre && /*#__PURE__*/React.createElement("div", {
    className: "err-msg"
  }, errors.nombre)), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-empresa"
  }, "Empresa"), /*#__PURE__*/React.createElement("input", {
    id: "f-empresa",
    type: "text",
    value: form.empresa,
    onChange: e => set('empresa', e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-email"
  }, "Correo electr\xF3nico ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    id: "f-email",
    type: "email",
    value: form.email,
    onChange: e => set('email', e.target.value),
    className: errors.email ? 'error' : ''
  }), errors.email && /*#__PURE__*/React.createElement("div", {
    className: "err-msg"
  }, errors.email)), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-tel"
  }, "Tel\xE9fono"), /*#__PURE__*/React.createElement("input", {
    id: "f-tel",
    type: "tel",
    value: form.telefono,
    onChange: e => set('telefono', e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-pedido"
  }, "N\xFAmero de pedido o albar\xE1n"), /*#__PURE__*/React.createElement("input", {
    id: "f-pedido",
    type: "text",
    value: form.pedido,
    onChange: e => set('pedido', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-tipo"
  }, "Tipo de consulta ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("select", {
    id: "f-tipo",
    value: form.tipo,
    onChange: e => set('tipo', e.target.value),
    className: errors.tipo ? 'error' : ''
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Selecciona\u2026"), /*#__PURE__*/React.createElement("option", {
    value: "pedido"
  }, "Pedido o entrega"), /*#__PURE__*/React.createElement("option", {
    value: "incidencia"
  }, "Incidencia o devoluci\xF3n"), /*#__PURE__*/React.createElement("option", {
    value: "servicio"
  }, "Informaci\xF3n sobre servicios"), /*#__PURE__*/React.createElement("option", {
    value: "otro"
  }, "Otra consulta")), errors.tipo && /*#__PURE__*/React.createElement("div", {
    className: "err-msg"
  }, errors.tipo))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-msg"
  }, "Mensaje"), /*#__PURE__*/React.createElement("textarea", {
    id: "f-msg",
    value: form.mensaje,
    onChange: e => set('mensaje', e.target.value),
    placeholder: "Describe brevemente tu consulta..."
  })), /*#__PURE__*/React.createElement("div", {
    className: "field",
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      marginBottom: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    id: "f-acepta",
    type: "checkbox",
    style: {
      width: 18,
      height: 18,
      marginTop: 3
    },
    checked: form.acepta,
    onChange: e => set('acepta', e.target.checked)
  }), /*#__PURE__*/React.createElement("label", {
    htmlFor: "f-acepta",
    style: {
      fontSize: 13,
      color: 'var(--ink-2)',
      margin: 0
    }
  }, "He le\xEDdo y acepto la ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--green)',
      textDecoration: 'underline'
    }
  }, "pol\xEDtica de privacidad"), ".")), errors.acepta && /*#__PURE__*/React.createElement("div", {
    className: "err-msg",
    style: {
      marginTop: 6
    }
  }, errors.acepta), /*#__PURE__*/React.createElement("div", {
    className: "submit-row"
  }, /*#__PURE__*/React.createElement("p", {
    className: "legal"
  }, "Usaremos tus datos \xFAnicamente para responder a esta consulta."), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn btn-primary"
  }, "Enviar consulta ", /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192"))))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "site"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement("span", {
    className: "brand-mark"
  }, "S"), /*#__PURE__*/React.createElement("span", null, "Sugarma")), /*#__PURE__*/React.createElement("p", null, "Almacenamiento, log\xEDstica y distribuci\xF3n de semillas desde 1983. Trabajamos para Pioneer, pr\xF3ximamente Vylor, con un sistema de gesti\xF3n de la calidad certificado conforme a ISO 9001."), /*#__PURE__*/React.createElement("div", {
    className: "socials",
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "LinkedIn"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18.3H5.7V9.7h2.6v8.6Zm-1.3-9.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm11.3 9.8h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3H10V9.7h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2v4.6Z"
  }))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor"
  }))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Qui\xE9nes somos"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#mision"
  }, "Misi\xF3n y valores")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#historia"
  }, "Historia y equipo")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#alianza"
  }, "Pioneer, pr\xF3ximamente Vylor")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#calidad"
  }, "Calidad ISO 9001")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Servicios"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#almacenamiento"
  }, "Almacenamiento")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#logistica"
  }, "Log\xEDstica y distribuci\xF3n")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#incidencias"
  }, "Gesti\xF3n de incidencias")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#fincas"
  }, "Fincas especiales")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Soporte"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#faqs"
  }, "Preguntas frecuentes")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#contacto"
  }, "Formulario de contacto")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#seguimiento"
  }, "Seguimiento de pedidos")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#atencion-directa"
  }, "Atenci\xF3n directa"))))), /*#__PURE__*/React.createElement("div", {
    className: "legal-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Aviso legal"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Pol\xEDtica de privacidad"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Pol\xEDtica de cookies")), /*#__PURE__*/React.createElement("div", null, "\xA9 2026 Sugarma \xB7 Datos fiscales y raz\xF3n social por confirmar."))));
}
function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('sugarma_cookies')) setTimeout(() => setShow(true), 800);
  }, []);
  const close = mode => {
    localStorage.setItem('sugarma_cookies', mode);
    setShow(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: `cookies ${show ? 'show' : ''}`,
    role: "dialog",
    "aria-label": "Aviso de cookies"
  }, /*#__PURE__*/React.createElement("h4", null, "Usamos cookies"), /*#__PURE__*/React.createElement("p", null, "Utilizamos cookies propias y de terceros para mejorar la navegaci\xF3n y analizar el tr\xE1fico. M\xE1s en nuestra ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--green)',
      textDecoration: 'underline'
    }
  }, "Pol\xEDtica de cookies"), "."), /*#__PURE__*/React.createElement("div", {
    className: "actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => close('all')
  }, "Aceptar todas"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    onClick: () => close('essential')
  }, "Solo esenciales"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    onClick: () => close('config')
  }, "Configurar")));
}

// =====================================================================
// Tweaks
// =====================================================================
function TweaksPanelLocal({
  tweaks,
  setTweak
}) {
  const {
    TweaksPanel,
    TweakSection,
    TweakRadio,
    TweakToggle
  } = window;
  if (!TweaksPanel) return null;
  return /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Paleta"
  }, /*#__PURE__*/React.createElement(TweakRadio, {
    value: tweaks.palette,
    onChange: v => setTweak('palette', v),
    options: [{
      value: 'tierra',
      label: 'Tierra'
    }, {
      value: 'oliva',
      label: 'Oliva'
    }, {
      value: 'profundo',
      label: 'Profundo'
    }]
  })), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Tipograf\xEDa display"
  }, /*#__PURE__*/React.createElement(TweakRadio, {
    value: tweaks.display,
    onChange: v => setTweak('display', v),
    options: [{
      value: 'sans',
      label: 'Sans (Inter)'
    }, {
      value: 'serif',
      label: 'Serif (Fraunces)'
    }]
  })), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Variante de Hero"
  }, /*#__PURE__*/React.createElement(TweakRadio, {
    value: tweaks.heroVariant,
    onChange: v => setTweak('heroVariant', v),
    options: [{
      value: 'split',
      label: 'Split'
    }, {
      value: 'fullbleed',
      label: 'Full-bleed'
    }, {
      value: 'editorial',
      label: 'Editorial'
    }]
  })), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Datos por confirmar"
  }, /*#__PURE__*/React.createElement(TweakToggle, {
    value: tweaks.markers,
    onChange: v => setTweak('markers', v),
    label: "Resaltar lo pendiente"
  })));
}

// =====================================================================
// Reveal on scroll
// =====================================================================
function useReveal() {
  useEffect(() => {
    // Reveal anything in (or above) the viewport. Notes:
    //  - We avoid requestAnimationFrame: preview iframes pause rAF (and CSS
    //    transitions) when not the visible tab, which would freeze entrances.
    //  - React re-renders (tweaks settling) reset className="reveal" and strip
    //    our .in class, so we re-run on DOM mutations and over several passes.
    //  - A final hard pass reveals EVERYTHING so content is never stuck hidden.
    const revealInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll('.reveal:not(.in)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > -40) el.classList.add('in');
      });
    };
    const revealAll = () => {
      document.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in'));
    };
    revealInView();
    const timers = [60, 200, 450, 800].map(t => setTimeout(revealInView, t));
    // Hard failsafe — never leave content hidden, even if transitions are paused.
    timers.push(setTimeout(revealAll, 1600));
    const mo = new MutationObserver(revealInView);
    mo.observe(document.body, {
      childList: true,
      subtree: true
    });
    window.addEventListener('scroll', revealInView, {
      passive: true
    });
    window.addEventListener('resize', revealInView);
    window.addEventListener('load', revealInView);
    document.addEventListener('visibilitychange', revealInView);
    return () => {
      window.removeEventListener('scroll', revealInView);
      window.removeEventListener('resize', revealInView);
      window.removeEventListener('load', revealInView);
      document.removeEventListener('visibilitychange', revealInView);
      mo.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
}

// =====================================================================
// App root
// =====================================================================
function App() {
  const useTweaks = window.useTweaks;
  const [tweaks, setTweak] = useTweaks(window.__TWEAK_DEFAULTS__);
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', tweaks.palette);
    document.documentElement.setAttribute('data-display', tweaks.display);
    document.documentElement.setAttribute('data-markers', tweaks.markers ? 'on' : 'off');
  }, [tweaks.palette, tweaks.display, tweaks.markers]);
  useReveal();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Notice, null), /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    variant: tweaks.heroVariant
  }), /*#__PURE__*/React.createElement(Quienes, null), /*#__PURE__*/React.createElement(Alianza, null), /*#__PURE__*/React.createElement(Servicios, null), /*#__PURE__*/React.createElement(Casos, null), /*#__PURE__*/React.createElement(Calidad, null), /*#__PURE__*/React.createElement(Soporte, null), /*#__PURE__*/React.createElement(Contact, null)), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(CookieBanner, null), /*#__PURE__*/React.createElement(TweaksPanelLocal, {
    tweaks: tweaks,
    setTweak: setTweak
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
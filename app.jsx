/* global React, ReactDOM */
const { useState, useEffect, useRef } = React;

// =====================================================================
// Marker for unverified data — flagged "por confirmar" so the client
// knows exactly which figures/dates/claims need real data. Toggle via Tweaks.
// =====================================================================
function M({ children, note = 'por confirmar' }) {
  return (
    <span className="marker" data-note={note}>{children}<i className="marker-flag">{note}</i></span>
  );
}

// =====================================================================
// Information architecture (mirrors the client sitemap)
// =====================================================================
const NAV = [
  {
    label: 'Quiénes somos', href: '#quienes',
    children: [
      { label: 'Misión y valores', href: '#mision' },
      { label: 'Historia y equipo', href: '#historia' },
      { label: 'Alianza Pioneer-Vylor', href: '#alianza' },
      { label: 'Calidad ISO 9001', href: '#calidad' },
    ],
  },
  {
    label: 'Servicios', href: '#servicios',
    children: [
      { label: 'Almacenamiento', href: '#almacenamiento' },
      { label: 'Logística y distribución', href: '#logistica' },
      { label: 'Gestión de incidencias', href: '#incidencias' },
      { label: 'Fincas especiales', href: '#fincas' },
    ],
  },
  {
    label: 'Casos reales', href: '#casos',
    children: [
      { label: 'Optimización de cargas', href: '#caso-cargas' },
      { label: 'Gestión de fincas restringidas', href: '#caso-fincas' },
      { label: 'Incidencias y devoluciones', href: '#caso-incidencias' },
    ],
  },
  {
    label: 'Soporte', href: '#soporte',
    children: [
      { label: 'Preguntas frecuentes', href: '#faqs' },
      { label: 'Formulario de contacto', href: '#contacto' },
      { label: 'Seguimiento de pedidos', href: '#seguimiento' },
      { label: 'Atención directa', href: '#atencion-directa' },
    ],
  },
];

const VALUES = [
  { n: '01', t: 'Precisión operativa', d: 'Cada movimiento se registra y cada lote mantiene su identidad desde la recepción hasta la entrega.' },
  { n: '02', t: 'Fiabilidad', d: 'Coordinamos cada operación para que el producto llegue correctamente y dentro del plazo previsto.' },
  { n: '03', t: 'Cercanía', d: 'Ofrecemos atención directa y una comunicación ágil para dar una respuesta concreta.' },
  { n: '04', t: 'Adaptabilidad', d: 'Gestionamos urgencias, cambios, incidencias y entregas con condiciones especiales de acceso.' },
  { n: '05', t: 'Mejora continua', d: 'Analizamos procesos e incidencias para reducir errores y anticiparnos a cada campaña.' },
];

const HISTORIA = [
  { year: '1983', title: 'Nace Sugarma', body: 'Comenzamos nuestra actividad vinculados al almacenamiento y la distribución para el sector agrícola.' },
  { year: 'Evolución', title: 'Especialización y crecimiento', body: 'Ampliamos nuestra capacidad operativa y desarrollamos procedimientos específicos para la gestión y distribución de semillas.' },
  { year: 'Pioneer', title: 'Colaboración con Pioneer', body: 'Consolidamos nuestro trabajo para Pioneer, integrando experiencia logística con las exigencias de una marca de referencia.' },
  { year: 'Calidad', title: 'Certificación ISO 9001', body: 'Nuestro sistema de gestión de la calidad obtiene la certificación ISO 9001, orientada al control de procesos y la mejora continua.' },
  { year: 'Vylor', title: 'Una nueva etapa', body: 'Nos preparamos para acompañar la evolución de Pioneer hacia su nueva denominación, manteniendo la misma especialización y calidad de servicio.', confirm: true },
];

const SERVICIOS = [
  {
    id: 'almacenamiento', label: 'Almacenamiento',
    desc: 'Gestionamos la recepción, ubicación, conservación y preparación del producto con procedimientos orientados a preservar su calidad.',
    points: ['Identificación y control de lotes', 'Gestión y rotación de existencias', 'Preparación de pedidos y trazabilidad'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V9l9-6 9 6v12"/><path d="M3 21h18"/><path d="M9 21v-6h6v6"/><path d="M9 12h6"/></svg>
    ),
  },
  {
    id: 'logistica', label: 'Logística y distribución',
    desc: 'Coordinamos el transporte desde el almacén hasta cada punto de entrega según las necesidades del pedido y la campaña.',
    points: ['Planificación de rutas y entregas', 'Coordinación con transportistas', 'Seguimiento y confirmación de entrega'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="6" width="14" height="11" rx="1"/><path d="M15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>
    ),
  },
  {
    id: 'incidencias', label: 'Gestión de incidencias',
    desc: 'Actuamos ante errores de pedido, entregas fallidas, daños en transporte o devoluciones, documentando cada caso hasta su resolución.',
    points: ['Evaluación de la incidencia', 'Coordinación de la solución', 'Seguimiento hasta el cierre'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>
    ),
  },
  {
    id: 'fincas', label: 'Entregas de acceso especial',
    desc: 'Preparamos soluciones para destinos con restricciones de acceso, horarios concretos o necesidades particulares de descarga.',
    points: ['Coordinación previa del acceso', 'Adaptación a horarios y protocolos', 'Confirmación y registro de recepción'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18"/><path d="M5 20V9l4-3 4 3v11"/><path d="M13 20v-6l4-3 2 1.5V20"/><path d="M8 12h.01M8 15h.01"/></svg>
    ),
  },
];

const CASOS = [
  {
    id: 'caso-cargas', tag: 'Optimización de cargas',
    metric: '01', metricLabel: 'campañas de alta demanda',
    title: 'Más volumen, la misma continuidad',
    body: 'Cuando aumenta el volumen, planificamos cargas, rutas y prioridades para aprovechar mejor los recursos y mantener el servicio.',
  },
  {
    id: 'caso-fincas', tag: 'Gestión de fincas restringidas',
    metric: '02', metricLabel: 'destinos con acceso restringido',
    title: 'Cada acceso, planificado',
    body: 'Coordinamos previamente la entrega, revisamos las condiciones de entrada y adaptamos el transporte a cada explotación.',
  },
  {
    id: 'caso-incidencias', tag: 'Incidencias y devoluciones',
    metric: '03', metricLabel: 'seguimiento hasta el cierre',
    title: 'Una respuesta coordinada',
    body: 'Centralizamos la información, documentamos cada caso y coordinamos a las partes para reducir los tiempos de respuesta.',
  },
];

const FAQS = [
  { q: '¿Con qué marca trabaja Sugarma?', a: 'Sugarma trabaja para Pioneer, marca que próximamente pasará a denominarse Vylor. Durante la transición mantendremos la continuidad del servicio y la atención habitual.' },
  { q: '¿Desde cuándo desarrolla su actividad Sugarma?', a: 'Sugarma existe desde 1983. Son más de cuatro décadas de experiencia vinculada al almacenamiento, la logística y la distribución en el sector agrícola.' },
  { q: '¿Cuenta Sugarma con certificación de calidad?', a: 'Sí. Nuestro sistema de gestión de la calidad está certificado conforme a la norma ISO 9001.' },
  { q: '¿Cómo se gestiona una incidencia o devolución?', a: 'Indica el número de pedido o albarán, el producto afectado y una breve descripción. Registraremos el caso y realizaremos su seguimiento hasta el cierre.' },
  { q: '¿Podéis entregar en fincas con acceso especial?', a: 'Sí. Organizamos entregas con acceso restringido, ventanas horarias u otros protocolos específicos. Conviene comunicar estas condiciones al solicitar el servicio.' },
  { q: '¿Cómo puedo consultar el estado de un pedido?', a: 'Contacta con nuestro equipo indicando el número de pedido o albarán. Te facilitaremos la información disponible sobre su preparación o entrega.' },
];

const QUALITY_ITEMS = [
  { n: '01', title: 'Procedimientos definidos', body: 'Organizamos el trabajo con criterios comunes para mantener el control de cada operación.' },
  { n: '02', title: 'Control y aprendizaje', body: 'Medimos los resultados y analizamos las incidencias para convertirlas en mejoras de proceso.' },
  { n: '03', title: 'Servicio fiable', body: 'La orientación al cliente y la mejora continua guían cada fase de nuestra operativa.' },
];

// =====================================================================
// Header with sitemap dropdowns
// =====================================================================
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  return (
    <header className="site">
      <div className="container nav">
        <a href="#inicio" className="brand" aria-label="Sugarma · Inicio" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>Sugarma</span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {NAV.map(item => (
            <div className="nav-item has-dd" key={item.label}>
              <a href={item.href}>
                {item.label}
                <svg className="caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </a>
              <div className="dropdown">
                {item.children.map(c => (
                  <a key={c.href} href={c.href}>{c.label}</a>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="nav-cta">
          <a href="#seguimiento" className="btn btn-secondary">Consultar pedido</a>
          <a href="#contacto" className="btn btn-primary">Contactar <span className="arr">→</span></a>
          <button className="menu-toggle" aria-label="Menú" onClick={() => setMobileOpen(!mobileOpen)}>
            <span></span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {NAV.map(item => (
          <div className="m-group" key={item.label}>
            <button className="m-head" onClick={() => setOpenSub(openSub === item.label ? null : item.label)}>
              {item.label}
              <span className={`m-caret ${openSub === item.label ? 'on' : ''}`}>+</span>
            </button>
            <div className={`m-sub ${openSub === item.label ? 'open' : ''}`}>
              {item.children.map(c => (
                <a key={c.href} href={c.href} onClick={() => setMobileOpen(false)}>{c.label}</a>
              ))}
            </div>
          </div>
        ))}
        <div className="m-actions">
          <a href="#seguimiento" className="btn btn-secondary" onClick={() => setMobileOpen(false)}>Consultar pedido</a>
          <a href="#contacto" className="btn btn-primary" onClick={() => setMobileOpen(false)}>Contactar</a>
        </div>
      </div>
    </header>
  );
}

function Notice() {
  return (
    <div className="notice">
      <div className="container">
        <div className="left">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
          <span><strong>Logística de semillas desde 1983</strong> · Precisión, trazabilidad y atención directa.</span>
        </div>
        <a href="#contacto" className="hide-sm">Hablemos de tu operativa →</a>
      </div>
    </div>
  );
}

// =====================================================================
// Hero
// =====================================================================
function Hero({ variant }) {
  const meta = (
    <div className="hero-meta">
      <div>
        <div className="num">Desde 1983</div>
        <div className="lbl">Más de cuatro décadas de experiencia</div>
      </div>
      <div>
        <div className="num">ISO 9001</div>
        <div className="lbl">Sistema de gestión de la calidad</div>
      </div>
      <div>
        <div className="num">Trazabilidad</div>
        <div className="lbl">En cada operación</div>
      </div>
    </div>
  );

  const inner = (
    <div>
      <span className="eyebrow">Logística y distribución de semillas desde 1983</span>
      <h1>Cada semilla, en el <em>lugar correcto</em></h1>
      <p className="hero-sub">
        Gestionamos el almacenamiento, la logística y la distribución de semillas con precisión, trazabilidad y atención directa. Trabajamos para <strong>Pioneer</strong>, próximamente Vylor, desde la entrada en almacén hasta la entrega.
      </p>
      <div className="hero-ctas">
        <a href="#servicios" className={variant === 'fullbleed' ? 'btn btn-amber' : 'btn btn-primary'}>Conoce nuestros servicios <span className="arr">→</span></a>
        <a href="#contacto" className="btn btn-secondary" style={variant === 'fullbleed' ? { background: 'rgba(255,255,255,.1)', color: 'var(--bg)', borderColor: 'rgba(255,255,255,.3)' } : {}}>Contacta con nosotros</a>
      </div>
      {meta}
    </div>
  );

  return (
    <section className="hero" data-variant={variant} id="inicio">
      {variant === 'fullbleed' ? (
        <div className="hero-bleed">
          <img src="assets/almacen-exterior.webp" alt="Exterior del almacén de Sugarma" />
          <div className="container">
            <div className="hero-grid reveal">{inner}</div>
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="hero-grid">
            <div className="reveal">{inner}</div>
            {variant !== 'editorial' && (
              <div className="hero-image reveal">
                <img src="assets/almacen-interior.webp" alt="Interior del almacén Sugarma con palets de semilla y camión de carga" />
                <div className="hero-stamp">Almacenamiento · logística · distribución</div>
                <div className="hero-badge">Semillas<span className="yr">1983</span>trazabilidad</div>
              </div>
            )}
          </div>
          {variant === 'editorial' && (
            <div className="hero-image reveal" style={{ marginTop: 56 }}>
              <img src="assets/almacen-interior.webp" alt="Interior del almacén Sugarma" />
              <div className="hero-badge">Semillas<span className="yr">1983</span>trazabilidad</div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// =====================================================================
// Quiénes somos — intro + Misión y valores + Historia y equipo
// =====================================================================
function Quienes() {
  return (
    <section className="quienes" id="quienes">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow amber">Quiénes somos</span>
            <h2 style={{ marginTop: 16 }}>Más de cuatro décadas siendo el eslabón que no se rompe.</h2>
          </div>
          <p>Nacimos en 1983 para hacer que cada semilla llegue donde debe, cuando debe y en las condiciones adecuadas.</p>
        </div>

        {/* Misión y valores */}
        <div id="mision" className="anchor"></div>
        <div className="mision-band reveal">
          <div className="mision-statement">
            <span className="eyebrow">Misión y valores</span>
            <p className="mision-quote">
              No entendemos la logística como un simple traslado: protegemos el producto, mantenemos su identidad, coordinamos cada movimiento y ofrecemos información fiable durante todo el proceso.
            </p>
          </div>
          <div className="values">
            {VALUES.map(v => (
              <div className="value" key={v.n}>
                <h4><span className="num">{v.n}</span> {v.t}</h4>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Historia y equipo */}
        <div id="historia" className="anchor"></div>
        <div className="historia reveal">
          <div className="historia-head">
            <span className="eyebrow">Historia y equipo</span>
            <h3>Una trayectoria de cuatro décadas</h3>
            <p>Una evolución basada en la experiencia, la capacidad operativa y el conocimiento de las necesidades reales de cada campaña.</p>
          </div>
          <ol className="timeline">
            {HISTORIA.map((h, i) => (
              <li key={i} className={h.confirm ? 'tl-item confirm' : 'tl-item'}>
                <div className="tl-year">{h.year}</div>
                <div className="tl-body">
                  <h4>{h.title}{h.confirm && <i className="tl-flag">comunicación oficial por validar</i>}</h4>
                  <p>{h.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// Alianza Pioneer + certificación ISO band
// =====================================================================
function Alianza() {
  return (
    <section className="alianza" id="alianza">
      <div className="container">
        <div className="alianza-grid reveal">
          <div className="alianza-main">
            <span className="eyebrow">Pioneer, próximamente Vylor</span>
            <h2>Una colaboración construida sobre la <span className="pioneer-word">especialización</span></h2>
            <p>
              Sugarma trabaja para Pioneer en la gestión logística y distribución de sus semillas. Esta colaboración une el conocimiento de una marca de referencia con nuestra experiencia operativa, cercanía y capacidad de respuesta.
            </p>
            <div className="alianza-facts">
              <div className="fact">
                <div className="fact-num">Experiencia</div>
                <div className="fact-lbl">Conocimiento operativo especializado</div>
              </div>
              <div className="fact">
                <div className="fact-num">Continuidad</div>
                <div className="fact-lbl">La misma dedicación durante la transición</div>
              </div>
              <div className="fact">
                <div className="fact-num">Compromiso</div>
                <div className="fact-lbl">Calidad, trazabilidad y servicio</div>
              </div>
            </div>
            <p className="alianza-note">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              La fórmula oficial y la fecha de la transición a Vylor deben validarse antes de publicar.
            </p>
          </div>

          <div className="alianza-badges">
            <div className="badge-card pioneer-card">
              <div className="logo-slot">
                <span className="logo-text">PIONEER</span>
                <span className="logo-tag">[logo oficial · por confirmar]</span>
              </div>
              <p>Marca para la que Sugarma presta servicios de logística y distribución</p>
            </div>
            <div className="badge-card iso-card">
              <div className="iso-seal">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <div>
                <strong>Certificación ISO 9001</strong>
                <p>Sistema de gestión de la calidad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// Servicios
// =====================================================================
function Servicios() {
  return (
    <section className="servicios" id="servicios">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Servicios</span>
            <h2 style={{ marginTop: 16 }}>Una gestión integral, desde el almacén hasta el destino</h2>
          </div>
          <p>Cubrimos las fases esenciales de la operativa para que cada campaña avance con seguridad, continuidad y control.</p>
        </div>

        <div className="serv-grid">
          {SERVICIOS.map((s, i) => (
            <article id={s.id} key={s.id} className="serv-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="serv-icon">{s.icon}</div>
              <h3>{s.label}</h3>
              <p className="serv-desc">{s.desc}</p>
              <ul className="serv-points">
                {s.points.map(p => (
                  <li key={p}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7"/></svg>
                    {p}
                  </li>
                ))}
              </ul>
              <a href="#contacto" className="serv-link">Consultar este servicio <span className="arr">→</span></a>
            </article>
          ))}
        </div>

        {/* Coordinación de entregas */}
        <div className="cobertura reveal">
          <div className="coverage-photo">
            <img src="assets/camion-carga.webp" alt="Preparación de una expedición de semillas" />
          </div>
          <div className="cobertura-text">
            <span className="eyebrow amber">Cada entrega, coordinada</span>
            <h3>Del almacén al destino acordado</h3>
            <p>Planificamos rutas y cargas, coordinamos a los transportistas y hacemos seguimiento de cada expedición. Para destinos con restricciones, revisamos previamente el acceso, los horarios y la descarga.</p>
            <a href="#contacto" className="btn btn-primary">Cuéntanos tu necesidad <span className="arr">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpainMap() {
  const pins = [
    { x: 240, y: 160, label: 'Madrid', main: true },
    { x: 195, y: 175, label: 'Toledo' },
    { x: 290, y: 185, label: 'Cuenca' },
    { x: 220, y: 215, label: 'Ciudad Real' },
    { x: 270, y: 130, label: 'Guadalajara' },
    { x: 165, y: 130, label: 'Ávila' },
    { x: 195, y: 105, label: 'Segovia' },
    { x: 320, y: 145, label: 'Teruel' },
    { x: 155, y: 175, label: 'Cáceres' },
    { x: 165, y: 220, label: 'Badajoz' },
    { x: 320, y: 220, label: 'Albacete' },
    { x: 360, y: 175, label: 'Valencia' },
  ];
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="Mapa de zona de cobertura en España">
      <defs>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".7" fill="var(--line-2)" />
        </pattern>
      </defs>
      <path d="M50,140 C60,110 90,90 130,80 L170,60 C220,55 260,55 300,60 L340,75 C380,80 410,100 425,130 L430,170 C425,200 410,225 395,245 L375,265 C355,275 330,280 305,278 L275,275 C245,278 215,278 185,275 L155,272 C125,275 100,265 80,245 L65,215 C55,190 48,165 50,140 Z" fill="url(#dots)" stroke="var(--line-2)" strokeWidth="1" />
      <circle cx="240" cy="160" r="140" fill="var(--green)" opacity="0.06" />
      <circle cx="240" cy="160" r="100" fill="var(--green)" opacity="0.10" />
      <circle cx="240" cy="160" r="60" fill="var(--green)" opacity="0.16" />
      {pins.map(p => (
        <g key={p.label} transform={`translate(${p.x}, ${p.y})`}>
          <circle r={p.main ? 10 : 5} fill={p.main ? 'var(--amber)' : 'var(--green)'} stroke="var(--bg)" strokeWidth="2" />
          {p.main && <circle r="20" fill="none" stroke="var(--amber)" strokeWidth="1" opacity=".5" />}
          <text x="10" y="4" fontSize="10" fill="var(--ink-2)" fontWeight="500">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

// =====================================================================
// Casos de éxito
// =====================================================================
function Casos() {
  return (
    <section className="casos" id="casos">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Nuestra respuesta ante cada reto</span>
            <h2 style={{ marginTop: 16 }}>Problemas reales. Soluciones concretas.</h2>
          </div>
          <p>Estos escenarios explican cómo organizamos la respuesta operativa, sin atribuir resultados o métricas que todavía no estén acreditados.</p>
        </div>
        <div className="casos-grid">
          {CASOS.map((c, i) => (
            <article id={c.id} key={c.id} className="caso-card reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="caso-tag">{c.tag}</span>
              <div className="caso-metric">{c.metric}</div>
              <div className="caso-metric-lbl">{c.metricLabel}</div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <a href="#contacto" className="caso-link">Ver cómo lo hacemos <span className="arr">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// Calidad ISO 9001
// =====================================================================
function Calidad() {
  return (
    <section className="testimonials" id="calidad">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Calidad ISO 9001</span>
            <h2 style={{ marginTop: 16 }}>Calidad que se demuestra en cada proceso</h2>
          </div>
          <p>Nuestro sistema de gestión de la calidad certificado refleja el compromiso con el control de la operativa, la satisfacción del cliente y la mejora continua.</p>
        </div>
        <div className="test-grid">
          {QUALITY_ITEMS.map((item, i) => (
            <article className="test quality-card reveal" key={item.n} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="mark">{item.n}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// Soporte — Preguntas frecuentes + consulta de pedidos + atención directa
// =====================================================================
function Soporte() {
  const [open, setOpen] = useState(0);
  const [tracking, setTracking] = useState('');

  return (
    <section className="soporte" id="soporte">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow amber">Soporte</span>
            <h2 style={{ marginTop: 16 }}>Tu pedido, atendido en todo momento</h2>
          </div>
          <p>Respondemos a consultas sobre pedidos, entregas, devoluciones e incidencias con atención directa.</p>
        </div>

        <div className="soporte-grid">
          {/* FAQs */}
          <div id="faqs" className="faq reveal">
            <h3 className="block-title">Preguntas frecuentes</h3>
            <div className="faq-list">
              {FAQS.map((f, i) => (
                <div className={`faq-item ${open === i ? 'open' : ''}`} key={i}>
                  <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true"></span>
                  </button>
                  <div className="faq-a"><div className="faq-a-inner"><p>{f.a}</p></div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="soporte-side">
            {/* Seguimiento de pedidos */}
            <div id="seguimiento" className="side-card reveal">
              <div className="side-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="6" width="14" height="11" rx="1"/><path d="M15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>
              </div>
              <h4>Seguimiento de pedidos</h4>
              <p>Facilítanos el número de albarán o pedido y nuestro equipo te ofrecerá la información disponible.</p>
              <div className="track-form">
                <input type="text" value={tracking} onChange={e => setTracking(e.target.value)} placeholder="Número de pedido o albarán" aria-label="Número de pedido" />
                <a href="#contacto" className="btn btn-primary">Consultar</a>
              </div>
              <p className="track-note">La consulta se completa con atención del equipo; la web no muestra estados automáticos.</p>
            </div>

            {/* Atención directa */}
            <div id="atencion-directa" className="side-card area-card reveal">
              <div className="side-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <h4>Atención directa</h4>
              <p>Para resolver una entrega, devolución o incidencia, indícanos la referencia y una breve descripción.</p>
              <div className="area-actions">
                <a href="#contacto" className="btn btn-primary">Contactar con soporte</a>
              </div>
              <p className="area-note">Una persona del equipo revisará la consulta y coordinará la respuesta.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================================================================
// Contacto (Formulario de contacto)
// =====================================================================
function Contact() {
  const [form, setForm] = useState({ nombre: '', empresa: '', email: '', telefono: '', pedido: '', tipo: '', mensaje: '', acepta: false });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.nombre.trim()) nextErrors.nombre = 'Indica tu nombre';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Correo electrónico no válido';
    if (!form.tipo) nextErrors.tipo = 'Selecciona el tipo de consulta';
    if (!form.acepta) nextErrors.acepta = 'Debes aceptar la política de privacidad';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSent(true);
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Contacto</span>
            <h2 style={{ marginTop: 16 }}>Hablemos de tu operativa</h2>
          </div>
          <p>Si necesitas información sobre un pedido, una entrega o nuestros servicios, envíanos tu consulta y la estudiaremos.</p>
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <div className="info-card">
              <h3>Para darte una respuesta concreta</h3>
              <div className="info-row"><span className="contact-step">01</span><div><div className="lbl">Pedidos y entregas</div><div className="val">Indica el número de pedido o albarán.</div></div></div>
              <div className="info-row"><span className="contact-step">02</span><div><div className="lbl">Incidencias y devoluciones</div><div className="val">Describe el producto afectado y qué ha ocurrido.</div></div></div>
              <div className="info-row"><span className="contact-step">03</span><div><div className="lbl">Servicios</div><div className="val">Cuéntanos el destino, los requisitos de acceso y la necesidad operativa.</div></div></div>
            </div>
            <div className="contact-validation">
              <strong>Datos pendientes antes de publicar</strong>
              <p>Dirección, teléfono, correo electrónico, horario y canal real de envío del formulario.</p>
            </div>
          </div>

          <form className="form reveal" onSubmit={submit} noValidate>
            {sent ? (
              <div className="form-success">
                <h4>Consulta preparada</h4>
                <p>Los datos se han validado en esta maqueta. Falta conectar el formulario al canal real antes de publicar.</p>
              </div>
            ) : (
              <React.Fragment>
                <h3>Enviar consulta</h3>
                <p className="hint">Los campos con asterisco son obligatorios.</p>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-nombre">Nombre <span className="req">*</span></label>
                    <input id="f-nombre" type="text" value={form.nombre} onChange={e => set('nombre', e.target.value)} className={errors.nombre ? 'error' : ''} />
                    {errors.nombre && <div className="err-msg">{errors.nombre}</div>}
                  </div>
                  <div className="field">
                    <label htmlFor="f-empresa">Empresa</label>
                    <input id="f-empresa" type="text" value={form.empresa} onChange={e => set('empresa', e.target.value)} />
                  </div>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-email">Correo electrónico <span className="req">*</span></label>
                    <input id="f-email" type="email" value={form.email} onChange={e => set('email', e.target.value)} className={errors.email ? 'error' : ''} />
                    {errors.email && <div className="err-msg">{errors.email}</div>}
                  </div>
                  <div className="field">
                    <label htmlFor="f-tel">Teléfono</label>
                    <input id="f-tel" type="tel" value={form.telefono} onChange={e => set('telefono', e.target.value)} />
                  </div>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-pedido">Número de pedido o albarán</label>
                    <input id="f-pedido" type="text" value={form.pedido} onChange={e => set('pedido', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="f-tipo">Tipo de consulta <span className="req">*</span></label>
                    <select id="f-tipo" value={form.tipo} onChange={e => set('tipo', e.target.value)} className={errors.tipo ? 'error' : ''}>
                      <option value="">Selecciona…</option>
                      <option value="pedido">Pedido o entrega</option>
                      <option value="incidencia">Incidencia o devolución</option>
                      <option value="servicio">Información sobre servicios</option>
                      <option value="otro">Otra consulta</option>
                    </select>
                    {errors.tipo && <div className="err-msg">{errors.tipo}</div>}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-msg">Mensaje</label>
                  <textarea id="f-msg" value={form.mensaje} onChange={e => set('mensaje', e.target.value)} placeholder="Describe brevemente tu consulta..." />
                </div>
                <div className="field" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 0 }}>
                  <input id="f-acepta" type="checkbox" style={{ width: 18, height: 18, marginTop: 3 }} checked={form.acepta} onChange={e => set('acepta', e.target.checked)} />
                  <label htmlFor="f-acepta" style={{ fontSize: 13, color: 'var(--ink-2)', margin: 0 }}>He leído y acepto la <a href="#" style={{ color: 'var(--green)', textDecoration: 'underline' }}>política de privacidad</a>.</label>
                </div>
                {errors.acepta && <div className="err-msg" style={{ marginTop: 6 }}>{errors.acepta}</div>}
                <div className="submit-row">
                  <p className="legal">Usaremos tus datos únicamente para responder a esta consulta.</p>
                  <button type="submit" className="btn btn-primary">Enviar consulta <span className="arr">→</span></button>
                </div>
              </React.Fragment>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="brand">
              <span className="brand-mark">S</span>
              <span>Sugarma</span>
            </div>
            <p>Almacenamiento, logística y distribución de semillas desde 1983. Trabajamos para Pioneer, próximamente Vylor, con un sistema de gestión de la calidad certificado conforme a ISO 9001.</p>
            <div className="socials" style={{ marginTop: 18 }}>
              <a href="#" aria-label="LinkedIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18.3H5.7V9.7h2.6v8.6Zm-1.3-9.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm11.3 9.8h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3H10V9.7h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2v4.6Z"/></svg></a>
              <a href="#" aria-label="Instagram"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
            </div>
          </div>
          <div>
            <h4>Quiénes somos</h4>
            <ul>
              <li><a href="#mision">Misión y valores</a></li>
              <li><a href="#historia">Historia y equipo</a></li>
              <li><a href="#alianza">Pioneer, próximamente Vylor</a></li>
              <li><a href="#calidad">Calidad ISO 9001</a></li>
            </ul>
          </div>
          <div>
            <h4>Servicios</h4>
            <ul>
              <li><a href="#almacenamiento">Almacenamiento</a></li>
              <li><a href="#logistica">Logística y distribución</a></li>
              <li><a href="#incidencias">Gestión de incidencias</a></li>
              <li><a href="#fincas">Fincas especiales</a></li>
            </ul>
          </div>
          <div>
            <h4>Soporte</h4>
            <ul>
              <li><a href="#faqs">Preguntas frecuentes</a></li>
              <li><a href="#contacto">Formulario de contacto</a></li>
              <li><a href="#seguimiento">Seguimiento de pedidos</a></li>
              <li><a href="#atencion-directa">Atención directa</a></li>
            </ul>
          </div>
        </div>
        <div className="legal-row">
          <div>
            <a href="#">Aviso legal</a>
            <a href="#">Política de privacidad</a>
            <a href="#">Política de cookies</a>
          </div>
          <div>© 2026 Sugarma · Datos fiscales y razón social por confirmar.</div>
        </div>
      </div>
    </footer>
  );
}

function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('sugarma_cookies')) setTimeout(() => setShow(true), 800);
  }, []);
  const close = (mode) => { localStorage.setItem('sugarma_cookies', mode); setShow(false); };
  return (
    <div className={`cookies ${show ? 'show' : ''}`} role="dialog" aria-label="Aviso de cookies">
      <h4>Usamos cookies</h4>
      <p>Utilizamos cookies propias y de terceros para mejorar la navegación y analizar el tráfico. Más en nuestra <a href="#" style={{ color: 'var(--green)', textDecoration: 'underline' }}>Política de cookies</a>.</p>
      <div className="actions">
        <button className="btn btn-primary" onClick={() => close('all')}>Aceptar todas</button>
        <button className="btn btn-secondary" onClick={() => close('essential')}>Solo esenciales</button>
        <button className="btn btn-secondary" onClick={() => close('config')}>Configurar</button>
      </div>
    </div>
  );
}

// =====================================================================
// Tweaks
// =====================================================================
function TweaksPanelLocal({ tweaks, setTweak }) {
  const { TweaksPanel, TweakSection, TweakRadio, TweakToggle } = window;
  if (!TweaksPanel) return null;
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Paleta">
        <TweakRadio value={tweaks.palette} onChange={(v) => setTweak('palette', v)}
          options={[{ value: 'tierra', label: 'Tierra' }, { value: 'oliva', label: 'Oliva' }, { value: 'profundo', label: 'Profundo' }]} />
      </TweakSection>
      <TweakSection label="Tipografía display">
        <TweakRadio value={tweaks.display} onChange={(v) => setTweak('display', v)}
          options={[{ value: 'sans', label: 'Sans (Inter)' }, { value: 'serif', label: 'Serif (Fraunces)' }]} />
      </TweakSection>
      <TweakSection label="Variante de Hero">
        <TweakRadio value={tweaks.heroVariant} onChange={(v) => setTweak('heroVariant', v)}
          options={[{ value: 'split', label: 'Split' }, { value: 'fullbleed', label: 'Full-bleed' }, { value: 'editorial', label: 'Editorial' }]} />
      </TweakSection>
      <TweakSection label="Datos por confirmar">
        <TweakToggle value={tweaks.markers} onChange={(v) => setTweak('markers', v)} label="Resaltar lo pendiente" />
      </TweakSection>
    </TweaksPanel>
  );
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
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', revealInView, { passive: true });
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

  return (
    <React.Fragment>
      <Notice />
      <Header />
      <main>
        <Hero variant={tweaks.heroVariant} />
        <Quienes />
        <Alianza />
        <Servicios />
        <Casos />
        <Calidad />
        <Soporte />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
      <TweaksPanelLocal tweaks={tweaks} setTweak={setTweak} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

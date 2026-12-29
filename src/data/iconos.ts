// Trazos de los iconos (viewBox 0 0 24 24).
export const ICONOS = {
  almacen: '<path d="M3 21V9l9-6 9 6v12"/><path d="M3 21h18"/><path d="M9 21v-6h6v6"/><path d="M9 12h6"/>',
  camion:
    '<rect x="1" y="6" width="14" height="11" rx="1"/><path d="M15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  aviso:
    '<path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  finca: '<path d="M3 20h18"/><path d="M5 20V9l4-3 4 3v11"/><path d="M13 20v-6l4-3 2 1.5V20"/><path d="M8 12h.01M8 15h.01"/>',
  flecha: '<path d="m6 9 6 6 6-6"/>',
  atencion: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  escudo: '<path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/>',
  visto: '<path d="m5 12 5 5L20 7"/>',
  candado: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  lugar: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  telefono:
    '<path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5A16.4 16.4 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3h3a1.5 1.5 0 0 1 1.5 1.2l.7 3a1.5 1.5 0 0 1-.4 1.4L7.8 10a13 13 0 0 0 6.2 6.2l1.4-1.5a1.5 1.5 0 0 1 1.4-.4l3 .7a1.5 1.5 0 0 1 1.2 1.5Z"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
} as const;

export type NombreIcono = keyof typeof ICONOS;

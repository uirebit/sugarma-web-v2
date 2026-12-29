// Lo que la web dice y el cliente todavía no ha acreditado. Cuando se confirme algo,
// se borra su línea; mientras siga aquí, la compilación de producción falla.
export const SIN_CONFIRMAR = [
  // Esta línea no se borra: el cliente ha pedido que la palabra no aparezca nunca.
  { patron: /Corteva/gi, motivo: 'Palabra que el cliente no permite: Corteva' },
  { patron: /ISO 9001/g, motivo: 'Certificación ISO 9001: falta revisar el certificado' },
  { patron: /Pioneer/gi, motivo: 'Marca Pioneer: falta la autorización escrita' },
  { patron: /Vylor/gi, motivo: 'Cambio de Pioneer a Vylor: falta la confirmación oficial' },
  { patron: /todavía no estén acreditados/g, motivo: 'Texto de casos con una nota interna' },
  { patron: /href="#"/g, motivo: 'Enlaces sin destino (textos legales y redes sociales)' },
];

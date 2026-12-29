import type { NombreIcono } from './iconos';

interface Servicio {
  id: string;
  label: string;
  desc: string;
  points: string[];
  icono: NombreIcono;
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'almacenamiento', label: 'Almacenamiento',
    desc: 'Gestionamos la recepción, ubicación, conservación y preparación del producto con procedimientos orientados a preservar su calidad.',
    points: ['Identificación y control de lotes', 'Gestión y rotación de existencias', 'Preparación de pedidos y trazabilidad'],
    icono: 'almacen',
  },
  {
    id: 'logistica', label: 'Logística y distribución',
    desc: 'Coordinamos el transporte desde el almacén hasta cada punto de entrega según las necesidades del pedido y la campaña.',
    points: ['Planificación de rutas y entregas', 'Coordinación con transportistas', 'Seguimiento y confirmación de entrega'],
    icono: 'camion',
  },
  {
    id: 'incidencias', label: 'Gestión de incidencias',
    desc: 'Actuamos ante errores de pedido, entregas fallidas, daños en transporte o devoluciones, documentando cada caso hasta su resolución.',
    points: ['Evaluación de la incidencia', 'Coordinación de la solución', 'Seguimiento hasta el cierre'],
    icono: 'aviso',
  },
  {
    id: 'fincas', label: 'Entregas de acceso especial',
    desc: 'Preparamos soluciones para destinos con restricciones de acceso, horarios concretos o necesidades particulares de descarga.',
    points: ['Coordinación previa del acceso', 'Adaptación a horarios y protocolos', 'Confirmación y registro de recepción'],
    icono: 'finca',
  },
];

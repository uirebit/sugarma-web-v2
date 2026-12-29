// Vercel define VERCEL_ENV en cada despliegue. Fuera de Vercel manda ENTORNO.
// Si no hay ninguno, se trata como producción: es la opción más estricta.
export function esProduccion() {
  return (process.env.VERCEL_ENV ?? process.env.ENTORNO ?? 'production') === 'production';
}

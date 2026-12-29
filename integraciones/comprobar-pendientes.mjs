import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esProduccion } from './entorno.mjs';
import { SIN_CONFIRMAR } from './sin-confirmar.mjs';

/**
 * Revisa el HTML ya compilado y busca notas internas (componente Pendiente) y
 * afirmaciones sin confirmar (sin-confirmar.mjs). En producción, la compilación falla
 * si queda alguna; en vista previa, solo las enumera.
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function comprobarPendientes() {
  return {
    name: 'comprobar-pendientes',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const archivos = (await readdir(raiz, { recursive: true })).filter((f) => f.endsWith('.html'));
        const avisos = [];

        for (const archivo of archivos) {
          const html = await readFile(join(raiz, archivo), 'utf8');
          const pagina = relative('.', archivo);
          for (const [, motivo] of html.matchAll(/data-pendiente="([^"]*)"/g)) {
            avisos.push(`${pagina}: ${motivo}`);
          }
          for (const { patron, motivo } of SIN_CONFIRMAR) {
            const veces = html.match(patron)?.length ?? 0;
            if (veces > 0) avisos.push(`${pagina}: ${motivo} (${veces})`);
          }
        }

        if (avisos.length === 0) return;
        const lista = avisos.map((a) => `  - ${a}`).join('\n');
        if (esProduccion()) {
          throw new Error(`No se puede publicar: quedan datos por confirmar.\n${lista}`);
        }
        logger.warn(`Quedan datos por confirmar antes de publicar:\n${lista}`);
      },
    },
  };
}

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import comprobarPendientes from './integraciones/comprobar-pendientes.mjs';

export default defineConfig({
  site: 'https://sugarma.es',
  output: 'static',
  integrations: [sitemap(), comprobarPendientes()],
});

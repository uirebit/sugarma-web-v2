// Compila la web aunque queden datos por confirmar. Solo para revisarla, nunca para publicarla.
import { build } from 'astro';

process.env.ENTORNO = 'preview';
await build({});

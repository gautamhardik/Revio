// Bundles frontend/src into frontend/app.js and frontend/app.css, and copies the fonts.
import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as esbuild from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const modules = path.join(here, '../node_modules');

await mkdir(path.join(here, 'fonts'), { recursive: true });
await copyFile(path.join(modules, '@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff2'), path.join(here, 'fonts/bagel-fat-one.woff2'));
await copyFile(path.join(modules, '@fontsource-variable/onest/files/onest-latin-wght-normal.woff2'), path.join(here, 'fonts/onest.woff2'));

const options = {
  entryPoints: { app: path.join(here, 'src/main.js') },
  outdir: here,
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  legalComments: 'inline',
  charset: 'utf8',
  external: ['*.woff2'],
  logLevel: 'info'
};

if (process.argv.includes('--watch')) await (await esbuild.context(options)).watch();
else await esbuild.build(options);

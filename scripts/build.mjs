// Empaqueta la app web en www/ (lo que Capacitor mete en la APK).
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const buildNum = Number(process.env.BUILD_NUMBER || 0);
const version = buildNum ? `${pkg.version.split('.').slice(0, 2).join('.')}.${buildNum}` : pkg.version;

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
cpSync('web', 'www', { recursive: true });
for (const w of [400, 700, 800, 900]) cpSync(`node_modules/@fontsource/nunito/files/nunito-latin-${w}-normal.woff2`, `www/fonts/nunito-${w}.woff2`);
await build({
  entryPoints: ['src/main.js'], bundle: true, outfile: 'www/app.js', format: 'iife', target: 'es2020', minify: true,
  define: { __VERSION__: JSON.stringify(version), __BUILD__: String(buildNum) },
});
console.log('www listo', version);

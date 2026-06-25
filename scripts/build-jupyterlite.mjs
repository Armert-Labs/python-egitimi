import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const OUTPUT_MARKER = 'public/jupyterlite/repl/index.html';

if (existsSync(OUTPUT_MARKER)) {
  console.log('JupyterLite zaten mevcut, atlanıyor');
  process.exit(0);
}

const UV = '/Users/armert/.local/bin/uv';

const result = spawnSync(
  UV,
  [
    'run',
    '--with', 'jupyterlite-core==0.7.*',
    '--with', 'jupyterlite-pyodide-kernel==0.7.*',
    'jupyter', 'lite', 'build',
    '--output-dir', 'public/jupyterlite',
  ],
  { stdio: 'inherit' }
);

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log('JupyterLite → public/jupyterlite');

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

if (fs.existsSync(dist)) {
  const stat = fs.lstatSync(dist);

  if (stat.isSymbolicLink() || !stat.isDirectory()) {
    throw new Error('Unsafe build output directory');
  }

  fs.rmSync(dist, {
    recursive: true,
    force: true,
  });
}

const tsc = require.resolve('typescript/bin/tsc');

const result = spawnSync(
  process.execPath,
  [
    tsc,
    '--project',
    path.join(root, 'tsconfig.json'),
    '--noEmitOnError',
  ],
  {
    cwd: root,
    stdio: 'inherit',
    windowsHide: true,
  },
);

if (result.error) {
  console.error('TypeScript execution failed');
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (!fs.existsSync(path.join(dist, 'main.js'))) {
  console.error('Compiled entry point missing');
  process.exit(1);
}

console.log('ecorose backend build completed.');
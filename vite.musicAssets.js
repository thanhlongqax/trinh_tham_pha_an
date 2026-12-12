import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const projectRoot = resolve(process.cwd());
const sourceDir = resolve(projectRoot, 'music');
const publicMusicDir = resolve(projectRoot, 'public', 'music');

function syncMusicAssets() {
  if (!existsSync(sourceDir)) return;
  mkdirSync(publicMusicDir, { recursive: true });
  cpSync(sourceDir, publicMusicDir, { recursive: true });
}

export function musicAssets() {
  return {
    name: 'music-assets',
    buildStart: syncMusicAssets,
    configureServer: syncMusicAssets,
    configurePreviewServer: syncMusicAssets,
  };
}

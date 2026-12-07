// main.ts — the entrypoint the grader runs (Node 22, stdlib only, no network).
// It copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from
// vendor/makefun-game.ts. It writes inside the output directory only, never
// removes, renames or recreates the output directory itself, and writes the
// same bytes on every run.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot: string = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function copyIntoOut(name: string): void {
  const src: string = join(repoRoot, name);
  const dest: string = join(outDir, name);
  if (!existsSync(src)) {
    throw new Error(`missing ${name}/ in repository`);
  }
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyIntoOut('game');
copyIntoOut('screenshots');

const dossier: string = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// Gobble Dash — make.fun entry program (program/v1, Node 22).
// It hands the game in: copies game/ and screenshots/ from this repository
// into the output directory and writes the dossier buildDossier builds
// from them, byte for byte the one the gate expects. It runs twice and
// both runs write the same bytes. It never removes the output directory
// itself (the grader mounts it); it only clears what is inside it.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function clearContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function handIn(): void {
  const gameDir = join(repoDir, 'game');
  const shotsDir = join(repoDir, 'screenshots');
  if (!existsSync(gameDir)) throw new Error(`game/ not found under ${repoDir}`);
  if (!existsSync(shotsDir)) throw new Error(`screenshots/ not found under ${repoDir}`);

  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);

  cpSync(gameDir, join(outDir, 'game'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Gobble Dash handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outDir}`);
}

handIn();

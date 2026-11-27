// Hearth & Ledger — the hand-in program (Node 22, standard library only).
//
// The site is this repository's app/ folder: plain static files a browser
// opens at app/index.html (ES modules, CSS, no build step), its content held
// in its own files — nothing it runs, styles or shows loads over the network.
// This program hands it in: it copies app/ and screenshots/ from beside
// this file to /output and writes /output/dossier.json, the summary the
// judge reads (the screenshots, the first load's files and bytes, and the
// source), with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to
// be byte for byte what its own copy writes.
//
// Serve the site locally to look at it first (any static server works):
//   python3 -m http.server 8080 --directory app
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
}

// The dossier is written next: buildDossier from vendor/makefun-frontend.ts
// reads back what was just copied into /output and writes dossier.json.
// The caps mirror the scorer's own: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all.
// buildDossier refuses anything past them, so a bad hand-in fails loudly
// here instead of silently at the gate. The run is deterministic: same
// files in, same bytes out, so the grader's two runs agree.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

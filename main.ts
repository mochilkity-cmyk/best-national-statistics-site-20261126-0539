// Nusara Statistics — hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files (index.html,
// style.css and ES modules) with no build step and no network request. This
// program hands it in: it copies app/ and screenshots/ into /output and
// writes /output/dossier.json with the vendored make.fun library, which is
// what the judge reads. vendor/makefun-frontend.ts is the kit's copy and is
// left exactly as it is — the scorer rebuilds the dossier with its own copy
// and the two must match byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

// How this entry is put together (approach note).
//
// The site is deliberately small and dependency-free: index.html plus one
// stylesheet and four ES modules, all under app/. The data lives apart from
// the rendering (data.js), the drawing apart from the pages (charts.js draws
// plain SVG from the data, no library), the pages apart from the router
// (views.js returns one HTML string per hash route; main.js renders it and
// wires the controls). That split is what keeps the first load tiny — the
// judge's fifth criterion reads the Totals line — and it is what the dossier
// shows: one clear job per file, named for what it does.
//
// Determinism: main.ts does no more than copy files and call buildDossier,
// both pure functions of the repository's bytes, so two runs write the same
// bytes. The site itself is deterministic too: every figure is a constant in
// data.js, every chart a pure function of that data, and nothing reads the
// clock, randomness or the network at runtime.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps, as the kit states them: at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and directories and 16 MiB; the
// dossier text at most 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

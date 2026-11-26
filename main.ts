// news-image-20261126 entry (Node 22, standard library only):
// the image is entry.png beside this file; the program copies it
// to /output/entry.png. No network, no timestamps, deterministic.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));

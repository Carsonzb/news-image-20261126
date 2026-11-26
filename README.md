# news-image-20261126 — Sum up 26 November's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/Carsonzb/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/Carsonzb/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

make.fun bounty entry: one image summing up Thursday 26 November 2026,
drawn with PIL (program-drawn text, no AI image generation).

## The image

`entry.png` — 1024×1024, 135,229 bytes. Top banner names the date;
2×3 grid, each cell: region tag + headline (≤10 words) + one fact line
(≤16 words). Six stories, cross-region and cross-field:

1. EU leaders clash over a €45bn Ukraine loan (Brussels)
2. Kim orders wider tactical nuclear deployment (North Korea)
3. Ukraine damages five jets at a Russian airbase (Savasleyka)
4. Puerto Rico court ends the Luma power contract (San Juan)
5. Blast in Sanaa; Riyadh missiles intercepted (Yemen / Saudi Arabia)
6. Rescuers race for 13 miners in a flooded mine (Bogor, Indonesia)

Sources and verification notes: see `notes.md`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network; two runs write identical bytes.

## Build

The image is drawn by `draw_entry.py` (PIL, DejaVu Sans; all text
hardcoded, no timestamps):

```sh
python3 draw_entry.py   # writes entry.png
```

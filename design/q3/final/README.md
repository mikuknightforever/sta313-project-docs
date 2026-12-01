# Q3 final · Window story

A standalone page based on Q3interaction1.docx, with a window opening, Figure 1a (duration mix), Figure 1b (long-term share), and the regional Figure 2 chapter.

Run `python3 serve.py` from the repository root and open `design/q3/final/index.html`.

The first click starts the window-to-night sequence. The research question then remains on screen until a second click or keyboard activation. Only then does the arc straighten into the chart time axis. Skip intro and Replay opening are available. Reduced motion preserves the separate question stop without animation.

The room artwork comes from the supplied document. `window-mask.svg` removes its original window view. The separate transparent skyline is derived with image-assisted background removal from `design/toronto picture/toronto-soft-blush-sunset-sharp-4k.png` on main (3840 × 3149 source; 1385 × 1136 transparent output). This replaces the previous rough polygon cutout.

The compact chart panel reads the existing Ontario OW CSV directly. It includes count/share controls, individual duration bands, a highlighted 2009–2019 interval, the pandemic band, and synchronized quarterly tooltips. Focus either chart and use arrow keys, Home or End to inspect quarters. D3 7.9.0 is bundled with its ISC licence.

## Regional chapter

“Explore regional differences” continues Figure 1 into Figure 2. The four actual SVG bands split into paper strips, rotate and regroup into the filled-map silhouettes. The planar map then interpolates to the existing relief projection; its height and five difference colours use the original CMA calculations. The transition is explicitly narrative, not a mapping of quarterly values to regions. Reduced-motion users go directly to the completed map.

`regions.html` hosts the bundled regional renderer in a same-origin frame, with a story-only stylesheet and API gated by `data-story="regions"`. The original prototype retains its controls. The story offers only the filled map, period presets/range selection, and CMA details. Selection smoothly makes room for the detail panel; on narrow screens the details appear below the map. Closing details restores the centered map. The existing shared state continues to carry the selected CMA for the original linked analyses.

The illustrative land partitions are not census boundaries. The 14 mainland areas and separate Thunder Bay inset retain the original labels and real CMA values. Exact census boundaries, other map modes, and Figures 3/5 are not exposed in this chapter.

## Submission

Published in `design/q3/final/` to match the team’s `design/q2/final/` convention. Migrated from the reviewed Q3 window story at commit `02b0616590b5ec1f990c822d609bc2eeb014bd63`. Runtime scripts, D3 and its licence, skyline assets, and the illustrative filled-map geometry are included here. The page continues to read the repository’s shared datasets and `design/q3/data/` unemployment data through relative paths. No build step is required.

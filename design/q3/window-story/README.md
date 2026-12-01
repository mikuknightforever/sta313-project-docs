# Q3 · Window story

A standalone page based on Q3interaction1.docx, with a window opening followed by Figure 1a (duration mix) and Figure 1b (long-term share).

Run `python3 serve.py` from the repository root and open `design/q3/window-story/index.html`.

The first click starts the window-to-night sequence. The research question then remains on screen until a second click or keyboard activation. Only then does the arc straighten into the chart time axis. Skip intro and Replay opening are available. Reduced motion preserves the separate question stop without animation.

The room artwork comes from the supplied document. `window-mask.svg` removes its original window view. The separate transparent skyline is derived with image-assisted background removal from `design/toronto picture/toronto-soft-blush-sunset-sharp-4k.png` on main (3840 × 3149 source; 1385 × 1136 transparent output). This replaces the previous rough polygon cutout.

The compact chart panel reads the existing Ontario OW CSV directly. It includes count/share controls, individual duration bands, a highlighted 2009–2019 interval, the pandemic band, and synchronized quarterly tooltips. Focus either chart and use arrow keys, Home or End to inspect quarters. D3 7.9.0 is bundled with its ISC licence.

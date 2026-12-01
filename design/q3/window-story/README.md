# Q3 · A window into time

A separate interactive page based on Q3interaction1.docx. Its final scope is the supplied window opening followed by Figure 1a (duration mix) and Figure 1b (long-term share).

Run `python3 serve.py` from the repository root and open `design/q3/window-story/index.html`.

The supplied window image is rendered in registered CSS layers. The city silhouette is clipped from that same image, allowing the interior to fade while the skyline scales and darkens. One click starts a six-second sequence. Sun and moon follow an arc, the research question fades in, and the arc straightens into the measured chart time axis. Skip intro and Replay opening are available. Reduced-motion preferences skip the animated sequence.

The charts read the existing Ontario OW CSV directly. They retain the count/share controls, individual duration bands, three period highlights, pandemic band and synchronized quarterly inspection. Keyboard users can use the quarter slider. D3 7.9.0 is bundled with its ISC licence to avoid a runtime CDN dependency.

The opening artwork comes from the supplied document. The city mask is a traced CSS silhouette. Monthly unemployment and regional maps are outside this page's final requested two-chart scope.

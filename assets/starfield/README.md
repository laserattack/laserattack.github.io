# Starfield

Based on Dave Kerr's ready-made Starfield:
https://github.com/dwmkerr/starfield

Original source: https://raw.githubusercontent.com/dwmkerr/starfield/master/starfield.js
Retrieved on 2026-12-26. Kept locally so visitors need no external CDN.

Local changes: size the canvas to its container, use small lavender stars
on a transparent background, draw immediately, and allow pause/resume without
regenerating stars or creating duplicate timers. The seasonal loader uses
a strip matching the garland's 34px height and position, slower motion,
and pauses for hidden pages or reduced motion.

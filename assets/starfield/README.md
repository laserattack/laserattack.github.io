# Starfield

Based on Dave Kerr's ready-made Starfield:
https://github.com/dwmkerr/starfield

Original source: https://raw.githubusercontent.com/dwmkerr/starfield/master/starfield.js
Retrieved on 2026-12-26. Kept locally so visitors need no external CDN.

Local changes: size the canvas to its container, use small lavender stars
on a transparent background, draw immediately, and allow pause/resume without
regenerating stars or creating duplicate timers. The initializer in
assets/js/page-top-decoration.js uses a 34px strip, slower motion, and pauses
for hidden pages or reduced motion. It selects which effect to show based on
the date or the page-top-decoration query parameter. Both page layouts load
the Starfield library and decoration controller with defer, so the browser
fetches them in parallel and executes them in order without a loading waterfall.
Starfield-specific styles live in assets/starfield/starfield.css, linked in
both layouts alongside the lightrope stylesheet. Shared decoration positioning
and the reserved space remain in assets/page.css.

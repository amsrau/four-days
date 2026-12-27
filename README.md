# Four days, four letters

One page that grows by a letter a day. The site is the `docs/` folder: plain HTML, no build step. GitHub Pages serves it from the main branch, `/docs` folder.

## Add a day
1. In `docs/index.html`, copy the `<article class="day" id="day-1">` block and give it the next number. Keep every section `id` unique.
2. Give each section a `data-t` title. The contents list builds itself from these.
3. In `DAYS`, set `live:true` for that day. The tab turns on and becomes the page people land on.
4. In `THREADS`, point the related links at your new section ids. They turn into links once the day is live.
5. Footnotes: write each as `<li id="n-x">` and its number in the text as `<sup><a href="#n-x" id="r-x">`. On wide screens they appear in the right margin by themselves. Give one with a chart or table `class="big"` so it also stays at the foot.
6. Side remarks: write `<aside class="box">` right after the paragraph it belongs to. It moves to the right panel on wide screens.
7. Put audio and video in `docs/media/`.

## Remake the audio and video
`build/` holds the narration text, the video scenes and the two scripts (`voice.py`, then `render.js` and ffmpeg).

## Short and full read
The page opens in the short read. Mark detail with `class="more"` (full read only) and its one-line version with `class="brief"` (short read only).

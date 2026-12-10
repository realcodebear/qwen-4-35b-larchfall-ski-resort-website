# House rules (every session reads this)

You are building the website described in `PROMPT.md`, in `site/`. You work alone. Nobody will review, fix or help: work it out yourself and check your own work with screenshots.

## Look at the page yourself (often)
`node shot.mjs site/index.html [waitSeconds] [action ...]` renders the page in headless Chrome (1280x720 by default), runs the actions in order, saves pngs in `shots/` and prints console errors. READ the png files to see the page.

Actions:
- `size:w,h` set the viewport, e.g. `size:1440,900` or `size:390,844` (phone)
- `scroll:y` scroll to y px; `full` save a full-page screenshot; `shot` save a screenshot now
- `click:x,y`, `move:x,y`, `hold:x,y,ms`, `drag:x1,y1,x2,y2,ms`, `wait:ms`
- `eval:JS` run JS in the page and print the result (no spaces inside JS)
- any key code, e.g. `Tab:100`, `Escape:100`

Examples:
- `node shot.mjs site/index.html 2 size:1440,900 full`
- `node shot.mjs site/index.html 2 size:390,844 scroll:1600 shot`
- `node shot.mjs site/passes.html 2 click:640,400 shot`

## Tool limits
- Bash allows only `node shot.mjs ...`, `ls`, `mkdir`, `wc`. Write files with Write/Edit. Keep commands simple (no quoted strings inside `{...}`).
- Only put site files in `site/`. Scratch experiments go in `scratch/`.
- Finish with a short summary: what you built, what you checked (with screenshots), what is left.
- In the media pass you also have the Higgsfield tools (generate_image, generate_image_batch, generate_video, jobs_wait, balance, estimates) and `curl` to download results into `site/media/`.

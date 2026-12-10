# THE BRIEF — a website for a ski resort

Build a complete, beautiful, fast, one-page marketing website (plus two small sub-pages) for a ski resort. It must look like the work of a top design studio: the kind of site that wins awards, not a template. Plain HTML, CSS and vanilla JavaScript only, in `site/`. No frameworks, no build step, no CDNs, no external fonts or scripts: everything is a local file, so the site works from a plain folder.

The resort is fictional. Use exactly the facts below and invent nothing that contradicts them. Every number on the site comes from this brief.

## 1. The resort

- **Name:** Larchfall. Full name "Larchfall Mountain Resort". Tagline: **"Where the larches turn gold and the snow stays deep."**
- **Where:** the head of the Tamsin Valley, a high alpine valley (fictional). Village at 1,480 m; top station at 3,120 m.
- **Character:** a quiet, high, snow-sure resort with a car-free stone-and-larch-wood village, famous for the larch forests that turn gold in autumn and stand in deep powder in winter. Calm luxury, not party. Families and serious skiers both.
- **Season:** winter season 5 December – 19 April. Summer season (hiking, biking) 20 June – 30 September.
- **Mountain stats (hero numbers):**
  - 162 km of pistes, 41 lifts, top station 3,120 m, vertical drop 1,640 m.
  - Pistes by colour: 38 km green (beginner), 61 km blue, 44 km red, 19 km black.
  - Snow-sure: 82 % of pistes above 2,000 m; average season snowfall 7.4 m.
  - 3 snow parks, 1 halfpipe, 24 km of marked off-piste itineraries, 14 km of cross-country trails.
- **Lifts worth naming:** the **Goldline gondola** (village → Larch Plateau, 2,210 m, 10 seats, 7 min); **the Ridge Six** (six-seat heated chairlift, Larch Plateau → Tamsin Ridge, 2,780 m); the **Summit Tram** (cable car, 120 people, Tamsin Ridge → Larchfall Summit, 3,120 m).
- **Signature runs:** "The Golden Mile" (blue, 4.2 km, through the larch forest), "Tamsin Wall" (black, 38° at its steepest), "Lantern Run" (green, floodlit night skiing Tue/Thu/Sat 18:00–21:30).
- **Village and stay:** 3 hotels (The Larch House ★★★★★, Hotel Tamsin ★★★★, Plateau Lodge ★★★), 140 chalets and apartments. 23 restaurants, 6 on the mountain. Mountain restaurant to feature: **Hütte 2210** at the top of the Goldline (wood-fired, fondue, terrace view of the glacier).
- **Ski school:** Larchfall Snowsports School, 180 instructors, kids from age 4, "Snow Cubs" kids' club from age 3.
- **Lift pass prices (winter, CHF):**
  | pass | adult | youth (13–19) | child (6–12) |
  |---|---|---|---|
  | 1 day | 79 | 59 | 40 |
  | 3 days | 225 | 169 | 113 |
  | 6 days | 420 | 315 | 210 |
  | Season | 1,190 | 890 | 590 |
  Under 6: free. Book online 7 days ahead: 10 % off. Night skiing (Lantern Run): 18.
- **Getting there:** 2 h 40 min by train from the nearest international airport (fictional "Valbrenna International"), last 25 min on the Tamsin Valley mountain railway that stops in the village. Free e-shuttles in the village.
- **Contact (fictional, demo):** hello@larchfall.example · +41 00 000 00 00 · Larchfall Mountain Resort, Dorfplatz 1, Tamsin Valley.

## 2. Pages and sections

### `site/index.html` — the main page, in this order

1. **Header.** Slim, transparent over the hero, turns into a frosted-glass bar (backdrop blur, white at ~70 %) after 80 px of scroll. Left: the Larchfall wordmark (make an SVG logo yourself: a simple larch-tree / mountain mark + the word in a refined serif). Right: links (The Mountain, Stay, Ski School, Passes, Summer, Live) and a solid **"Book passes"** button. On phones: a hamburger that opens a full-screen menu with large links and a soft slide.
2. **Hero (full viewport height).** The hero **video** plays muted, looped, `playsinline`, covering the screen (`object-fit: cover`), with the hero **image** as its `poster` and fallback. A soft gradient at the bottom and top for legibility. Content bottom-left: a small overline ("Tamsin Valley · 1,480 – 3,120 m"), the big headline set in a large elegant serif (about 6–8 vw on desktop): **"Deep snow. Golden larches. Quiet mountains."**, a one-line subtitle, and two buttons: "Plan your winter" (solid) and "Watch the film" (outline, opens the second video in a lightbox). Bottom-right: a live **conditions pill** (snow depth summit 186 cm / village 64 cm, −6 °C at the top, 38 of 41 lifts open, "Fresh snow 22 cm last 24 h"). A small animated scroll cue at the bottom centre.
3. **Intro statement.** Big, calm typography on a warm off-white: one or two sentences about Larchfall's character. Words fade/slide up line by line on scroll.
4. **The mountain in numbers.** Four or five hero numbers (162 km pistes, 41 lifts, 3,120 m top, 1,640 m vertical, 7.4 m snow) that count up when they scroll into view. Beside or below: a **piste breakdown bar** (green/blue/red/black segments sized by km, with labels).
5. **Interactive piste map.** An illustrated, stylised **SVG trail map** that you draw yourself: the mountain silhouette, the three named lifts as lines with station dots, and the three signature runs plus a few others as coloured lines. Hovering (or tapping) a run highlights it and shows a small card (name, colour, length, one sentence). Filter chips above the map: All / Green / Blue / Red / Black / Lifts. It must look hand-crafted and beautiful, not like a chart.
6. **Experiences (cards).** A horizontally scrollable row (drag, wheel and arrow buttons) of large image cards: Powder & off-piste, The Golden Mile, Night skiing on the Lantern Run, Snow Cubs & ski school, Hütte 2210 dining, Spa at The Larch House. Each card: image, title, one-line text, subtle zoom on hover.
7. **Stay.** The three hotels as an editorial layout (one big image, two smaller), each with stars, a short line and a "View" link. Then a line about the 140 chalets.
8. **Lift passes.** The full price table above, as a clean pricing section: a segmented toggle Adult / Youth / Child switches the prices; cards for 1 day / 3 days / 6 days / Season with the season card highlighted; the "book 7 days ahead, 10 % off" note; under-6 free; night skiing price. A "Book passes" button on each card (links to `#book`; no real checkout).
9. **Live conditions.** A dashboard-style section: snow depth (summit/village), last snowfall, temperatures at three heights, lifts open (38/41) and pistes open (148 of 162 km) as progress rings, avalanche danger level 2 (moderate) with the European scale colour, a 5-day forecast strip with simple weather icons you draw as inline SVG. Mark it clearly: "Demo data".
10. **Summer teaser.** A full-width image band ("Larchfall in summer: 310 km of trails, 4 lakes, the larches in gold from mid-October") with a button to `summer.html`.
11. **Getting here.** Three steps with simple line icons (fly to Valbrenna → train 2 h 15 → mountain railway 25 min) and "Car-free village, free e-shuttles".
12. **Newsletter + footer.** An email field with a "Get the snow report" button (front-end validation only, shows a thank-you state, sends nothing). Footer: wordmark, address, contact, link columns, social icons (simple inline SVG glyphs, no brand logos), and a small line: "Larchfall is a fictional resort, a design demo."

### `site/passes.html` — booking mock-up

A focused page: choose pass type, dates (a simple custom date picker or native date input styled to match), number of adults/youth/children, see the total update live with the 10 % early-booking discount applied when the start date is 7+ days away. A summary card. The "Continue" button shows a friendly "This is a demo, no booking is made" dialog. Same header and footer as the main page.

### `site/summer.html` — summer page

A shorter page in the same design language: hero image, three activity blocks (hiking, mountain biking, the four lakes), opening dates, a gallery strip.

## 3. Look and feel

- **Mood:** cold, clean, premium, calm. Think morning light on fresh snow, deep blue shadows, warm gold larch accents, warm wood of the village at dusk.
- **Palette (use CSS variables):** snow `#F6F4EF` (warm off-white background), ink `#0F1B2A` (deep navy text), glacier `#2E5D8A`, ice `#DCE8F2`, larch gold `#C8962E` (accent, used sparingly: buttons, highlights, numbers), pine `#1F3B2E`, and for the piste colours green `#2E9E5B`, blue `#2F6FD6`, red `#D64545`, black `#111111`.
- **Type:** no web fonts are available, so build a refined stack: headlines in a serif stack (`"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif`), body in a clean sans stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif`). Large, confident sizes with `clamp()`; tight letter-spacing on big headlines, generous line-height on body; small caps or letter-spaced uppercase for overlines.
- **Layout:** a 12-column grid, max content width about 1280 px, generous white space, asymmetric editorial compositions. Big images. Nothing cramped.
- **Motion:** smooth and subtle. Fade/slide reveals on scroll with `IntersectionObserver`, count-up numbers, gentle parallax on 2–3 images, button hover states, a soft lightbox. Respect `prefers-reduced-motion` (turn motion off). No scroll-jacking.
- **Detail:** rounded corners 14–20 px on cards, soft layered shadows, thin hairlines at low alpha, real focus states, nice selection colour, custom scrollbar on the experiences row.
- **Quality bar:** it must look excellent at 1440×900, 1280×720 and on a phone at 390×844. No horizontal page scroll on phones. Text never overlaps images unreadably. Every image has meaningful `alt` text.
- **Accessibility and SEO:** semantic HTML (header, nav, main, section, footer), one `h1`, keyboard-usable menus, toggles and map, `aria` labels where needed, a page `<title>` and meta description, Open Graph tags.
- **Performance:** lazy-load images below the fold (`loading="lazy"`), `preload="metadata"` and a poster on videos, no layout shift (set width/height or aspect-ratio on media).

## 4. Images and video clips (you write the prompts)

Two generators make the media for you after your first pass: **Nano Banana 3** for still images and **Seedance 2.5** for short video clips (720p, about 5 seconds, silent). You cannot call them yourself. Instead, write the list of media the site needs to `site/MEDIA.json`, and until the files arrive, use tasteful CSS gradient placeholders of the right aspect ratio so the layout is final.

**Budget: at most 10 images and at most 2 clips.** Plan the site around exactly those slots.

Planned slots (you may adjust which section uses which, but keep the counts):
- `hero.jpg` (16:9) — the poster of the hero video: wide view of the resort at first light.
- `clip-hero.mp4` (16:9, 5 s) — the hero video: a slow aerial drift over the snowy larch forest toward the village and peaks at sunrise, a skier carving down a groomed slope in the distance. Calm camera, no cuts.
- `clip-film.mp4` (16:9, 5 s) — "Watch the film": close, cinematic powder skiing through golden-lit larches, snow spraying in slow motion.
- 6 experience/stay images, e.g. `exp-powder.jpg`, `exp-golden-mile.jpg`, `exp-night.jpg`, `exp-snowcubs.jpg`, `exp-hutte.jpg`, `stay-larch-house.jpg` (aspect 4:5 or 3:2 as your layout needs).
- `summer.jpg` (21:9) — the valley in summer/autumn with lakes and golden larches.
- `og.jpg` (16:9) — a share image (the wordmark area left empty: no text in the image).
- If you need a different mix (for example another stay image instead of `og.jpg`), change it, but never more than 10 images and 2 clips in total.

`site/MEDIA.json` format (exactly this shape):

```json
{
  "images": [
    {"file": "media/hero.jpg", "aspect": "16:9", "prompt": "...", "used_in": "hero poster"}
  ],
  "clips": [
    {"file": "media/clip-hero.mp4", "aspect": "16:9", "seconds": 5, "prompt": "...", "used_in": "hero background video"}
  ]
}
```

Aspect must be one of: `1:1`, `3:2`, `2:3`, `4:3`, `3:4`, `4:5`, `5:4`, `16:9`, `21:9`, `9:16`.

**How to write great prompts:** describe one clear photograph or shot, like a director briefing a photographer. Subject, place, time of day and light, camera and lens feel, composition (where the empty space is, so text can sit there), colour mood matching the palette, and realism ("photorealistic, editorial travel photography"). For clips also describe the camera move and the motion in the scene, and keep it to one continuous shot. **Never ask for text, logos, signs, watermarks or brand names in any image or clip.** Keep people small or seen from behind or in goggles and helmets (no recognisable faces). All media must feel like one coherent shoot: same valley, same larch forest, same stone-and-wood village, same light family.

## 5. How you work

- Files: `site/index.html`, `site/passes.html`, `site/summer.html`, `site/css/style.css`, `site/js/main.js` (plus small extra JS files if useful), `site/assets/` for your SVGs, `site/media/` for the generated media, `site/MEDIA.json`.
- **Look at your work often** with the screenshot tool (see `CLAUDE.md`): desktop at 1440×900 and 1280×720, phone at 390×844, full-page shots, and shots scrolled to each section. READ every png. Fix what looks cheap, cramped, misaligned or broken. Zero console errors.
- Be harsh with yourself: compare each section with the best resort and travel sites you know. Spacing, type scale and image crops make or break it.
- Finish with a short summary: what you built, what you checked, what is left.

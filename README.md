# Larchfall Mountain Resort

A complete ski resort website, built entirely by **Qwen 4 (35B-A3B)**. Qwen wrote every line of code and wrote its own prompts for every photo and video clip, then made them itself with **Nano Banana 3** and **Seedance 2.5** through Higgsfield. Larchfall is a fictional resort and this is a design demo.

**See it live:** https://realcodebear.github.io/qwen-4-35b-larchfall-ski-resort-website/

> Heads-up: the photos and clips weigh about 92 MB in total, so the first load is slow on a weak connection. That's the one thing Qwen missed (see below).

## What's here

| File | What it is |
|---|---|
| `index.html` | The main page, with all 12 sections from the brief |
| `passes.html` | A lift-pass booking mock-up with a live total and the early-booking discount |
| `summer.html` | The summer page |
| `css/`, `js/`, `assets/` | Styles, scripts, and the SVG logo Qwen drew in code |
| `media/` | 10 images (Nano Banana 3) and 2 clips (Seedance 2.5), all from Qwen's own prompts |
| `MEDIA.json` | Qwen's prompts for every image and clip, word for word |
| `PROMPT.md` | **The brief I gave Qwen**, unchanged |
| `prompts/` | The two short messages that started each pass, and the house rules file Qwen read |

Everything except `README.md`, `PROMPT.md`, `prompts/` and `.gitignore` is exactly what Qwen left at the end of its second pass. Nothing was edited by hand.

## The numbers

| | |
|---|---|
| Qwen's working time | 51 minutes (two passes: 32 + 19 minutes) |
| Turns | 848 |
| Screenshot runs | 114 (75 in pass 1, 39 in pass 2) |
| Code | 2,963 lines (HTML, CSS, JS) |
| Media | 10 images and 2 clips, one try each, no redos |

## How we ran it

1. **The model.** Qwen 4 has 35 billion parameters, but only about 3 billion work on each word, so the whole model fits on one card. We served it with vLLM on one rented **RTX PRO 6000 (96 GB)**. The first start crashed: the server wanted room for 1,024 requests at once and the card had space for 880, so we lowered one setting.
2. **The harness.** Qwen ran inside Claude Code, pointed at our own server instead of Anthropic's. It could read and write files and take screenshots of its own pages in a hidden Chrome window. That's all.
3. **The brief.** I wrote one long prompt ([`PROMPT.md`](PROMPT.md)): three pages, twelve sections, and every price, lift and number a real resort site would have. It says the site needs ten photos and two clips, but I didn't make them or describe them. Qwen had to write those prompts too.
4. **Pass 1: build (32 minutes).** Qwen worked alone and wrote all three pages, the styles, the scripts, the logo and the piste map (both as SVG code). It opened its pages in Chrome 75 times to check them, and wrote its media prompts to `MEDIA.json`.
5. **Pass 2: media and polish (19 minutes).** We connected Higgsfield to Qwen's Claude Code session. Qwen made 10 images with Nano Banana 3 in one batch and 2 clips with Seedance 2.5, downloaded them with curl, put them in the site and polished every page at three screen sizes.
6. **No help.** I wrote no website code and no media prompts. Nobody reviewed or fixed its work.

One nice moment: in its screenshot tool the hero video wouldn't play, so Qwen couldn't see its own clip. It tested a video it knew was good, decided the browser was the problem, and put the hero photo underneath as a backup. The real cause was our small test server, but the backup was still the right call.

## How it did

**It got right:**
- All 12 sections from the brief, in the order I asked for
- The count-up numbers land exactly on the brief's values: 162 km of pistes, 41 lifts, a 3,120 m top station
- Nothing spills off the side on a phone
- The passes page total updates live, with the early-booking discount
- No console errors across three pages and three screen sizes

**It missed:**
- **Page weight.** Each photo is around 9 MB, so the media alone is 92 MB. Qwen noticed, and said it had no tool to shrink them. That's true, because I didn't give it one.
- Its final report said two counters stop short (at 3,098 and 1,629). They don't: they land on the right values. Qwen read them while they were still counting up.

## What it cost

| Item | Credits |
|---|---|
| GPU box 1 (53 min, it switched itself off after 30 idle minutes) | 87.33 |
| GPU box 2 (31 min) | 50.65 |
| 10 images, Nano Banana 3 at 2K (0.75 each) | 7.50 |
| 2 clips, Seedance 2.5, 720p, 5 s (35 each) | 70.00 |
| **Total** | **≈ 215** |

At Higgsfield's top-up prices (about $0.053–0.056 per credit), the whole site came to roughly **$11–12**: about $7.50 of GPU time and about $4 of images and clips. I had spare Higgsfield credits I wasn't using, so I spent them here.

**For a real project you don't need to rent a GPU.** Qwen 4 35B-A3B is an open-weights model. Run it on your own machine with a local server such as vLLM, llama.cpp or LM Studio, point your coding agent at it, and the coding part costs nothing but electricity. Only the generated photos and clips (about $4 here) would still cost money, and you could use your own photos instead.

## Run it locally

Plain HTML, CSS and JavaScript, with no build step, no frameworks and no CDN:

```bash
git clone https://github.com/realcodebear/qwen-4-35b-larchfall-ski-resort-website.git
cd qwen-4-35b-larchfall-ski-resort-website
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Notes

- Larchfall, the Tamsin Valley, Valbrenna International and all contact details are fictional.
- The images and clips are AI-generated, and their files carry the generator's metadata.

Made for the Code Bear YouTube channel.

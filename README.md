# A Christmas letter for my lablab (React + Vite)

An animated, scrollable love letter: a sealed envelope opens, the letter pops up,
and each part fades in as she scrolls. Built from the HTML prototype.

## Run it

```bash
npm install
npm run dev      # open the local link it prints (try it on your phone too)
npm run build    # makes the /dist folder you can upload anywhere
npm run preview  # preview the built site
```

Needs Node.js 18 or newer.

## Edit your letter

Everything you will want to change is in **`src/data/letter.js`**:

- `HER` and `ME`: her nickname and your name
- `KEEPSAKE_DATE`: the date shown in the closing keepsake card
- `PAGES`: each part of the letter (`icon` + `title` + `text`, optional `list`)
- `PHOTOS`: the polaroid pictures. Put your own files in `public/photos/` and change the names
- `MILESTONES`: the dates for the day counter (`YYYY-MM-DD`)
- `SURPRISES`: the optional notes shown when a reader picks one at the end (they stay on the page)

The optional music-box and shoreline sounds are off until selected. The final section includes a keepsake card and a high-contrast reading toggle.
The envelope label ("For my lablab", "Sealed · December 10, 2026") is in `src/components/Envelope.jsx`.
Colors are CSS variables at the top of `src/styles.css`.

## Dependencies

| Package | Used for |
|---|---|
| `react`, `react-dom` | the app |
| `framer-motion` | tap-hearts and small interactive reveals |
| `lucide-react` | icons: music, close, hearts, sparkles |
| `vite`, `@vitejs/plugin-react` | dev server and build |

## Project layout

```
src/
  App.jsx                 envelope open/close flow
  data/letter.js          your words, photos, dates
  art/illustrations.js    the SVG scene above each part (keyed by `icon`)
  components/
    Sky, Scene, Lights    night sky, plaza light display, string of Christmas lights
    Envelope, Letter, Page, Illustration, Polaroids, Counter, Keepsake
    MusicButton, ShootingStars, TapHearts
  hooks/useMusicBox.js    original music-box melody (Web Audio, no audio files)
  hooks/useShoreline.js   optional generated shoreline ambience
  lib/fx.jsx              floating hearts + toast message
  styles.css              all styling
```

## Put it online

`npm run build`, then upload the `dist` folder to Netlify (drag and drop), Vercel,
Cloudflare Pages or GitHub Pages. It uses relative paths, so it works from any folder.

## Good to know

- The ending note choices stay on the page; they do not send anything.
- Sounds are off by default and start only after the reader selects one.
- The photos included are placeholders. Replace them with your own.

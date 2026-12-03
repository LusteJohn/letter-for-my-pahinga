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
- `PAGES`: each part of the letter (`icon` + `title` + `text`, optional `list`)
- `PHOTOS`: the polaroid pictures. Put your own files in `public/photos/` and change the names
- `MILESTONES`: the dates for the day counter (`YYYY-MM-DD`)
- `REPLIES`: the messages shown when she taps a reply button

The envelope label ("For my lablab", "Sealed · December 10, 2026") is in `src/components/Envelope.jsx`.
Colors are CSS variables at the top of `src/styles.css`.

## Dependencies

| Package | Used for |
|---|---|
| `react`, `react-dom` | the app |
| `framer-motion` | tap-hearts burst and the reply message animation |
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
    Envelope, Letter, Page, Illustration, Polaroids, Counter, Reply
    MusicButton, ShootingStars, TapHearts
  hooks/useMusicBox.js    original music-box melody (Web Audio, no audio files)
  lib/fx.jsx              floating hearts + toast message
  styles.css              all styling
```

## Put it online

`npm run build`, then upload the `dist` folder to Netlify (drag and drop), Vercel,
Cloudflare Pages or GitHub Pages. It uses relative paths, so it works from any folder.

## Good to know

- The reply buttons only change what she sees. They do not send anything to you.
- Music starts only when she taps the music button (phones block autoplay).
- The photos included are placeholders. Replace them with your own.

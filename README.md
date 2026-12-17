# Mahābhārata — The Eighteen Eclipses

An immersive retelling of the Mahābhārata, carved into a living ivory-plaster wall. As visitors move through the story, each scene rises out of the plaster under the cursor or touch: the vow of Bhīṣma, the dice hall, the forest exile, the Bhagavad Gītā on the field of Kurukṣetra, and the long road to heaven.

Designed and developed by **Made of Next**. © 2026 Made of Next. All rights reserved.

**Made of Next** — website design and development studio.

- Studio: [madeofnext-study-git-services-rigs-kkj13.vercel.app](https://madeofnext-study-git-services-rigs-kkj13.vercel.app/)
- Instagram: [@madeofnext](https://www.instagram.com/madeofnext/)
- Live experience: [mahabharata-eighteen-eclipses.vercel.app](https://mahabharata-eighteen-eclipses.vercel.app/)

## The experience

- Six chapters: the home wall, Hastināpura, the Assembly Hall, the Forest, Kurukṣetra and the Ascent, each with its own carved wall and story paths that open on demand.
- A real-time WebGL relief engine: every panel is a height field lit at five baked depths and raised by a GPU feedback field that follows the visitor's hand.
- A recorded flute score, faded in on entry and carried from chapter to chapter.
- Works without WebGL (readable fallback walls), honours reduced motion, supports keyboard use, and keeps every page already seen available offline.

## Development

```sh
npm ci
npm run dev -- --port 5173
npm run build
npm test
```

Node 22.12 or later. Browser tests use `CHROMIUM_PATH` if set.

## Deploying

The site builds to static files in `dist/` and can be hosted on any static host. Two settings, read at build time, set where it lives:

- `SITE_URL`: the full address of the site, used for canonical links, share cards, the sitemap and robots file.
- `BASE_PATH`: the path the site is served from (`/` at the root of a domain).

```sh
SITE_URL=https://example.com BASE_PATH=/ npm run build
```

Whole-site audit on the production build (every page, every scene, links, back and forward):

```sh
BASE_PATH=/mahabharata/ npm run build
npx vite preview --port 4173 --base /mahabharata/
node scripts/audit-site.mjs http://127.0.0.1:4173/mahabharata/
```

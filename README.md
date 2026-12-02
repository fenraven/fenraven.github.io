# fenraven.github.io

The Fenraven Studio website, served by GitHub Pages. Plain HTML, CSS and JavaScript: no build step.

## Layout

```
index.html              studio home: night-fen hero, studio note, one card per game
assets/                 studio files every page uses
  site.css, site.js     tokens, type, header, game band layout, footer, cookie notice
  analytics.js          Google Analytics consent defaults (loaded in <head>)
  home.css, home.js     home page only (hero fen, game cards)
  logo, emblem, icons, og-image
games/
  ashen-dynasty/        one self-contained folder per game
    index.html          the game's page
    game.css, game.js   its look and its interactive parts
    art.js              dragon sprite sheets (the home hero borrows these for its fly-bys)
    assets/             art used by the page
    store/              Google Play graphics
    privacy.html        the game's privacy policy
  inexo/                same shape
privacy.html            copies of the game privacy policies, kept because
privacy-darkness.html   Google Play links to these addresses
```

## Rules that keep games easy to move

- Inside a game folder, links to the game's own files are relative (`assets/…`, `privacy.html`).
- Links to studio files start with `/` (`/assets/site.css`).
- A game sets its colours through the band variables on `.game` in its `game.css`:
  `--g-bg`, `--g-text`, `--g-rule`, `--g-accent`, `--g-strong`, `--g-glow`.

## Moving a game to its own site

1. Copy `games/<game>/` to the new site, plus `assets/site.css`, `assets/site.js` and `assets/analytics.js`
   (or replace the header and footer with the new site's own).
2. On this site, remove the game's card from `index.html` and the nav link in each page's header.
   For Ashen Dynasty, also remove the `art.js` script tag from `index.html`; the hero then shows the fen without dragons.
3. Point the game's Google Play privacy URL at its new address before removing the root copy here.

## Adding a game

Copy `games/inexo/` as a starting point, set the band colours in `game.css`, add a card to `index.html`
and a link to the header nav on every page.

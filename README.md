<div align="center">

<img src="assets/icons/logo.svg" width="96" height="96" alt="CordVault logo">

# CordVault

**3,391 fonts for your client. Copy a URL, paste it, done.**

[![Fonts](https://img.shields.io/badge/fonts-3%2C391-A072EE?style=flat-square)](https://cordvault-six.vercel.app)
[![Website](https://img.shields.io/badge/website-cordvault--six.vercel.app-A072EE?style=flat-square)](https://cordvault-six.vercel.app)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[Website](https://cordvault-six.vercel.app) · [Report an issue](https://github.com/slzr0/cordvault/issues)

</div>

---

## About

CordVault is a simple font catalog for Discord client mods. No accounts, no downloads to manage — search for a font, copy its URL, and paste it into your client.

The site is intentionally minimal: a title, a search bar, the font list, and pagination. That's it.

## Features

- **3,391 fonts** — Google Fonts, Fontsource, and Fontshare catalogs combined, ready to install
- **Search** — find any font instantly by name
- **Pagination** — 15 fonts per page, 226 pages, no endless scrolling
- **Live previews** — every font name renders in its own typeface
- **Loading skeletons** — smooth shimmer placeholders while fonts load
- **One-tap install URLs** — every font generates a spec 1 font pack on the fly
- **Super simple** — separate HTML, CSS, and JS, no framework, no build step for the site

## Font categories

| Category | Fonts |
| --- | ---: |
| Sans Serif | 723 |
| Display | 474 |
| Handwriting | 359 |
| Serif | 354 |
| Monospace | 51 |
| **Total** | **1,961** |

## Usage

1. Open [cordvault-six.vercel.app](https://cordvault-six.vercel.app)
2. Search for a font and tap **Copy URL**
3. In your client, open **Settings → Fonts**, tap **+**, paste the URL, install, and enable it

Every copied URL looks like this:

```
https://cordvault-six.vercel.app/api/font?name=Poppins
```

It returns a spec 1 font pack JSON that your client downloads and applies.

## Project structure

```
cordvault/
├── index.html            # the site
├── css/
│   ├── base.css          # layout and variables
│   └── catalog.css       # list, search, pagination, skeleton
├── js/
│   ├── main.js           # search, pagination, rendering
│   ├── catalog.js        # catalog helpers
│   ├── copy.js           # copy-to-clipboard
│   ├── icons.js          # inline SVG icons
│   └── data/
│       └── fonts.js      # all 3,391 fonts
├── api/
│   └── font.js           # generates a font pack for any font
├── assets/
│   ├── icons/            # SVG icons
│   └── fonts/            # hosted TTF files
├── fonts/                # ready-made font pack JSON files
├── docs/                 # install and contribution guides
└── scripts/              # validation scripts
```

## Development

```bash
git clone https://github.com/slzr0/cordvault.git
cd cordvault
npm run validate   # validate font pack JSON files
```

The site is plain HTML/CSS/JS — open `index.html` or serve the folder with any static server. The `api/font.js` endpoint runs as a serverless function in production.

## Contributing

Want to add a font or fix something? See [docs/adding-a-font.md](docs/adding-a-font.md), run `npm run validate`, and open a pull request.

## License

[MIT](LICENSE) © slzr0

---

<div align="center">
<sub>Fan-made project. Not affiliated with Discord Inc. Client modifications may violate Discord's Terms of Service — use at your own risk.</sub>
</div>

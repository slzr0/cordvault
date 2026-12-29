<div align="center">

<img src="assets/icons/logo.svg" width="110" height="110" alt="CordVault logo">

# CordVault

### Your client's new look is one URL away.

**3,401 fonts.** Search. Copy. Paste. Done.

<br>

[![Open CordVault](https://img.shields.io/badge/Open_CordVault-cordvault--six.vercel.app-A072EE?style=for-the-badge)](https://cordvault-six.vercel.app)

[![Fonts](https://img.shields.io/badge/fonts-3%2C401-A072EE?style=flat-square)](https://cordvault-six.vercel.app)
[![Pages](https://img.shields.io/badge/pages-227-A072EE?style=flat-square)](https://cordvault-six.vercel.app)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![Issues](https://img.shields.io/badge/issues-welcome-A072EE?style=flat-square)](https://github.com/slzr0/cordvault/issues)

</div>

---

## What is CordVault?

CordVault is a font vault for Discord clients. Instead of hunting down font files, converting formats, and fixing broken packs, you get one clean catalog where every font is a single install URL.

No accounts. No zip files. No setup. The whole site is a title, a search bar, and the fonts.

## Highlights

|  |  |
| --- | --- |
| **3,401 fonts** | Google Fonts, Fontsource, and Fontshare in one catalog |
| **One-tap install URLs** | Every font is `fonts/<name>.json`, ready to paste |
| **Live previews** | Each font name is rendered in its own typeface |
| **Fast search** | Type a name, get the font instantly |
| **Real pagination** | 15 fonts per page, 227 pages, jump to any page number |
| **Loading skeletons** | Smooth placeholders while previews load |
| **Works anywhere** | Any client that accepts font pack URLs |

## How to use

1. Open **[cordvault-six.vercel.app](https://cordvault-six.vercel.app)**
2. Search for a font — try `Satoshi`, `Manrope`, or `Blue Winter`
3. Tap **Copy URL**
4. Paste the URL into your client's font settings

That's it. Your whole app gets the new typeface.

```text
https://cordvault-six.vercel.app/fonts/manrope.json
https://cordvault-six.vercel.app/fonts/satoshi.json
https://cordvault-six.vercel.app/fonts/blue-winter.json
```

## The catalog

| Category | Fonts |
| --- | ---: |
| Sans Serif | 1,171 |
| Display | 1,008 |
| Serif | 524 |
| Handwriting | 453 |
| Monospace | 245 |
| **Total** | **3,401** |

Fonts come from open catalogs — Google Fonts, Fontsource, and Fontshare — plus community additions. Every pack follows the same format, so installs behave the same no matter where the font came from.

## Project structure

```text
cordvault/
├── index.html          # the site (self-contained)
├── api/
│   ├── font.js         # serves font packs by slug
│   ├── slugs.json      # font name index
│   └── extra-fonts.json
├── assets/
│   ├── fonts/          # hosted font files
│   └── icons/          # logo and SVG icons
├── fonts/              # ready-made font packs
├── css/                # styles
├── js/                 # site logic and font data
├── docs/               # guides
└── scripts/            # build and validation tools
```

## Development

```bash
npm run build      # rebuild the catalog index
npm run validate   # check every font pack
```

The site deploys automatically on every push to `main`.

## Contributing

Want a font added? Open an [issue](https://github.com/slzr0/cordvault/issues) with the font name, or send a pull request. Font files in `.ttf` or `.otf` format work best.

## License

[MIT](LICENSE) © slzr0

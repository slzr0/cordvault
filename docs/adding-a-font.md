# Adding a font

1. Put the font file in `assets/fonts/<your-font>.ttf`.
2. Create `fonts/<your-font>.json` in spec 1 format:

```json
{
  "spec": 1,
  "name": "Your Font",
  "description": "Short description",
  "main": {
    "ggsans-Normal": "https://cordvault-six.vercel.app/assets/fonts/your-font.ttf",
    "ggsans-Medium": "https://cordvault-six.vercel.app/assets/fonts/your-font.ttf",
    "ggsans-Semibold": "https://cordvault-six.vercel.app/assets/fonts/your-font.ttf",
    "ggsans-Bold": "https://cordvault-six.vercel.app/assets/fonts/your-font.ttf"
  }
}
```

3. Add an entry to `js/data/fonts.js`.
4. Run `npm run validate` and open a pull request.

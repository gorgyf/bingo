# Bingo

[![Test](https://github.com/gorgyf/bingo/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/gorgyf/bingo/actions/workflows/test.yml)

Static page. `content/fields.txt` holds the normal fields (at least 24 lines), `content/center.txt` the center field (at least 1 line), one entry per line. The German translations are in `content/fields_de.txt` and `content/center_de.txt`; line N must be the translation of line N in the English file.

**Links store line numbers.** Once links are shared, only fix wording or append lines at the end. Deleting, inserting or reordering lines changes existing boards.

Link parameters, for example `#d=…&s=…&l=de`. They come after `#`, so browsers never send them to the server:

- `d`: 25 line numbers, left to right, top to bottom, URL-safe base64. Each uses as many bits as the longer list needs (up to 64 lines: 6 bits, 25 characters; up to 1024: 10 bits, 42 characters). The length of `d` is used to determine the bit count
- `s`: checked fields, 1 bit each (5 characters), omitted if none are checked
- `l`: language, `en` (default, omitted from links) or `de`, case-insensitive

The theme follows the system, or is dark if the browser reports none. A different choice is saved in the browser (`localStorage`), not in the link.

Prints on one DIN A5 page. The QR code links to the board without its checked fields. It uses the current address, so print from the public site, not from localhost.

To print many random boards, use the form at the bottom of the page. It puts two A5 boards on each landscape A4 sheet, in the current language; cut the sheets down the middle.

The page loads its npm packages straight from `node_modules`: `uqr` draws the QR code, `canvas-confetti` celebrates each completed row, column or diagonal.

Setup: `npm ci`
Run locally: `python3 -m http.server`, then open http://localhost:8000
Test: `npm test`

Pushes to `main` are tested and then published to GitHub Pages (Settings > Pages > Source must be "GitHub Actions"). The feedback link and contact number in the banner come from the repository variables `FEEDBACK_URL` and `CONTACT` (Settings > Secrets and variables > Actions > Variables); an unset one is hidden. After changing one, re-run the latest workflow run on `main`. Locally both are empty, unless you fill in `config.js`. Dependabot opens a pull request when a package has an update.

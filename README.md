# Bingo

[![Test](https://github.com/gorgyf/bingo/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/gorgyf/bingo/actions/workflows/test.yml)

Static page. `content/fields.txt` holds the normal fields (at least 24 lines), `content/center.txt` the center field (at least 1 line), one entry per line. The German translations are in `content/fields_de.txt` and `content/center_de.txt`; line N must be the translation of line N in the English file.

**Links store line numbers.** Once links are shared, only fix wording or append lines at the end. Deleting, inserting or reordering lines changes existing boards.

- `?d=`: 25 line numbers, left to right, top to bottom, URL-safe base64. Each uses as many bits as the longer list needs (up to 64 lines: 6 bits, 25 characters; up to 1024: 10 bits, 42 characters). The length of `d` the length of d is used to determine the bit count
- `?s=`: checked fields, 1 bit each (5 characters), omitted if none are checked
- `?l=`: language, `en` (default, omitted from links) or `de`, case-insensitive

Run locally: `python3 -m http.server`, then open http://localhost:8000
Test: `node codec.test.mjs`

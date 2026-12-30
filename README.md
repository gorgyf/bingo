# Bingo

[![Test](https://github.com/gorgyf/bingo/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/gorgyf/bingo/actions/workflows/test.yml)

Static page. `fields.txt` holds the normal fields (24 to 1024 lines), `center.txt` the center field (1 to 1024 lines), one entry per line.

**Links store line numbers.** Once links are shared, only fix wording or append lines at the end. Deleting, inserting or reordering lines changes existing boards.

- `?b=`: 25 line numbers, 10 bits each, left to right, top to bottom, URL-safe base64 (42 characters)
- `?s=`: checked fields, 1 bit each (5 characters)

Run locally: `python3 -m http.server`, then open http://localhost:8000
Test: `node codec.test.mjs`

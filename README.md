# Grange Translator

A simple English → French translation web app. Type in the left panel, get the French translation on the right.

## Run it

No build step. Just open `index.html` in a browser:

```bash
# any of these works
open index.html              # macOS
xdg-open index.html          # Linux
python3 -m http.server 8000  # then visit http://localhost:8000
```

## Stack

- Vanilla HTML / CSS / JS (no framework, no build step)
- [MyMemory](https://mymemory.translated.net/) free translation API (no API key required, ~5k words/day anonymous quota)

## Files

- `index.html` — markup and layout
- `style.css` — dark-themed styling
- `app.js` — debounced translation calls, clear, copy

## Features

- Live translation as you type (debounced 500 ms)
- Character count
- Clear button
- Copy-to-clipboard button
- Cancels stale requests so the latest input wins

# RuralRoute JA User Manual Book

This is a standalone documentation project for the RuralRoute JA user manual.
It is designed to be formal enough for academic submission and practical enough for any user who needs to install and run the project on Windows or macOS.

## Files

- `index.html` - main manual UI
- `styles.css` - visual design and flipbook styling
- `app.js` - page navigation, flip interactions, and table-of-contents behavior

## Open it

You can open `index.html` directly in a browser, or serve the folder with any static server.

Example:

```bash
cd manual-book
python3 -m http.server 8081
```

Then visit `http://127.0.0.1:8081`.

## Flipbook readiness

This project already includes:

- page-based manual structure
- next/previous navigation
- table of contents jumps
- keyboard navigation
- page progress display

It is also structured so a dedicated flipbook library can be dropped in later if needed.

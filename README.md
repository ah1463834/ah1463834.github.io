# AH — Portfolio

Creative, colorful personal portfolio for **AH** (Developer & Creator), built as a static site for **GitHub Pages**.

## Live
https://ah1463834.github.io

## Sections
- **Hero** — animated gradient blobs, rotating headline, avatar ring
- **About** — short intro + skill chips
- **Work** — project cards pulled from the GitHub profile (`ah1463834`)
- **Haniye** — chat preview + direct link to the live Telegram bot (`@Haniyex_bot`)
- **Contact** — GitHub and Telegram links

## Files
```
index.html    # markup
styles.css    # theme, layout, animations
script.js     # menu, reveal-on-scroll, rotator, tilt, cursor glow
assets/       # avatar
```

## Notes
- Project descriptions for `qalb-video-workbench` and `what-if-studio` are written from their names (the repos don't have READMEs yet). Edit `index.html` to update.
- Name/role are placeholders (`AH`). Replace with real details when ready.
- Chat widget currently links to Telegram. A website chat widget needs a public backend (Render/Vercel/Cloudflare) to host the Flask `/chat` API.

## Local preview
```bash
python -m http.server 8000
```
Open http://localhost:8000

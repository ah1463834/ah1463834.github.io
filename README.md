# AH — Portfolio

Creative, colorful **3D personal portfolio** for **AH** (Developer & Creator), built as a static site for **GitHub Pages**.

3D is powered by **Three.js** (CDN): a full-page WebGL scene with floating shapes, particles, mouse parallax and scroll-driven camera movement. The hero also has a pure-CSS rotating 3D cube, and project cards tilt in 3D.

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
styles.css    # theme, layout, CSS 3D cube, animations
script.js     # menu, reveal-on-scroll, rotator, tilt, cursor glow
scene.js      # Three.js full-page 3D background scene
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

# Karabo Moleko — Software engineering portfolio

[View the portfolio](https://karabomoleko278-cpu.github.io/portfolio/)

The static site runs directly from index.html. Choose a project by name, use the arrow keys or swipe the device. Open a screenshot to browse the gallery. Escape closes the viewer.

## Maintenance

- Edit the profile and education in index.html. Update project summaries and technology lists in projects.js, walkthrough captions in portfolio.js and existing image paths in gallery.js.
- TBBFX features the supplied stream cover and seven captured terminal views. Play walkthrough advances through all six projects. Select a scene to inspect it or click the main image to zoom. The site makes no requests to the trading terminal.
- Run `npm ci` and `npx playwright install chromium` once. Run `npm test` for browser checks. Set CHROMIUM_PATH to use an existing Chromium executable.
- Run `npm test -- --pdf` after changing the CV content. Commit the regenerated Karabo-Moleko-CV.pdf alongside the site.
- Manrope is distributed under the SIL Open Font License in assets/manrope-LICENSE.txt.


# Netflix Resume

Double-click [index.html](index.html) to open Sahil’s interactive résumé. Choose **Play → Recruiter** to follow the reel, or scroll down once on each of the first two screens. On a phone, swipe up. For the closest match to the filmed laptop, use a 16∶10 desktop window at 100% zoom.

| Edition | Explore at your own pace | Play the 21-second walkthrough |
| --- | --- | --- |
| Sahil Gogna | [Open Sahil’s résumé](dist/index.html) | [Watch Sahil](dist/Watch-Sahil.html) |
| Sushmita Dasari, as shown in the reel | [Open the reference edition](dist/Reel.html) | [Watch the reel sequence](dist/Watch-Reel.html) |

[Watch the silent MP4 preview](preview/Sahil-Preview.mp4) · [Read Sahil’s one-page PDF](src/assets/sahil/Sahil_Gogna_Resume.pdf)

Both main HTML files in `dist` contain their own typefaces, portrait, styles, scripts and downloadable PDF. Each works independently in a browser without a server or network. Keep the small `Watch-*.html` launchers alongside their matching files. External links open only when selected.

## Controls

- **Enter** or **Esc** skips the titles. On the next screen, select a profile. The four profiles change the order of the same seven sections. Use the avatar at top right to switch.
- **T** starts a guided tour of the current edition. It selects Recruiter, browses the cards and sections, switches skills, scrolls through the projects and finishes on Creative. Click, tap, scroll or press a key to take control.
- **Play Intro** opens the career highlights. **Space** pauses or resumes. **←** and **→** change slides. **Esc** closes the viewer.
- Choose an episode, a project or **View Resume** to explore it. Use **Replay Opening** at the bottom to return to the portrait.
- To open a profile directly, append `#main`, `#recruiter`, `#developer` or `#creative` to either main HTML file’s URL. Use `#tour` for the walkthrough.

## Edit Sahil’s edition

| Change | Location |
| --- | --- |
| Name, links, experience, projects, highlights and skills | [src/data/sahil.ts](src/data/sahil.ts) |
| Published articles | [src/data/writing.ts](src/data/writing.ts) |
| Camera portrait | [portrait-hd.webp](src/assets/sahil/portrait-hd.webp) |
| Framing and silhouette | [portrait.css](src/assets/sahil/portrait.css) and the alpha channel of [portrait.webp](src/assets/sahil/portrait.webp) |
| Profile order and section labels | [src/data/portfolio.ts](src/data/portfolio.ts) |
| Type, colors and responsive sizing | [src/index.css](src/index.css) |
| Walkthrough timing | [src/hooks/tour.ts](src/hooks/tour.ts) |
| Printable page layout and closing paragraph | [scripts/pdf.mjs](scripts/pdf.mjs) |

The reference edition has separate [content](src/data/original.ts) and [assets](src/assets/original). Both editions use the same React components. Before publishing, review the [source notes](SOURCES.md) and confirm the career dates and contact address.

## Develop and rebuild

Use Node.js 22.18 or newer with npm. Playwright uses Chromium or the installed copy of Google Chrome for PDF generation and tests. You can set `CHROME_PATH` to a Chromium executable, or install the browser locally with `npx playwright install chromium`.

```sh
npm ci
npm run dev
```

The development server listens on the local machine. To run the reference edition instead, use `npm run dev:original`. To regenerate the PDF, embed the latest content in both pages and verify the finished build, run the following from the repository root.

```sh
npm run pdf
npm run build
npm test
```

The build checks types, embeds third-party notices and generates the four HTML files in `dist`. The tests exercise the offline files in Chrome, including the full timed sequence, wheel and touch navigation, profile order, project and episode playback, accessible overlays, PDF downloads and layout at multiple screen sizes.

To refresh the silent MP4 after editing, run `npm run record` after the build. This optional step requires FFmpeg with libx264 on your path or in `FFMPEG_PATH`. It records only the new, isolated browser tab playing Sahil’s offline tour.

Based on Sushmita Dasari’s [Portfolio_series](https://github.com/Sushmitadasari/Portfolio_series). This independent personal project has no affiliation with Netflix.

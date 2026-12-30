# Sources and adaptation notes

## Visual reference

- [Instagram reel supplied by Sahil](https://www.instagram.com/reels/DePJT2NJvz_/) by @srii_tech_ shows the journey from the opening portrait through the Recruiter profile and back to the Creative selector.
- [Sushmita Dasari’s Portfolio_series, commit d2dcf73](https://github.com/Sushmitadasari/Portfolio_series/tree/d2dcf73ad8137e2da9189724de24e9982e2e15ca) supplied the underlying design, interactions, React components, styles, original profile content, favicon, three responsive portraits and original PDF. The reference edition preserves these assets and the seven sections.

This local adaptation adds a separate Sahil edition, offline packaging, wheel and touch entry, timed tours, keyboard navigation, interactive journey episodes, responsive fixes, a print layout and browser tests. The 21.28-second route in [tour.ts](src/hooks/tour.ts) follows the observed actions and scroll positions using the live page. Its timing is approximate and adapts to the viewport. It leaves out the camera angle, Instagram overlays and soundtrack. The preview is a silent recording of Sahil’s local page.

The referenced project had no license file at the revision above. This repository has been kept local. Confirm reuse permission with the creator before publishing the adapted code, design, photos or résumé. The reference edition contains the creator’s real public profile, contact links and PDF. Sahil’s standalone page embeds his own content and retains attribution in the source.

## Sahil’s content

The editable profile draws on files in Documents and on Sahil’s SSD.

- `Resumes/Sahil_Gogna_PM.pdf` for earlier work history, project details and metrics.
- `portfolio - fable5.1/index.html` for the current bio, talks, teaching and ORU links.
- Sony still `DSC00915.JPG`, filed as `BR1510` on Sahil’s Extreme SSD, for the portrait. [portrait-hd.webp](src/assets/sahil/portrait-hd.webp) carries the full 4000 × 6000 photo in upright orientation, with camera metadata removed. The file includes the original background. [portrait.css](src/assets/sahil/portrait.css) uses the transparency from the earlier `sahil-keyed.webp` cutout, stored as `portrait.webp`, to show just the subject in all five views.
- `ChatGPT/portfolio - gpt6-astra/dist/index.html` and `about-me/index.html` for supporting career history, education and public links.

The 2025 résumé lists the RBC role as current. The newer portfolio describes leaving RBC on January 6, 2026. The local edition uses January 2026 for the transition to full-time work on ORU. Both newer portfolios use “Senior Data Engineer” at RBC Borealis. The older PDF uses “Machine Learning Software Engineer”. This edition uses the newer title. The published partnership address is the contact email. Review dates, wording, figures and contact details before sharing. The 15 selected issues of The ORU Drop occupy the row used for certifications in the reference edition.

## Type and color

The original specifies Bebas Neue for display titles, Inter for interface and body text, and Instrument Serif for editorial text. The standalone pages embed Latin WOFF2 files from [Fontsource](https://fontsource.org/) for all three font families. The base palette uses `#07070a`, `#0e0e13`, `#16161d`, `#e5132b`, `#ff3d5a` and `#f4f1ec`. See [src/index.css](src/index.css) for the gradients, letter spacing and easing.

The local build embeds font and dependency licenses in an HTML comment at the end of each main page. The exact package versions are in [package-lock.json](package-lock.json).

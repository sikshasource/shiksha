# Homepage hero redesign

## Design and implementation

The homepage now uses an open development workstation as its focal point. A processor, conversation interface, document and vector-storage stack, workflow nodes and microcontroller surround the laptop. A pale blue light field, technical dots and orbit lines connect the objects to the page. The old hero card was removed. The mock interview example remains in the featured projects and its [project detail route](https://shiksha-source-co.netlify.app/projects/mock-interview-platform).

The artwork uses an original 3D-style raster atlas made with the built-in ImageGen tool. Each object was cropped independently, stray transparent-edge fragments were removed, and the results were exported as transparent WebP. The page presents images in layers. It has no runtime 3D models or WebGL dependency.

- The desktop laptop is 850 px wide and is requested at high priority. Accessory images have intrinsic dimensions and lower request priority. The mobile composition fuses all six objects into one 560 px image. The browser selects just the matching source set, and the layout reserves space for the artwork.
- The heading, eyebrow, technology names and actions remain HTML. The primary and secondary CTA destinations are `/projects` and `/custom-project-development#enquiry`.
- Desktop artwork links lead to AI/ML, LLM, RAG, LangChain and IoT routes. Hover and keyboard focus show a short hint. Escape dismisses the hint while the link keeps focus. On smaller viewports, technology links appear beneath the static artwork as large targets.
- The four depth planes use separate transforms. The desktop enhancement follows the pointer by up to 16 px horizontally and 12 px vertically, interpolates back to centre, and stops requesting frames after settling. Each object has its own gentle float. Focus or hover pauses that object’s float to make its link easier to use.
- An explicit pause control stops the scene’s continuous motion and pointer response. The lazy enhancement starts only on a wide fine-pointer viewport that allows motion, with Intersection Observer support and Data Saver off. It stops when offscreen or hidden. Reduced motion and touch layouts keep the scene static.
- The offline-rendered content is a static fallback when JavaScript or the optional motion chunk is unavailable. The main heading appears immediately.

Design references informed the education hierarchy, technical illustration, focus feedback, product lighting and spatial layering. The artwork and site copy are original to this project. [Scaler](https://www.scaler.com/) · [Stripe](https://stripe.com/) · [Linear](https://linear.app/) · [Apple](https://www.apple.com/) · [Spline](https://spline.design/)

## Artwork source and prompt

Built-in ImageGen, transparent output. The prompt requested a coherent, landscape 3:2 sprite atlas with broad transparent gutters and these isolated satin blue, white, silver and navy cutouts. The top row held a cobalt AI processor with silver pins, matte documents and a vector-storage cylinder, and an ESP32-inspired board with a radio shield and gold pins. The dominant bottom-left cutout was an original open silver laptop in front three-quarter view, with an abstract navy editor and a small line graph. The remaining right column held layered conversation plates and a four-node metallic workflow. Lighting was bright and diffuse from the upper left, with cool rim fill and restrained highlights. The prompt excluded visible text, brand marks, rectangles around the grid, and backdrop art. The generated atlas was used only as a source for the bundled layers.

| File or area | Change |
| --- | --- |
| `frontend/src/pages/Homepage.jsx` | New visual and technology labels, updated supporting copy, existing headings and calls to action |
| `frontend/src/components/marketing/marketing.css` | Removed the retired screenshot-hero selectors |
| `frontend/src/components/hero/HeroWorkbench.jsx` | Layered markup, responsive sources, links, hints and pause control |
| `frontend/src/components/hero/hero-workbench.css` | Responsive composition, lighting, reduced-motion gating and state styles |
| `frontend/src/components/hero/heroMotion.js` | Lazy pointer and visibility controller with cleanup |
| `frontend/public/Images/hero/` | Six original WebP cutouts plus one compact mobile composition |

The scene loads approximately 124 KiB at desktop size and 28 KiB for the single mobile composition. The optional runtime is approximately 0.83 kB gzip. No dependency changes were needed.

## Verification

- Production build passed, including the existing prerender step. The frontend has no configured unit, E2E or type-check command. ESLint produced the same 38 errors and 12 warnings recorded before this hero change. The new hero files had no lint findings.
- Chrome verified all eight requested widths from 320 to 1920 px. There was no horizontal page overflow, and both calls to action remained in the first screen. Axe reported no violations in the checked desktop and mobile hero views.
- Browser tests covered both CTA destinations, all five artwork destinations, keyboard focus, Escape dismissal, and touch navigation. The pointer translated the planes by different, bounded amounts and returned to neutral on exit. Pause, resume, offscreen deactivation and reduced-motion changes passed.
- The emulated touch viewport requested only the compact composition and left the motion controller inactive. With JavaScript disabled, the artwork, heading and technology links remained available.
- The prerendered homepage title, description, canonical URL and JSON-LD matched the previous build. The sitemap matched byte-for-byte, and the existing mock interview detail returned HTTP 200.

## Performance

Mobile Lighthouse 13.6.0 ran locally on the production builds before and after the redesign.

| Measurement | Before | Final |
| --- | ---: | ---: |
| Performance | 97 | 97 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 2.63 s | 2.64 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 6 ms | 13.5 ms |

The first iteration downloaded all six layers on mobile and measured 2.96 s LCP. The final build requested only the 28 KiB compact image on mobile and improved that result to 2.64 s. This was 0.14 s above the 2.5 s target and within 0.01 s of the prior hero in this lab comparison.

Field INP and physical-device frame rates require representative traffic or devices. The benchmarks are Chrome lab results.

## Before and after

| Viewport | Before | After |
| --- | --- | --- |
| 1440 px desktop | [Before](ui-preview/hero-redesign-before-desktop.jpg) | [After](ui-preview/hero-redesign-after-desktop.jpg) |
| 390 px mobile | [Before](ui-preview/hero-redesign-before-mobile.jpg) | [After](ui-preview/hero-redesign-after-mobile.jpg) |

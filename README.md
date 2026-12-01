# MASAR browser presentation

The browser deck contains 16 slides numbered consecutively. Slide 6 explains the A1–A6 data sources. It uses React, TypeScript, Tailwind CSS, Motion, and data-driven SVG diagrams on a 1920 × 1080 canvas.

[Open the live presentation](https://masar-presentation-gules.vercel.app/)

## Run locally

The project was tested with Node.js 24.

```sh
npm ci
npm run dev
```

Open [the local presentation](http://127.0.0.1:4173/). Use the arrow keys, Page Up or Page Down to navigate, Home or End to jump, and F to toggle fullscreen. On-screen controls support mouse and touch. A slide can be opened directly with a URL such as [slide 11](http://127.0.0.1:4173/#slide-11). The 16:9 canvas scales to fit the browser window. Older links ending in `#slide-3A`, `#slide-4A`, `#slide-17` and `#slide-18` redirect to slides 4, 6, 15 and 16 respectively. Numeric links within 1–16 use the current numbering.

## Build and review

```sh
npm run build
npx playwright install chromium --only-shell
npm run review
```

The review command captures the 16 active slides at 1920 × 1080 in [screenshots](screenshots/). It also checks content bounds, route schematics, selected scenario figures, navigation, fullscreen and viewport fit. It starts the local server if needed. The production build is written to `dist/`.

### Present slide 9

Click the slide, use the forward control, or press Right or Space to reveal one workflow step. After the fifth step, the forward control or a forward key opens slide 10.

### Inspect an animation frame

Slides 11 and 12 play their diagrams once on entry. Add an `at` query parameter in milliseconds to hold a frame, for example [slide 9 at 2,500 ms](http://127.0.0.1:4173/?at=2500#slide-9). With reduced motion, slide 9 reveals each step instantly and slides 11 and 12 show their final frames.

## Research sources

- Slide 6 uses the providers’ marks to identify the data sources. The logo files are bundled locally in `public/images/data-sources/`. [SANS](https://www.sans.com.sa/English) · [Wingbits](https://wingbits.com/) · [OpenAP](https://openap.dev/) · [Copernicus C3S](https://climate.copernicus.eu/branding-guidelines) · [EASA](https://www.easa.europa.eu/en) · [ECAC](https://ecac-ceac.org/about-ecac/ecac-logo) · [WorldPop](https://hub.worldpop.org/assets/logo/)

- The presentation follows `Masar-SANS-Project.pptx`, including speaker notes for slides 9–10 in the original PowerPoint. The supplied Airbus reference guided the palette and layout.
- Slide 3 preserves the source deck's 310,000+ description of total flights at Jeddah in 2025. GASTAT reported 314,400 arrivals and departures. [GASTAT Air Transport Statistics 2025](https://www.stats.gov.sa/en/w/news/191)
- Slide 3 shows report excerpts for airspace operational efficiency (p. 83), the flight emissions reduction target (p. 71), and noise impact assessment (p. 84). [SANS Sustainability Report 2025](https://api.sans.com.sa/ccms/media/reports/esg/sans_esg_2025_en.pdf)
- The slide 7 photograph shows a Saudia Boeing 777 being prepared for departure at King Abdulaziz International Airport. The browser crops the photograph to fit the slide. [Photo by Naufal Praw](https://commons.wikimedia.org/wiki/File:9H-AZE_B777-31HER_SVA_%28AAE%29_OEJD.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

- Slides 11, 13 and 14 show live browser captures of the Map 2 scenario, the Copilot answer and the dashboard. The dashboard's annual view follows the reference traffic and modelling assumptions listed in its Basis section. [Live Map 2 + Copilot](https://m40aha.github.io/oejn-noise-population/map2-copilot/)

- The illustrations on slides 10 and 15 come from the source PPTX. The new vector illustrations depict schematic relationships. The aircraft images are illustrative.

- The slide 12 SVG profiles are schematic. Their length markers and relative lengths follow the published dimensions. [Airbus A320ceo](https://www.aircraft.airbus.com/en/aircraft/a320-family/a320ceo) · [Boeing 777 specifications](https://www.boeing.com/commercial/777)


## ImageGen assets and prompts

The built-in ImageGen tool produced the illustrations below. Project copies are in `public/images/`. The Artificial Intelligence Club logos on slides 1 and 16 use the supplied off-white artwork.

### Cover · masar-aircraft.webp

> Create a single photorealistic editorial aviation cover photograph for the MASAR sustainability presentation. Aspect ratio landscape 3:2. Premium commercial aerospace campaign aesthetic, with a clean bright silvery-blue sky and layered soft marine clouds over a subtly visible warm desert shoreline far below. One entirely unbranded white modern narrow-body commercial airliner, plausibly shaped like an A320-family jet, exactly two underwing engines, with a deep navy tail and one restrained turquoise sweep, no lettering or logos. Seen from a slightly elevated external chase-plane position at a front three-quarter side angle so the near wing and engines read clearly, nose pointed to the right and slightly upwards in a shallow climb, whole aircraft visibly in frame with breathing room. Aircraft is the dominant subject, positioned across the middle of the image from about 12% through 92% horizontally, between 30% and 68% vertically, tail to the left. A clean cool blue open sky in upper third, harmoniously lit clouds in lower third, late-morning sunlight with natural realistic contrast and fine film-like photographic detail. Large-scale, confident, credible corporate aviation photography. Compose for the image to fill a large right-hand field of a slide. This is purely for visual storytelling. No diagrams, graphic overlays, captions, watermarks, extra planes or type.

### Slide 2 · departure-city.webp

> Create a photorealistic horizontal 3:2 editorial aviation photograph for a Saudi aviation sustainability presentation chapter named The problem. High oblique aerial perspective above a Red Sea coastal city inspired by northern Jeddah, beside low-lying cream urban blocks and a calm hazy blue sea. A small but clearly recognizable unbranded twin-engine white airliner seen from behind and slightly above climbing across the shoreline, in the upper-middle of image. City fabric and shoreline should dominate, clear aerial depth, cool desaturated marine blue with warm sandy stone, clean late-afternoon light. Compose to crop as a vertically taller photo field on the right half of a 16:9 presentation. Keep the main subject safely around center. Precise yet natural corporate aerospace photography, no text, no branding or map graphics. Illustrative setting.

### Slide 9 · workflow-aircraft.webp

> Transparent-background photoreal aerospace editorial cutout of one unbranded Airbus A320-class narrow-body passenger jet in a shallow climb, nose pointing RIGHT and about 8 degrees upward, seen from slightly above and to the left as if by a chase airplane. The entire aircraft fits horizontally inside the canvas with 8% clear space on each side, in a landscape composition. Show a recognizable narrowbody fuselage, credible wing planform and exactly two underwing engines. Landing gear retracted. White livery, deep marine navy vertical tail with a single controlled turquoise accent, no lettering or branding. Soft upper-left studio daylight, light grey shadows on the underside only, clear but natural details. Isolated on genuinely transparent alpha with no ground, backdrop, reflections or shadows outside aircraft. The silhouette will be animated along a departure line in a premium technical aviation infographic. No text, graphic symbols, or smoke.

### Slide 16 · masar-sustainability-close.webp

> Create a wide editorial aviation photograph of a distant commercial jet climbing over the Red Sea coast at dawn. Preserve the muted blue-gray sky, mountain silhouettes, pearl cloud layers and warm horizon from the source presentation. Place the aircraft at the right and leave clear dark sky on the left for the slide title and club logo. No words or branding in the photograph.

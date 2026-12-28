# Collins Plumbing Services

Open [index.html](index.html) directly, or serve the folder using a local web server. The site uses plain HTML, Tailwind CSS 4 and vanilla JavaScript. The layout takes inspiration from [AssetTrak](https://assettrak.co.ke/).

## Development

Use Node.js 20.19+ or 22.12+ with npm.

```sh
npm ci
npm run dev
```

Edit the page in `index.html`, the interactions in `script.js` and the Tailwind source in `src/tailwind.css`. The dev command runs the Tailwind watcher and Vite together. The generated `style.css` is included so that a local file preview works without a build step.

| Command | Result |
| --- | --- |
| `npm run assets` | Recreate WebP photos and copy local font files and licences. Run this after replacing source photos. |
| `npm run css` | Regenerate the minified stylesheet. |
| `npm run build` | Rebuild CSS and assemble the static site in `dist/`. |
| `npm run preview` | Serve the built site locally. |

For hosting, use the contents of `dist/`.

## Recent Work

The six gallery photos use 512px WebP thumbnails and 1254px WebP images in the viewer. The emergency banner uses the same large image as the double-sink gallery entry. The photos were restored with AI and fine details may vary, particularly in the pump and underground junction photos. See [restoration files and prompts](assets/restored/README.md).

## Enquiries

The quote dialog and callback form prepare a message for WhatsApp at +233 20 074 7372 or an email draft to collinsplumbingsev@gmail.com. Visitors complete the send step in their chosen app. The site has no submission database or mail server. Opening a WhatsApp link sends the draft text to WhatsApp to populate the message. The map is always expanded and loads as visitors approach the contact section. Keep the coordinates in the map and the address link in sync.

The preview shows the same draft that opens in WhatsApp. Each service has its own prompt, quote request and callback wording under `jobs` in `script.js`. The optional area and email appear only when filled in. The standalone WhatsApp link uses a separate greeting without any form details.

To update contact details, change the links and visible text in `index.html` and the enquiry destinations in `script.js`. Keep service headings, footer links, form options and the keys in `jobs` in sync.

## Content to confirm before publication

- The original site cited both 28 years of experience and a 2008 start. This version uses the experience figure for the team and omits the founding date.
- The original weekend opening time was 12 am. Confirm that midnight is intended. Also confirm the map pin, phone and WhatsApp availability, licensing, warranties, reviews and the four service steps.
- The photos in Recent Work are from the supplied gallery. The hero, portrait and service photos are illustrative. See [image sources and prompts](assets/source/README.md). The portrait does not identify an actual employee.
- DM Sans and Fraunces are self-hosted with their licences in `assets/fonts/`.

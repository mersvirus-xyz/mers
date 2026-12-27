# MERS Virus

An education site about Middle East respiratory syndrome (MERS), a rare and serious disease that people can catch from camels. It is for readers who want to understand the virus without wading through technical reports. Six short lessons explain one idea at a time, let the reader try it, and ask a few questions. Every figure carries its date and a link to the official page or study it came from.

## Read this before anything else

This repository is the working code of https://mersvirus.xyz.

- **This is education, not medical advice.** No doctor or health body has reviewed or endorsed it. If you feel ill after travel, see a health-care provider and mention the trip. In an emergency call your local emergency number.
- **The figures are fixed in the code.** They were read from official pages on 26 December 2026 and do not update on their own. The site shows the date of every figure, and `src/content/facts.ts` lists each claim with its source. `npm run facts:check` prints all of them for a re-check.
- **The lessons run in the browser.** Progress is kept in the browser's own storage and can be erased there. There are no accounts, cookies, trackers or outside requests.
- **The simulation is a teaching model.** It multiplies one average number from round to round. It cannot forecast an outbreak.
- **The particle is an illustration.** The 3D model shows which parts exist and where they sit. It is not to scale, its colours are made up, and it is not built from measured structure data.
- **The token is separate from the lessons.** $MERS gives no rights, funds no research, patients or relief work, and can lose all its value. This repository contains no contract.

## Layout

| Path | What it is |
|---|---|
| `src/app/` | Pages, `token.json`, `llms.txt` and the health check. |
| `src/content/` | The facts with their sources, the six lessons, the parts of the particle, the country table, the map outlines and the questions. |
| `src/three/` | The 3D particle: shaders, geometry and the shape data, drawn with three.js. |
| `src/art/` | Rendered pictures, WebP. |
| `src/components/` | Interface parts. `lesson/` holds the lesson player and its hands-on tools. |
| `src/lib/` | Spread maths, days after contact, saved progress, and the tests. |
| `src/config/` | `brand.ts`: name, ticker, token address, links and the date the facts were checked. `token-notes.ts`: what the site says about fees and holdings. |
| `src/fonts/` | DM Sans with its license. |
| `scripts/`, `art/` | Icon builder with the logo it uses, and the local start script. |

## Run the tests

Node.js 20.9 or newer.

```
npm install
npm run typecheck
npm run lint
npm test
```

The tests check that every claim has a source and a date, that numbers in the lessons match the cited facts, that country totals add up to the headline figure, that each question has one right answer and an explanation for every option, the spread maths, and how the token page behaves before and after an address is set.

### What was checked for this snapshot

27 December 2026, Node.js v25.8.2:

- `npm run typecheck` and `npm run lint`: no errors. `npm test`: 25 pass, 0 fail.
- `npm run build`: finished, 12 pages including the six lessons.
- 550 browser checks in Chrome, 0 fail: every page and lesson step at 360, 390, 768, 1024 and 1440 pixels wide with no sideways scroll, no text over text and a clean console; one whole lesson with the keyboard only; all six lessons at phone size with touch; dragging, the map, the simulation and the particle; reduced motion; no WebGL; reading without JavaScript.
- Text contrast measured against the real pixels behind each text at 390 and 1440 pixels, 13,142 readings, none below WCAG AA. Disabled buttons and closed lesson strips were left out.
- Speed of the home page on a slowed-down computer (4 times slower processor, 1.6 Mbit/s, phone size): first text after 0.6 s, live particle after about 4 s. The page is readable before the 3D code is requested.
- Not run: the Docker image on this computer, Safari, Firefox, real phones, and a session with a screen reader. No doctor has reviewed the texts.

## Look at the site

```
npm install
npm run build
npm start
```

Open http://localhost:7700. Nothing has to be configured.

## Data sources and limits

- **World Health Organization:** the fact sheet and the expert group statement (both 24 December 2026), the outbreak notice and dashboard (figures up to 20 December 2026), questions and answers, and the global update.
- **United States Centers for Disease Control and Prevention**, the **NHS**, and published studies for the points where they add something. The full list is on the `/sources` page.
- **Where sources differ, both are shown,** for example 2 to 15 days (WHO) and 2 to 14 days (US CDC) from contact to symptoms.
- **Totals count reported cases.** Mild cases are easily missed, so the true numbers differ.
- **The particle:** three open-access papers (Li and others 2019, Durai and others 2015, Skariyachan and others 2019) for its parts, its size and the length of the genome.
- **Pictures are not to scale.** Virus particles are shown far larger than life. Map outlines are simplified from Natural Earth (public domain).

## Token

$MERS is the MERS Virus token on Robinhood Chain. Contract address: announced on https://mersvirus.xyz at launch. Until then any token that uses this name or ticker is a different one. Other tokens may use the same ticker, so compare the full address. What is known about fees and team holdings is on the `/token` page. Holding it gives nothing, and it can lose all its value. The project is independent and not linked to WHO or any other health body.

## Deploy your own

The site needs no environment variables. Build the included `Dockerfile` (port 7700, health check at `/api/health`) or import the repository into any Next.js host. Then edit `src/config/brand.ts`: name, domain, links, `DOMAIN_LIVE` once the domain answers, and the token address if you have one.

To replace the icons, run `npm run assets -- your-logo.png` with a square image of 512 pixels or more.

## Contributing

Fork the repository, branch from `main`, and run `npm run typecheck`, `npm test` and `npm run build` before opening a pull request. A change to a health claim needs a link to the official page or study and its date. For a wrong or outdated figure, open an issue with the page that shows the newer one.

## Security

Please do not open a public issue for a suspected vulnerability. Use GitHub private vulnerability reporting: open the **Security** tab of this repository and choose **Report a vulnerability**. The site's code and its Docker image are in scope; wallets, explorers and launchpads are not. There is no bug bounty.

## Notices and license

This project's original code is released under the [MIT License](LICENSE). The DM Sans font is shipped under the SIL Open Font License, see `src/fonts/`. three.js is used under the MIT License, see `public/licenses/three.txt`. Texts from health bodies and studies are summarised in our own words and linked; their names identify the source and do not mean approval. The MERS Virus name, logo and artwork belong to the project and are not licensed for reuse as a brand.

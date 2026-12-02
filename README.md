<div align="center">
<!-- hero -->

# Golden Trinity Jewellers

**A premium showroom website for a jewellery house in Kanpur: fast, static and built to convert visitors into calls.**

[![Live demo](https://img.shields.io/badge/Live%20demo-golden--trinity--jewellers.vercel.app-2ea44f?style=for-the-badge&logo=vercel&logoColor=white)](https://golden-trinity-jewellers.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

<a href="https://golden-trinity-jewellers.vercel.app"><img src="docs/demo/demo.gif" alt="Golden Trinity Jewellers in action" width="880"></a>

<sub>Recorded on the live site · <a href="docs/demo/demo.mp4">full-quality video (MP4)</a></sub>

<!-- /hero -->
</div>

## Overview

The website of **Golden Trinity Jewellers**, a jewellery showroom in Shyam Nagar, Kanpur (est. 2015). It is built to do one job well: turn a visitor into a phone call, a WhatsApp enquiry or a showroom visit.

## Features

- **Luxury dark theme** with gold accents and serif display typography.
- **Animated hero** with a gold-dust particle canvas and a shimmer headline.
- **Collections** as interactive cards with 3D tilt and image zoom.
- **Social proof**: animated stat counters and a swipeable testimonial slider.
- **Conversion paths everywhere**: click-to-call, WhatsApp enquiry and an embedded Google Map.
- **SEO**: JSON-LD `LocalBusiness` schema for rich results in local search.
- **Accessible and responsive**: mobile-first layout, and all motion respects `prefers-reduced-motion`.

## Architecture

| File | Responsibility |
|---|---|
| `index.html` | Content, sections and the JSON-LD schema. |
| `styles.css` | Theme tokens, layout and animations. |
| `script.js` | Particle canvas, tilt cards, counters, slider and scroll reveal. All vanilla JavaScript, no dependencies. |

The whole site is three files with no framework and no build step, so it loads fast on a mid-range phone on a 4G connection and can be hosted anywhere.

## Getting started

No build step. Serve the folder with any static server:

```bash
npx serve .
```

## Tech stack

HTML · CSS · JavaScript · Vercel

## Deployment

Deployed on Vercel from this repository: every push to the production branch ships automatically, and pushes that only touch this README or `docs/demo/` are skipped.

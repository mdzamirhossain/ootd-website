# OOTD website

Company website of **OOTD**: outfits from your own clothes, the weather and the occasion. *Style meets the forecast.*

Student project of Group J, module AI-driven Marketing, Hof University, winter semester 2026/27. Built with the help of AI (Claude, Anthropic).

## What it can do

- Outfit demo, AI stylist, digital wardrobe, live weather by city, packing list
- English (main language, for Europe) and German (`/de`, for the pilot in Germany), computer and phone
- 12 pages in each language with their own address, title and description
- For Google and AI tools: `sitemap.xml`, `robots.txt`, `llms.txt`, schema.org data, `hreflang` for the languages

## Languages

HTML (`site/page-en.html` and `site/page-de.html`), CSS (`public/style.css`), JavaScript in the browser (`public/app.js`) and JavaScript on the server (`server.js`, Node.js 20 or newer). No extra packages.

## Start

```bash
npm start
```

Then open http://localhost:3000

The AI stylist needs the secret `GROQ_API_KEY` in the settings of the hosting service. Never put the key into this repository. Without the key, the website answers with simple rules.

## Sources

Weather: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0). Fonts: Inter and Nunito (SIL Open Font License). Pictures of people: made with AI.

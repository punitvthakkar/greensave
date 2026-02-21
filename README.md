# Greensave

**Discover the Savings You Deserve**

Greensave is a browser-based tool for Berlin property owners to upload their property documents and instantly receive a personalised subsidy eligibility report — showing which German/Berlin renovation subsidies they qualify for, why, and how much they could receive.

## How It Works

1. **Upload** — Drop 1–4 property PDFs (Grundbuchauszug, Energieausweis, Baugenehmigung, Heizkostenabrechnung)
2. **Analyze** — Gemini AI extracts property facts, matches against 17 federal and Berlin subsidy programs, and calculates grant amounts specific to your property
3. **Review** — See eligible programs with amounts and plain-language explanations, plus greyed-out ineligible programs with reasons
4. **Download** — Export a clean PDF report with full results, disclaimers, and consultation CTA

## Features

- **No backend** — runs entirely in the browser, no data leaves your machine except the Gemini API call
- **DE / EN language toggle** — all UI text and AI responses switch between German and English
- **Dark / light mode**
- **Smart upload** — auto-assigns documents to slots by filename; manual reassignment via dropdown
- **Mutually exclusive detection** — KfW 261 EH levels are grouped as alternatives, total shown as a realistic range
- **PDF report** — downloadable via jsPDF with branding, property summary, all programs, and disclaimers

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | Vanilla CSS with custom properties for theming |
| Logic | Vanilla JavaScript (no frameworks) |
| AI | Gemini 3 Flash API (direct frontend call) |
| PDF parsing | [PDF.js](https://mozilla.github.io/pdf.js/) via CDN |
| PDF generation | [jsPDF](https://github.com/parallax/jsPDF) via CDN |
| Font | Inter (Google Fonts) |

## Files

```
index.html    — Page structure and CDN imports
styles.css    — Design system, themes, responsive layout
app.js        — Application logic (i18n, upload, API, rendering, PDF export)
subsidy2.csv  — Source subsidy database (17 programs)
```

## Setup

1. Open `index.html` in any modern browser (or serve via `python3 -m http.server`)
2. Click the **gear icon** in the header and paste your [Gemini API key](https://aistudio.google.com/apikey)
3. Upload property documents and click **Analyze**

No build step, no `npm install`, no server required.

## Subsidy Database

17 programs are hardcoded in the AI prompt, sourced from `subsidy2.csv`:

- **KfW 261** — Effizienzhaus levels 40/55/70/85 (loan + grant)
- **BAFA BEG EM** — Envelope measures (direct grant)
- **KfW 458/459** — Heating replacement (direct grant)
- **KfW 359** — Ergänzungskredit (supplementary loan)
- **KfW 261 Baubegleitung** — Construction supervision grant
- **IBB Berlin** — Effizienzhaus interest subsidy, Einzelmaßnahmen, Wohnraum Modernisieren
- **ENEO** — Energy audit grant
- **SolarPLUS** — Battery storage and studies/grid grants
- **GründachPLUS** — Green roof and facade greening
- **KfW 296** — Klimafreundlicher Neubau

## Disclaimer

This tool provides indicative guidance only and does not constitute financial or legal advice. Subsidy programs change frequently — always verify current conditions at the official program administrator before applying.

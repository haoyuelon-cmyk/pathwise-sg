# Pathwise SG

A mobile-friendly career explorer with 59 built-in guides. Students can compare study routes, save plans locally, and opt in to free AI explanations from Pollinations. Sending an exact question requires separate review. The optional on-device model uses WebLLM.

## Development

Use Node 22.13 or newer. Run `npm ci`, `npm test` and `npm run dev`.

## Publishing

Run `npm run build` and commit the updated docs directory. GitHub Pages serves docs from main. The static app uses the existing Pathwise service to log anonymous browser IDs, career categories, stages, question counts and votes. The dashboard, database and server credentials are separate. Local browser storage does not transfer between domains.

The bundled WebLLM runtime is distributed under its included license. Recommendations are educational guidance. Check programme eligibility for the relevant intake.

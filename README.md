# Unlicensed Couples Therapist

A text-based comedy relationship game where you play an unlicensed couples therapist.  
You studied to be one. You never paid to get the license. You have an office anyway.

## Game premise

Three couples may enter your office:

1. **Kylie & Connor** — newly married, already wondering if the wedding was a mistake.
2. **Fred & Shirley** — in their seventies, married for decades, and one of them has been hiding a major secret.
3. **Dave & Ashleigh** — in their forties and attending therapy because it seems like the responsible adult thing to do.

Your goal is to either:

- keep the couple together, or
- break the couple up.

The game rewards decisive movement in either direction.

## How scoring works

- The game has **3 rounds**.
- Each round has **5 interactions**.
- Each player response is scored from **-10 to +10**.
- The 5th response of each round is final guidance and is worth **double points**.
- Cumulative final score range: **-180 to +180**.

### Win states

- **+120 to +180**: You successfully kept the couple together.
- **-120 to -180**: You successfully broke the couple up.
- **-119 to +119**: You failed to create a decisive outcome.

## Run locally

Open `index.html` in a browser.

That is it. No build step is required.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload these files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save.

GitHub will give you a public URL after deployment.

## Design notes

This version is fully static and uses local JavaScript scoring heuristics.  
That means no API key, no backend, and no external dependencies.

The couple responses are generated from randomized scenario pools and branch based on the player's score trend.

A later version could add an LLM API call so the couples can respond more dynamically to any player input.

## Disclaimer

This game is fictional and for entertainment only.  
It is not therapy, medical advice, legal advice, or a substitute for a qualified professional.

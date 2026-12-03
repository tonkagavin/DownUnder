# DownUnder — campus demo

Medication-safety check for women on birth control, shown as a campus health center walkthrough. Maya records her method and other medications. DownUnder answers two things: whether the medicine and her birth control affect each other, and what adverse effects the FDA label reports for that medicine on her body. It cites the source, and asks a pharmacist when it cannot tell. A missing adverse-effect list is not “no adverse effects.” It never says “safe”. This is information from published labels and guidelines, not medical advice.

This branch is the campus demo only. The student product lives on `beta-build`.

## Stack

- `apps/api` — Fastify, Drizzle, PGlite
- `apps/mobile` — Expo Router (iOS, Android, web)
- `apps/extract` — label sentence classifier (offline)
- `packages/types`, `rules`, `rules-data`, `eval`, `ui`, `api-client`

## Run

From the repo root, with Node installed:

```bash
npm install
DOWNUNDER_DB=/tmp/downunder-visit npm run dev
```

`DOWNUNDER_DB` points the API at a fresh database. The default folder, `apps/api/data/downunder`, can abort on startup.

- API: http://localhost:4000/api/health
- Campus demo: http://localhost:8081

The demo opens in a phone on a white page. Press **Start with Maya**. The switcher at the top of the phone moves between patient, clinician, and admin.

To run the two processes yourself, use two terminals:

```bash
DOWNUNDER_DB=/tmp/downunder-visit npm run dev:api
npm run dev:web
```

Open Maya (combined pill, sertraline), Dr. Reyes’s worklist, or the admin dashboard from the hub or the role switcher. Search **rifampin** (known interaction, and the label sentence about hormonal contraceptives). **Lamotrigine** (the pill can lower its levels). **Amoxicillin** (pick the product: no known contraception interaction, and no method-linked adverse effect on the result). **Mystery herb** (not enough information). Open sertraline on the profile for the rest of its label.

## Test

```bash
npm test
npm run eval
```

Gold set v0 must report **zero dangerous misses**.

## Important

This tool does not diagnose, prescribe, or replace a pharmacist or clinician. Confirm with a licensed professional before changing medications or contraception.

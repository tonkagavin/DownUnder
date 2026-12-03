# DownUnder system architecture

The campus demo, as of 2026-12-03. The Express and sql.js shell is retired.

```mermaid
flowchart LR
  maya[MayaOnTheWeb] --> expoWeb[ExpoWeb]
  expoWeb --> fastifyApi[FastifyAPI]
  fastifyApi --> pglite[PGlite]
  fastifyApi --> rules[RulesEngine_YAML]
  fastifyApi --> rxNav[RxNav_typeahead]
  fastifyApi --> labelCache[CachedFDALabel]
  clinician[DrReyes] --> expoWeb
  director[DirectorCounts] --> expoWeb
```

- Maya, Dr. Reyes, and the director are three roles in one Expo web app. The demo draws that app inside a phone. The screen color `#e9bece` is presentation only.
- `FastifyAPI` resolves a typed medicine name to an ingredient, runs the YAML rules, and reads a cached label. A failed lookup returns "not enough information." It does not call the retired RxNav interaction API.
- `RulesEngine_YAML` decides the four outcomes. Label extraction can quote a birth-control sentence and can only add "possible." It cannot override a rule and it is not given a chart.
- `PGlite` holds the demo profile, checks, and label cache. Postgres is the target for a hosted pilot. See [plan/02-technical-architecture.md](plan/02-technical-architecture.md) §0.

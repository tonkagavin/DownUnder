# DownUnder plan · Index

Investor-ready product and business plan for DownUnder, a women's medication-safety app that checks birth control against other medications in both directions and lists adverse effects the FDA label reports for her body. Pitched to Sandai's CEO on 2026-12-03. B2B buyers first, with a free patient front door; privacy-first, no ads. The written rule is still no sale of user data. A later private sale of opt-in totals was discussed and is not adopted. See [06-risks-and-ethics.md](./06-risks-and-ethics.md) §4. The original roadmap extract is [downunder-roadmap-extract.md](./downunder-roadmap-extract.md). Facts about the running demo are in [01-product-definition.md](./01-product-definition.md) §2, not in that extract.

Founder: Gavin McKay. First audience: Sandai's CEO (meeting held 2026-12-03). Second: clinical advisor and a first health-center trial. Third: investors after Gate 3. What he asked for next is in [../pitch/post-meeting-jeremy.md](../pitch/post-meeting-jeremy.md).

## 1. What each document is for

| Doc | Purpose | Read it when |
|---|---|---|
| [01-product-definition.md](./01-product-definition.md) | What the app is and does today (honestly), what it does not do, problem evidence, personas, and a three-horizon feature roadmap with dependencies | Scoping work, writing the pilot proposal, answering "what is it" |
| [02-technical-architecture.md](./02-technical-architecture.md) | What is running (Fastify, Drizzle, PGlite, Expo web, YAML rules) and the production target (Postgres, extraction that never overrides a rule), data sources, AI scope, auth/PHI posture, gold-set harness, platform order | Building anything; security or privacy review; technical diligence |
| [03-frontend-and-ux.md](./03-frontend-and-ux.md) | HCI principles applied (Nielsen, Fitts/Hick, progressive disclosure, risk communication, WCAG 2.2 AA, health literacy), screen-by-screen outline for patient and clinician, the four-outcome risk vocabulary, privacy UX | Designing screens; comprehension testing; copy review with counsel |
| [04-business-plan-and-timeline.md](./04-business-plan-and-timeline.md) | Market sizing with explicit assumptions, buyers and pricing hypotheses, GTM, competition and wedge, regulatory path, unit economics, funding by stage, the step-by-step timeline across six phases and five gates with exit criteria and kill risks | Preparing the CEO or investor conversation; planning each quarter |
| [05-pitch-and-influence-playbook.md](./05-pitch-and-influence-playbook.md) | One-liner, objections, and influence limits. Day-of words are in [../pitch/meeting-script-v1.md](../pitch/meeting-script-v1.md) and [../pitch/meeting-script-v2.md](../pitch/meeting-script-v2.md). Clicks are in [../pitch/demo-script.md](../pitch/demo-script.md) | The day before any meeting |
| [06-risks-and-ethics.md](./06-risks-and-ethics.md) | Technical and ethical risk register with likelihood, impact, mitigation, owner, open question; the "never do" list; review cadence | Every gate review; any incident; diligence |

## 2. How to use these documents to track progress

- Each document ends with a "Progress log". Add a dated entry whenever a decision in it changes, a number is refreshed, or a milestone in its scope is reached. Keep entries to one line.
- Update the status table below at every gate review and at least monthly during Phase 0–2. "Status" values: Draft (not yet reviewed by anyone else), Reviewed (advisor, counsel, or CEO has read and commented), Active (being executed against), Stale (contains figures or decisions known to be out of date).
- Numbers labeled "estimate" or "hypothesis" are to be replaced with measured values as they arrive; when a number changes, update it in the doc that owns it (04 for market and pricing, 02 for accuracy metrics) and reference it elsewhere rather than copying.
- Timeline tracking lives in [04-business-plan-and-timeline.md](./04-business-plan-and-timeline.md) §9. Mark each step Done / In progress / Blocked with a date in the step's row rather than in a separate tracker.
- Risk tracking lives in [06-risks-and-ethics.md](./06-risks-and-ethics.md). Re-score at each gate.

### Status table

| Doc | Status | Last reviewed | Reviewed by | Next review due |
|---|---|---|---|---|
| 00-plan-index | Active | 2026-12-03 | Gavin, after the CEO meeting | Monthly |
| 01-product-definition | Active | 2026-12-03 | — | After clinical advisor signs (Gate 1) |
| 02-technical-architecture | Active | 2026-12-03 | — | Before a hosted pilot |
| 03-frontend-and-ux | Active | 2026-12-03 | — | Before comprehension testing (Phase 1) |
| 04-business-plan-and-timeline | Active | 2026-12-03 | — | Monthly; after Jeremy corrects the 80/20 |
| 05-pitch-and-influence-playbook | Active | 2026-12-03 | — | Before the next meeting |
| 06-risks-and-ethics | Active | 2026-12-03 | — | Gate 1 |

## 3. Key recommendations in one place

- Running demo: TypeScript, Fastify, Drizzle, PGlite, Expo web, rules as YAML. Production target remains Postgres. Label extraction runs inside the API on a cached label and cannot override a rule. ([02](./02-technical-architecture.md) §0)
- Platform order: the campus demo is responsive web now. Native Expo as a store app stays after Gate 3. Partner API and SMART on FHIR stay after Gate 4. ([02](./02-technical-architecture.md) §8)
- Near-term motion, from the 2026-12-03 meeting: do not sell yet. A free clinician preview on practice cases, no student medication lists. Triangle campus emails only after Jeremy reviews them. A community health center in his network may be a better first trial than a campus. ([04](./04-business-plan-and-timeline.md) §4)
- Ask he left: a five-slide deck, a blurb he can forward, and a written correction of the 80/20. Not a wire and not a venture round. ([../pitch/post-meeting-jeremy.md](../pitch/post-meeting-jeremy.md))
- Biggest risk: false reassurance from a "no known interaction" result; mitigated by removing "safe" from the vocabulary, first-class abstention, a zero-dangerous-miss gate on a pharmacist-labeled gold set, and a clinician loop. ([06](./06-risks-and-ethics.md) §1)

## 4. Top 10 decisions still open for Gavin

| # | Decision | Why it matters | Where it is discussed | Needed by |
|---|---|---|---|---|
| 1 | What the offered 80/20 covers (company, IP, grant money), what Sandai puts in (credibility, introductions, marketing, grant writing, development), and who owns the IP before there is a company | SBIR eligibility, what can be said to a school, and whether Sandai's name is on the product | [04](./04-business-plan-and-timeline.md) §8; [../pitch/post-meeting-jeremy.md](../pitch/post-meeting-jeremy.md); [06](./06-risks-and-ethics.md) E12 | Before any school email or grant |
| 2 | Interaction data strategy: curated tables plus mirrored labels now; whether and when to add a commercial license (DrugBank, FDB, Medi-Span, Lexicomp) | Coverage, cost, redistribution terms for patient display | [02](./02-technical-architecture.md) §4; [06](./06-risks-and-ethics.md) T1, T4 | Gate 2 |
| 3 | First trial: Triangle campus or a community health center Jeremy already knows. Clinician preview on practice cases, not live student lists. Who signs, HIPAA or FERPA | He asked for free use and users before any sale | [04](./04-business-plan-and-timeline.md) §4 | After he reviews the outreach draft |
| 4 | Clinical advisor: who, compensation (stipend plus equity), authorship terms | Gate 1 requires it; labeling schema depends on it | [04](./04-business-plan-and-timeline.md) §9 step 0.4 | January 2027 |
| 5 | Pricing model: confirm or revise the campus tier sheet and telehealth API pricing after the first ten buyer conversations | Unit economics and seed narrative | [04](./04-business-plan-and-timeline.md) §3, §7 | Before Gate 3 |
| 6 | Regulatory posture for the patient view: informational-only copy with evidence, or gate `none_known` behind clinician confirmation during the pilot | Device exposure and false-reassurance harm | [02](./02-technical-architecture.md) §6.5; [06](./06-risks-and-ethics.md) E1, E6 | Counsel memo, January 2027 |
| 7 | Privacy architecture for consumer accounts: standard encryption with short retention, or user-held-key end-to-end encryption that prevents producing method history even under legal process | Post-Dobbs risk vs support and recovery cost | [02](./02-technical-architecture.md) §6.3; [06](./06-risks-and-ethics.md) E3 | Before pilot build |
| 8 | Team: which hackathon members are still involved and under what terms; first contractor hire; when Gavin goes full time | Single-engineer dependency; "why you" answer | [05](./05-pitch-and-influence-playbook.md) §4; [06](./06-risks-and-ethics.md) T10 | Scoping sprint |
| 9 | Planned Parenthood and Bedsider: keep as content or distribution partners, or drop | Credibility and distribution vs political exposure for campus buyers in some states | [04](./04-business-plan-and-timeline.md) §5 | Phase 1 |
| 10 | Name and brand: keep "DownUnder" (and retire "Discover what's down there") or rename for clinical buyers | Procurement and clinician credibility | [05](./05-pitch-and-influence-playbook.md) §4 | Before pilot proposal |

Also pending but smaller: grant timing and SBIR eligibility (follows from #1); minimum account age and under-18 policy (counsel); supplement handling strategy; Spanish timing.

## 5. Files

Plan, in `doc/plan/`:

- `00-plan-index.md` (this file)
- `01-product-definition.md`
- `02-technical-architecture.md`
- `03-frontend-and-ux.md`
- `04-business-plan-and-timeline.md`
- `05-pitch-and-influence-playbook.md`
- `06-risks-and-ethics.md`
- `pricing-hypothesis.md` — where the dollar figures come from
- `downunder-roadmap-extract.md` — the November 2026 extract of the retired shell
- `downunder-beta-build-brief.md` — historical handoff; the demo followed it

Pitch, in `doc/pitch/`:

- `post-meeting-jeremy.md` — 2026-12-03 notes and the email
- `meeting-script-v1.md` and `meeting-script-v2.md` — what to say
- `demo-script.md` — what to click

The current demo diagram is [../systemArchitecture.md](../systemArchitecture.md).

## Progress log

- 2026-11-07: Initial draft.
- 2026-12-03: Meeting held. Index points at the running demo and the post-meeting notes.

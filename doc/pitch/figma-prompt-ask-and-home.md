# Figma prompt — Ask, home links, and the sertraline effect

Paste everything under the line into the same Figma file. This corrects the last make. Do not redesign the visual system. Add the missing frames and wire every control in the prototype.

---

The last file missed the Ask DownUnder tab. It is a real screen, fourth icon in the bottom bar, a speech bubble. It also left the home-page links unwired. Fix both. Every control named below must navigate somewhere. A dead button is a failed frame.

Keep the existing visual system: background #FBF3F6, berry #C13A66, plum #6B3A58, ink #3A2432, pill buttons at 48px, outcome chips with icon plus words plus their own colors, never the word “safe,” never a green checkmark on a medical result.

## Ask DownUnder — frame `/ask`

Bottom tab, speech bubble, name “Ask.” Title “Ask DownUnder.” Body: “Answers come from our reviewed tables and from the adverse effects on a check you already ran, with citations. Your profile is not sent to a third-party model. This is not a doctor.”

A multiline field. Three suggestion chips, in this order, each a real tap:

1. “Does rifampin affect the pill?” Tapping it fills the field and opens an answer card titled “From our sources.” Text: rifampin can make the combined pill less effective by speeding how the body clears hormones. Citation line: FSRH, inducers, rifampin.

2. “Does lamotrigine affect the pill?” Answer card “From our sources.” Text: the combined pill can lower lamotrigine levels, which may make lamotrigine less effective. This is the other direction. Citation: FSRH, lamotrigine.

3. “Do most antibiotics cancel the pill?” Answer card titled “We cannot answer that.” Text: “I can only answer from our reviewed tables. ‘Antibiotics’ is not a drug name in those tables, and ‘the pill’ is not the full method name. Ask a pharmacist.” This refusal is correct. It is not an error screen.

A primary button “Ask” repeats whichever chip was last tapped. Link the three chips and the Ask button in the prototype. Do not leave this tab as an empty icon.

## Home — every control does something

Frame `/home`, “Hi, Maya.” Wire these, each to its own frame:

- The method card and “Edit profile” go to `/profile`.
- “Check a medication” goes to `/check`.
- “Check my whole list” goes to a result frame whose title is “sertraline,” not “Combined pill.” The chip is “No known interaction in our sources,” using the sentence in the next section. Sertraline hydrochloride is the same drug and uses this same frame. Do not use “Not enough information” for it. Do not use the word unknown.
- Recent checks, if you show one, are titled with the medicine name (rifampin, or sertraline). The method name “Combined pill” can appear in the sentence under the title. It is not the title.
- “Privacy center” goes to `/privacy`: title “Privacy center,” what we store (method, medicines, age, smoking, four eligibility facts, check results), toggles for analytics and sharing with the clinic both off, buttons “Export my data” and “Delete everything.”
- “How DownUnder decides” goes to `/how`: the four outcome chips with one sentence each. The none-known chip says this is not the same as safe.
- “Find a pharmacist” goes to `/help`: title “Find a pharmacist or clinic,” a card for the demo campus clinic weekdays 8am–5pm, and a pharmacist card. Emergency line: if this is an emergency, call 911.
- “What comes after day one” goes to `/planned`.
- The four tabs go to `/home`, `/check`, `/profile`, and `/ask`.

## Profile, save, and sertraline

Frame `/profile`. Method card “Combined pill” with “Change method.” Medicines: one row, “sertraline (Zoloft),” with a text button “Label effects.”

Sertraline is on her list because she takes it every day. It is not an unknown drug. Tapping “Label effects” opens the label on this same screen:

- Birth-control sentence, shown first: “Studies of SSRIs taken with hormonal contraception did not show the combined pill working less well. Sertraline itself was not one of the drugs in those studies. That is not the same as safe.” Source: Berry-Bibee et al., Contraception, 2016, SSRIs and hormonal contraception.
- Then the rest of the label, which is not about the pill: nausea, diarrhea, bleeding risk with aspirin or NSAIDs, and the young-adult warning about suicidal thoughts.

Health facts sit under the medicines. One line of explanation on the frame: “These do not change the drug check. They answer whether this method is a poor fit for her, such as the combined pill if she smokes at 35 or older.” Then an age field showing 20, a switch “I smoke” off, and four switches off: migraine with aura, high blood pressure, history of a blood clot, breastfeeding. Primary button “Save health facts.”

These facts are CDC eligibility for the method. They are not the rifampin interaction. Maya is 20 and does not smoke, so saving them does not change the rifampin result.

The prototype for that button, with age 20, always opens a confirmation row on the profile: a checkmark, not an X, and the sentence “Health facts saved. They are used only for eligibility checks such as smoking at 35+ with the combined pill.” Do not show the word fetch. Do not show an error state for this button on the demo path. An X is allowed only on a separate prototype branch where the age is not a whole number from 13 to 60, with the sentence “Age needs to be a whole number from 13 to 60. Nothing was saved.”

## Demo prototype, in order

1. `/` Start with Maya → `/home`
2. Check a medication → `/check` → Use rifampin → Check rifampin → `/result` known interaction, one birth-control sentence only
3. Talk to a pharmacist on the result → `/help`
4. Demo bar “clinician” → `/clinic` → the rifampin row → `/clinic/check` → Advised stays on that frame
5. Demo bar “admin” → `/admin` with the sample-campus sentence above the numbers
6. Demo bar “patient” → `/home` → What comes after day one → `/planned` → Missed-dose guidance, then Hormonal conditions
7. Bottom speech-bubble tab from home → `/ask` and the three chips above
8. Profile tab → Label effects on sertraline, then Save health facts → the checkmark row, age still 20
9. Profile → Sign in → `/account` → Use a passkey → the confirmation card
10. On `/clinic/check`, Advised → the note → Copy note → the button reads “Note ready”
11. On `/admin`, Show sign-off, Show the gold set, 90 days, and Run label extraction on rifampin. Each reveals a sentence. No student name.

## Day one, the product a health center has when it goes live

Add these frames if they are missing. Wire every control. A tap must open the frame or reveal the sentence named here. A dead button is a failed frame. Do not mark day-one frames as “coming soon.”

Patient, mobile width:

- `/` Hub. “Maya was just prescribed rifampin.” Button “Start with Maya.”
- `/home` Method card, Check a medication, Check my whole list, Recent checks titled with the medicine, Privacy center, How DownUnder decides, Find a pharmacist, What comes after day one, and the four tabs.
- `/profile` Change method, medicine row with Label effects, Remove, Sign in, Save health facts with the checkmark.
- `/account` Two choices: “Check without an account” and “Save with a passkey.” The primary button reveals: “Passkey noted. In the shipped app her phone asks her to confirm. This demo stays on the role switcher.”
- `/check` Must-pick search, Check rifampin, progress line.
- `/result` Known interaction, one birth-control sentence, What does this mean?, Talk to a pharmacist, Ask a pharmacist, Ask DownUnder about this.
- `/ask` The three chips from the top of this prompt.
- `/how` Four outcome chips. None known is not safe.
- `/help` Campus clinic hours and a pharmacist. Emergency: call 911.
- `/privacy` What we store, analytics off, share with clinic off, Who viewed my data (“Only you in this session so far.”), Export my data reveals “Exported,” Delete everything asks, then Keep my data returns.
- Display on the shell: Text default / larger / largest, Contrast standard / higher, Motion full / reduced.

Nurse practitioner, wider frame:

- `/clinic` “Dr. Reyes.” One shared rifampin row, “awaiting your review.” Link “What comes after day one.”
- `/clinic/check` Consent banner, the passage, evidence line, note field, Advised as the primary button, Confirmed and Dismissed secondary. After Advised, a card with the sentence and “Copy note,” which changes to “Note ready.” The card says DownUnder does not write the campus chart.

Director, wider frame:

- `/admin` Sample-campus sentence above the numbers. Known interaction flags, and one row “Suppressed (&lt;10).” No names.
- “Show sign-off” reveals: rules version 2026.11, not signed yet, a row cannot ship until the advisor signs.
- “Show the gold set” reveals: the gate is 150 to 300 pairs and zero dangerous misses. This demo is 50 pairs.
- Retention buttons 90, 180, 365 days. 90 days reveals “Retention set to 90 days.”
- “Run label extraction on rifampin” reveals that a model can only add “possible interaction” and never sees a student’s chart.
- Link “What comes after day one.”

## After day one, then the platform

Frame `/planned`. Title “What comes after day one.” Two groups.

The next year, each row opens a preview frame. The check does not run. One sentence on the finished screen:

- Pilot measures — pharmacist-confirmed flags and minutes saved, for the write-up.
- Drugs that require birth control — isotretinoin, a reliable method is required, source iPLEDGE.
- Missed-dose guidance — one missed combined pill yesterday, take it when she remembers, no extra method for one pill.
- Campus sign-in and retention — staff use the campus account. The demo switcher goes away. Students are not on the roster.
- Note for the chart — beyond the copied sentence, a one-page note she pastes. DownUnder still does not write the chart.
- Pharmacist quick check — no student account. Method plus one drug. A hand-out.
- Spanish — buttons and guidance in Spanish. The FDA sentence stays English. Never the word “seguro.”
- Rules change log — what changed, who signed, the date. Old checks are not rewritten.
- Telehealth API — one check call returns the outcome, the sentence, and the source.

The platform, each row the same kind of preview:

- Health-record connection — she opens DownUnder from the chart. A flag can be filed back as a note, not an order.
- After graduation — she keeps the list. The app stays free. The health center no longer sees her.
- Hormonal conditions — PCOS, endometriosis, or hormonal acne, checked with the same engine. This is a second module.
- Pregnancy and breastfeeding — LactMed and the label section. Not a diagnosis.
- Menopause — hormone therapy against her other medicines. The record from 20 is the one still in use.
- Screening reminders — opt-in for cervical screening and HPV vaccination. The lock screen does not say the reason.
- Counts across campuses — totals only, opt-in only, under ten dropped, no name, private contract, not an advertiser.

The prototype path for this section is only `/planned` → Missed-dose guidance → back → Hormonal conditions. The other rows must still be tappable.

Name every frame with its route. Match this copy. Do not invent a slogan, a green success state, or the word safe.

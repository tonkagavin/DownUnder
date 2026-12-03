# Figma prompt

Paste everything under the line into Figma Make. Ask for a Figma file with named frames, not a marketing site.

---

Design a modern mobile-first health app called DownUnder for a live campus demo. Phone width 390. One flow a presenter can click in order. Quiet, warm, and serious. It is for college-aged women, not a clinic poster and not a neon wellness brand.

## What the product is

DownUnder tells a woman whether a new medicine and her birth control affect each other, and whether the FDA label describes an adverse effect because she is on that method. It cites the source. It says “ask a pharmacist” when it cannot tell. It never says “safe,” “protected,” or “fine.” It never uses a green checkmark for a medical result. Students use it free. A student health center pays.

The person in the demo is Maya, 20. Combined pill. She already takes sertraline (Zoloft). Urgent care just prescribed rifampin. Her pill, her antidepressant, and this new drug came from three different places. Nobody checked them together.

The other people, who are not on her screen unless the presenter switches role:

- Dr. Reyes, nurse practitioner in student health. She reviews only checks Maya chose to share. She records Advised.
- The student health director, the buyer. She sees counts only. No names. Any count under 10 is hidden. The numbers in this demo are a sample campus, and the screen must say that.
- A pharmacist is a later user and is not a screen in the main flow.

## Visual system

Background #FBF3F6. Cards white, radius 18, hairline border #F0C9D6. Ink #3A2432. Muted text #7A4F5E. Primary button dusty berry #C13A66, white label, pill shape, height 48. Secondary button white with plum #6B3A58 border and label. Small brand mark: rounded square “DU” in berry.

Outcome chips use icon plus words plus their own color. Do not tint them with the brand pink.

- Known interaction — act. Background #F8D9C8, text #8A3210, icon !
- Possible interaction — check. Background #F7E6C4, text #7A5208, icon !
- No known interaction in our sources. Background #E4E0F2, text #4A3D78, icon i
- Not enough information — ask a pharmacist. Background #EBE4E6, text #5A4A4E, icon ?

Type is a plain grotesque. Display headlines are large and tight, about 30px, weight 700. Body 16px, line height 24. One idea per sentence. Grade 6 to 8 reading level.

Bottom tab bar, icons only, with an accessible name: home, search, person, speech bubble. Active tab is berry with a 6px dot. Top of every screen: a slim demo bar reading “Campus demo” with three pills, patient, clinician, admin. Under it, a “Display” text button. Do not design a settings app. Display is text size, contrast, and motion only.

## Frames, in click order

Name each frame with the route so an engineer can map it.

1. `/` Hub. Eyebrow “One visit.” Title “Maya was just prescribed rifampin.” Two sentences: she is 20, on the combined pill, and takes sertraline; the question is whether she can start rifampin without the pill failing. One primary button, “Start with Maya.” A small disclaimer: this is information from published labels and guidelines, not medical advice. A second line: a result of “no known interaction in our sources” is not the same as “safe.”

2. `/home` Maya. Compact DU mark and the word DownUnder. Title “Hi, Maya.” Body: “You were just prescribed a medicine. Check it against your combined pill before you start it.” A card: round “Pi” glyph, label YOUR METHOD, “Combined pill,” “sertraline (Zoloft),” link “Edit profile.” Primary “Check a medication.” Secondary “Check my whole list.” Section RECENT CHECKS with one empty line: “None yet.” Then text links: Privacy center, How DownUnder decides, Find a pharmacist, and “What the finished product adds.”

3. `/check` Title “Check a medication.” Body: we check it against her birth control; if the label describes an adverse effect because of that method, we show that sentence; the rest of the label stays on the medicine in her profile. A small card showing Combined pill and sertraline. A search field with placeholder “Type a brand or generic name,” filled with “rifampin,” and one result row “Use rifampin.” Primary button “Check rifampin.” Secondary “Edit method and list.” Show a three-step progress line under the button, only the first step filled: Identifying medication, Reading the label and adverse effects, Applying guidelines.

4. `/result` The answer. Chip “Known interaction — act.” Headline: “rifampin can make your Combined pill less effective by speeding how the body clears hormones.” Next sentence: ask about an IUD or the shot, or add a barrier method during use and for 28 days after stopping. Text link “What does this mean?” Section “Because of your birth control.” One quoted line only: “Rifampin may reduce the effectiveness of hormonal contraceptives. A backup method is recommended.” Source line “FDA label (demo excerpt).” Do not show liver warnings, stomach side effects, or sertraline’s suicidality warning on this screen. Footer lines: Checked against Combined pill, rifampin, sertraline. Not checked: a full check of every medicine against every other medicine. A card “What will you do next?” with three options: Use condoms too, Talk to a pharmacist, Ask my prescriber. Primary button “Ask a pharmacist.”

5. `/clinic` Wide layout, max 720. Eyebrow “Student health · nurse practitioner.” Title “Dr. Reyes.” Body: Maya shared one check. Open it, read the passage, and record that you advised her. Students never see this list. One row: the known-interaction chip, the rifampin sentence, and “rifampin · awaiting your review.”

6. `/clinic/check` Same wide layout. A line: “Consent banner: Maya shared this check for clinical review.” The chip, title “Independent review,” the why and what-to-do sentences, one evidence card “rifampin → Combined pill” with the guideline source. A note field. Primary button “Advised.” Secondary “Confirmed” and “Dismissed,” equal height, not red.

7. `/admin` Wide layout. Eyebrow “Student health director.” Title “What this campus is asking.” First sentence, before any number: “These counts are a sample campus, not a live tally of the clicks in this demo.” Then say she uses them for staff time and next year’s budget, anything under 10 is hidden, and she never sees a name. Cards: Checks this week 42. Known interaction flags 11. Possible interaction flags, Suppressed (<10). No known interaction in our sources 19. Not enough information, Suppressed (<10). Abstention rate 10. No charts that imply a named student.

8. `/planned` Title “What the finished product adds.” One sentence: each row opens a picture of the finished screen; the button works; the check behind it does not run. Three groups, Now, Pilot, Platform. Rows as text buttons with a one-line who: Pharmacist-labeled gold set. Advisor sign-off. Passkey sign-in. Label sentence model. Campus security review. Pilot measures. Drugs that require birth control. Missed-dose guidance. Campus sign-in and retention. Note for the chart. Pharmacist quick check. Spanish. Rules change log. Telehealth API. Health-record connection. After graduation. Hormonal conditions. Pregnancy and breastfeeding. Menopause. Screening reminders. Counts across campuses.

9. `/planned/missed-dose` and `/planned/needs-contraception` as two preview frames. Each has a small “Pilot · preview” label and a card titled “On the finished screen.” Missed dose: she missed one combined pill yesterday; take it when she remembers; no extra method for one missed pill; reminders are opt-in. Needs contraception: isotretinoin is on her list; a reliable method is required; the source is iPLEDGE. Both say this is not a live check.

## Do not design

No marketing homepage, no illustration of a uterus, no stock photo of a smiling doctor, no green success state, no word “safe,” no cycle tracker, no symptom checker, no paywall, no ads. Do not show every feature on the home screen. The home screen is the prescription. The planned list is where the rest lives.

## Handoff

Use auto layout, 8px spacing, and the color styles above as variables named `bg`, `ink`, `accent`, `secondary`, and one style per outcome. Name the frames with the routes in this prompt. Prototype the clicks in order: Start with Maya → Check a medication → Use rifampin → Check rifampin → Talk to a pharmacist, and from the demo bar to clinician, the rifampin row, Advised is not required to navigate, then admin. From home, link “What the finished product adds” to the list, and link the two preview rows. This file will be implemented in an existing Expo app, so match the copy exactly and do not invent new slogans.

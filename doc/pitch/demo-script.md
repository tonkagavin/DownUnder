# Campus demo script — what to click

On the day, hold the meeting script. This page is only the clicks. Words are in [meeting-script.md](./meeting-script.md), matched to the same step numbers.

Branch `campus-demo`. Demo: http://localhost:8081. API: http://localhost:4000. If the banner says the check service is not running, stop. That is not a result.

The demo is a phone on a white page. The screen inside the phone is `#e9bece`. The switcher is at the top of the phone.

Maya is 20, combined pill, sertraline. Do steps 1 through 6, then step 9. Steps 7 and 8 only if he asks to see more.

## 1. Open (`/`)

Press **Start with Maya**.

## 2. Her list (`/home`)

Confirm **Combined pill** and **sertraline (Zoloft)**. A recent-check title is the medicine, such as sertraline or rifampin. It is not the words Combined pill. An older row can still show the old title until that check is run again. Press **Check a medication**. Do not press **Check my whole list**.

## 3. The check (`/check`)

Type `rifampin`. Wait for hits. Press **Use rifampin**. Do not pick a combination product and do not press **Add rifampin as written**. Press **Check rifampin**. Wait. A check can take several seconds.

## 4. The result (`/result/...`)

Show, in this order:

- The chip **Known interaction — act**
- The sentence that rifampin can make the combined pill less effective
- What to do: a method inducers do not affect, or a barrier method during use and for 28 days after
- **Because of your birth control** — the label sentence about hormonal contraceptives. Liver injury and sertraline’s other warnings are not on this screen
- Press **Ask a pharmacist**. That opens Find a pharmacist. It does not add the check to Dr. Reyes’s list. The choice **Talk to a pharmacist** says it stays with Maya and is not sent to campus. In this demo her rifampin check is already on the clinician list, because this session shows every check she ran.

Leave **What does this mean?** for step 7.

## 5. Nurse practitioner

Top switcher → **clinician**. Open the rifampin row. Show the passage. Press **Advised**. The note appears. Press **Copy note**. It reads “Note ready.” That does not write the campus chart.

## 6. Director

Top switcher → **admin**. Do not read the numbers until you have said they are a sample campus. Point at **Known interaction flags** and at any row that says **Suppressed (&lt;10)**. Then press **Run label extraction on rifampin** without waiting for him to ask. That is the AI doing its one job. **Show sign-off**, **Show the gold set**, and **90 days** only if he asks what else is on this screen. None of those show a name.

Stop here for the visit.

## 9. After day one (`/home` → What comes after day one)

This screen is in the demo. Switcher → **patient**. That opens her home. Press **What comes after day one**. Open two rows. Each one is a small sketch of that screen, not a paragraph. You describe it. The check does not run.

- **Missed-dose guidance** under The next year
- **Hormonal conditions** under The platform

Do not open every row unless he asks. If he asks what a rule is: a reviewed row. This drug, this method, which way the effect goes, what she should do, and the source. The rules change log stores which version made each result. Old checks are not rewritten. Spanish, if he asks, is the app and the guidance in Spanish. The FDA quote stays in English, with a note.

The next year: pilot measures, drugs that require birth control, missed-dose guidance, campus sign-in and retention for staff, the chart beyond a copied note, pharmacist quick check, Spanish, rules change log, telehealth API.

The platform: health-record connection, after graduation, hormonal conditions, pregnancy and breastfeeding, menopause, screening reminders, counts across campuses.

Sign-in, the gold set, the advisor signature, retention, and the label model are already on the day-one screens. They are not in this list.

## 7. Extra feature — what the words mean

From the result, press **What does this mean?** (`/how`). This is the four outcomes. Go back.

## 8. Extra feature — the rest of a label, and display

Switcher → **patient**. Profile icon.

- Press **Label effects** on sertraline. The birth-control sentence is the real one: studies of SSRIs with hormonal contraception did not show the combined pill working less well, and sertraline itself was not in those studies. That is not “safe,” and it is not “unknown.” Sertraline hydrochloride is the same drug. A check of it is titled sertraline, chip **No known interaction in our sources**, with that sentence. It is not **Not enough information**. Nausea, bleeding, and the young-adult warning are also on this label. They are not on the rifampin result.
- Press **Save health facts**. Leave age at 20. A checkmark and this sentence: they are used only for eligibility, such as smoking at 35 or older with the combined pill. That save does not change the rifampin result. An X appears only if the age is not a whole number from 13 to 60. The line never says fetch.
- Press **Display** in the bar under the switcher. Show text (default / larger / largest), contrast (standard / higher), motion (full / reduced). Set them back to default, standard, and full before you leave.

## Ask (`/ask`) — three suggested questions

Press them in order.

1. **Does rifampin affect the pill?** A real answer. Rifampin is a name in the inducer table.
2. **Does lamotrigine affect the pill?** A real answer. Lamotrigine is a name in the reverse-effect table.
3. **Do most antibiotics cancel the pill?** The card says **We cannot answer that**. “Antibiotics” is not a drug name in the tables, and “the pill” alone is not enough to match a method row.

A question gets a sourced answer only when it names a medicine in the reviewed tables (rifampin, lamotrigine, the other inducers, isotretinoin, and the other named rows) or a method by the name we list, such as “combined pill.” Diagnosis, a dose, “should I stop,” and emergencies are also refused, with their own sentence. Anything else gets this same “we cannot answer that” card. That card is the product working. The checkmark is only on **Save health facts**.

## If the screen is wrong

- Search spins: wait, then pick **Use rifampin**.
- Banner says the check service is not running: the API on port 4000 is down.
- Red error overlay: reload http://localhost:8081.

# Meeting script — earlier version

This is the script from before the asides and stage directions. The one with those is [meeting-script-v2.md](./meeting-script-v2.md). Clicks are in [demo-script.md](./demo-script.md).

About 25 minutes. Short sentences. A question at the end of each block, then stop and let him answer. Energy up. Do not invent a capability. The money section below is the older version, with the plan’s figures.

One line to repeat: "AI reads the label. Rules decide. A pharmacist signs."

## Personas and stakeholders — say this before the laptop

"Maya is the person the app is for. She is 20, a student, on the combined pill. Her pill comes from one place, her sertraline from campus counseling, and a new prescription, rifampin, from urgent care. She wants an answer on her phone in under a minute. She will not pay, and she will not read a label. She does not want the university to see a check she did not share.

Four people around her decide whether this exists.

Dr. Reyes is the nurse practitioner in student health. She is the clinician. She answers ‘does this cancel my pill?’ today from memory or a pharmacy call. She gets the shared check, the passage, and a button to record that she advised Maya.

The student health director is the buyer. She signs. She pays for Dr. Reyes’s list and for counts with no names, and she uses those counts for staffing and next year’s budget.

A pharmacist, on campus or at a drugstore, is the later user. She needs the same check without a student account, and a hand-out. That screen is on the later list. It does not run today.

You, and Sandai, are the sponsor. The privacy office and campus IT have to say yes before a pilot, and a pharmacist advisor has to sign the rules. They are not in this demo. They are why the next four months are a lawyer, an advisor, and a security packet, not more buttons."

## Open — say this before the laptop

"Women are picking up prescriptions from three different places, and nobody is checking them against the birth control. That is a care gap, and it is a technology gap. I built the check. I want your read on whether it is a company."

"That is Maya. The health center is who pays, because Dr. Reyes is answering this from memory today."

"This sits next to work I already do with you. I am in the Sandai training program. I am on the FQHC audit. Campus clinics and health centers have the same hole: the birth control and the other medicine never land in one place."

"The AI does one job, and it does it on purpose. It reads public FDA labels and pulls the birth-control sentence, with a pointer back to the exact passage. It is tested against a pharmacist-labeled set, and the gate before a campus relies on it is zero dangerous misses. It cannot override a rule. It never sees her chart. When it cannot tell, it says so. That outcome is the product, not a crash."

"Does that match how you want AI to sit in a health product, or do you want it doing more than reading?"

## 1. Open the phone — say this, then click step 1

"This is her phone. Combined pill. Sertraline already. Rifampin just landed. Nobody who wrote those prescriptions has the other two."

## 2. Her list — say this, then click step 2

"This is what she already told it. The pill, and sertraline. She does not pay. The button that matters is the new prescription."

## 3. The check — say this, then click step 3

"She has to pick the real product. A typed word is not a check. If I pick the combination with isoniazid, we would be checking the wrong drug."

If it pauses: "It is reading the ingredient and the label. That pause is the check."

## 4. The result — say this while step 4 is on screen

"Known interaction. Act. Rifampin can make this pill less effective. The move is a method this kind of drug does not weaken, an IUD or the shot, or a barrier method while she takes it and for 28 days after."

"The sentence under that is the one the label ties to hormonal birth control. That is the sentence the AI is allowed to quote. The liver warning is real, and it is not on this screen, because the pill did not cause it."

"Ask a pharmacist opens the clinic. It does not file the check. In the product, Dr. Reyes sees a check only after Maya shares it. In this demo the rifampin check is already on her list, so I can open it."

## 5. Nurse practitioner — say this, then click step 5

"Dr. Reyes is the nurse practitioner in student health. Not the director. Students ask her, from memory: does this antibiotic cancel my pill. Today she answers from memory, from a reference, or by calling the pharmacy."

"She reads the passage. She records Advised. Copy note is the sentence she can paste. This does not write the campus chart."

Press **Advised** while you say that.

"Is she the buyer, or only the person who uses it?"

## 6. Director, then the AI — say this, then click step 6

"The buyer is the student health director. She cannot open this and find Maya. These figures are a sample campus, not the clicks we just made."

"What she pays for is the counts. How many checks. How many known interactions. How often we could not tell. Anything under ten is hidden, so one student cannot be picked out. No name. No medicine list. She uses that for staffing and for next year’s budget."

Then press **Run label extraction on rifampin**. Do not wait for him to ask.

"This is the AI doing the only job it has. It read the public rifampin label and pulled the birth-control sentence. It can add ‘possible.’ That is the ceiling. It cannot overrule the guideline you just saw, and her chart never left the building."

"The test in front of that is a pharmacist-labeled set. Zero dangerous misses, or a campus does not rely on it. This demo is not that set yet. The gate is the point. In a field where a wrong answer hurts someone, the useful AI is the one that knows when to stop."

"What would you need to see before you trusted that stop?"

## 9. After day one — say this, then click step 9

"What you just used is day one. One question. Three roles. She is free. The center pays for the list and the counts."

"The next two screens are in the demo. They are sketches. The buttons open. The checks do not run."

Open **Missed-dose guidance**. "Next year, still this product. She missed one pill. The screen follows the guideline. A reminder is opt-in."

If he asks what else is in that year, point at the list and name only what he asks. Spanish means the app and the guidance in Spanish. The FDA quote stays in English, with a note that it is the label’s language. A rule is a reviewed row: this drug, this method, which way the effect goes, what she should do, and the source. The rules change log stores which version made each result. When the advisor changes a row, the history shows what changed and who signed. Old checks are not rewritten.

"What I want to try next, and we do not have: the model watches FDA label changes and drafts a rule update for a pharmacist to sign. Later, and only after women have opted in and there is real use, models on those de-identified totals. Not a diagnosis. Not a prediction about Maya."

Open **Hormonal conditions**. "This is the platform, and only when a second question ships on the same record. Same engine. PCOS, endometriosis, or hormonal acne, checked with her method. Not a new app."

"After graduation, her profile moves off the campus account onto a personal one, email and a passkey. The list stays. The clinician and the director can no longer see her. The check stays free. Counting her in the totals is opt-in and off. I do not have a revenue line from alumni themselves. They make the record more useful to a telehealth company, a pharmacy, or an insurer, and they are who the later modules are for. Who pays for a 27-year-old is a hypothesis. The pilot has to test it. I will not invent that answer."

"Which of those later screens is a buyer, and which is just a feature?"

## The money — after the demo

"Four checks, in the order they can arrive.

A student health center. Up to about $5,000 for a pilot in August 2027, if the director signs by June. The subscription is about $6,000 to $30,000 a year starting August 2028, for the review list and the counts. Five to ten campuses is about $100,000. A pilot campus can convert as early as January 2028. Nothing from a university arrives this winter. They buy on the fall calendar.

The counts, sold. Not now. After campuses are live and students have opted in. Private contract. De-identified totals. Cells under ten dropped. No names. That is a second line on top of the subscription, which is why a buyer pays in the first place: the data is the product she is buying for her own campus, and the same shape of data is what someone else can buy without ever receiving a student.

A research grant. You were right about SBIR. The next deadline is January 5, 2027, and a funded project cannot start before July 2027, so it cannot pay for this winter. Phase I is on the order of a few hundred thousand dollars for the science. We would confirm the institute with a program officer before writing. Your ownership of the company can make us ineligible. That is a lawyer’s question, not a guess.

Sandai, from now through July 2027, if you want this to reach that August pilot. My time, a lawyer for the company and the IP, a stipend for one pharmacist, and an introduction to that person. The written range through July is $300,000 to $600,000 in cash and time. I will not ask you to wire that today. If you want a February number, I will send it within a week."

Then ask, and stop:

"Do you think this is a viable product? If it is, will Sandai cover the stretch to February — time, counsel, a pharmacist, and one introduction — or will you introduce the clinician and someone who has written a grant and not put money in? What would you need to see?"

Write down his words.

### If he leans toward paying

Repeat the pieces: time, counsel, pharmacist stipend, one introduction. Ask who else at Sandai has to agree. Offer the July range only if he asks what happens after February. "I will send the February budget and the IP question by [day]. Can we look at it on [date]?"

### If he will only make introductions

Take the names before you leave. "Without a sponsor, the first money that can start is the July grant, and the August 2027 pilot moves to 2028. Say if that is the path."

### If he wants both

"You carry the winter. The grant is the science check, and only after counsel says the company can hold it."

### If he says raise it from investors now

"A seed fund will ask for campus revenue we do not have until 2028. The check that fits this winter is a sponsor or a grant. I will ask you for investor introductions after a campus has paid."

## Only after he reacts — one or two people, not a favor

Do not open with this. Wait until he has said something about the demo.

"The thing I cannot do from NC State is get a pharmacist to sign the rules. Who do you know who reviews medication guidance for a living?"

"The second person is a health-center leader, campus or FQHC, for 20 minutes. You are already in those rooms, through NACHC and the centers Sandai works with. I will write the two-paragraph note. What I give back is what they say they will actually pay for, and the pilot results if one starts."

If he wants the grant path: "Then the person is someone who has written a federal health grant. I will not guess the institute in this room."

If he brings up Datagen For Her: "Walaa would be the person I would ask how women actually talk about this. I will write that note too."

Do not ask for patient data or a record. Offer to send the blurb yourself.

## If he pushes

- "Is this a drug checker?" — "A checker asks if two drugs interact. We ask if her specific method still works. Rifampin matters for the pill. It does not get to call an IUD the same thing."
- "Is the market big enough?" — "Campus health centers are about $27 million a year. The wider category, if telehealth, pharmacies, insurers, and later modules all paid, is an estimate of $180 to $250 million a year. That is the size of the market. Our 2030 sales, if this works, are about 40 campuses, two telehealth partners, one pharmacy contract, and one insurer: about $1.5 to $2 million a year."
- "You said you don’t sell data." — "We do not sell a student, a name, or a chart. The written plan still says no data sales. What I want to sell, later, is the de-identified totals, by private contract, small numbers removed, and only if she opted in."
- "What is the model?" — "Label text in. A birth-control sentence out, with the passage. It cannot write the advice, and it cannot beat a rule. If you want the threshold and the gold-set score, I will send them. They are not a campus result yet."
- "Can it personalize?" — "No. It does not diagnose, predict, or tune a result to her. The rules are the same for everyone on that method and that drug."
- "I need revenue now." — "The first customer dollar is August 2027, up to about $5,000, if they sign by June. Subscriptions are August 2028. A university will not buy this in the winter."

## Last two minutes

"So the path you want is [define the 80/20 / introductions / both], and the person is [name]. I will email the blurb tonight. What would you need to see in four weeks?"

Write his words down.

## Email that night

Three lines.

1. What he chose, including what he said the 80/20 covers.
2. The name he offered, and the two-paragraph note you will send that person.
3. The day you will sit down again.

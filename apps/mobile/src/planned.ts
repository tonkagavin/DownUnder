export type PlannedFeature = {
  id: string;
  horizon: 'Now' | 'Pilot' | 'Platform';
  title: string;
  who: string;
  finished: string[];
};

export const plannedFeatures: PlannedFeature[] = [
  {
    id: 'gold-set',
    horizon: 'Now',
    title: 'Pharmacist-labeled gold set',
    who: 'Clinical advisor and Gavin',
    finished: [
      'A table of 150 to 300 drug-and-method pairs, labeled by a pharmacist.',
      'Columns: expected outcome, dangerous miss, abstention.',
      'The gate to launch is zero dangerous misses. The demo today is 50 pairs.'
    ]
  },
  {
    id: 'advisor',
    horizon: 'Now',
    title: 'Advisor sign-off',
    who: 'Clinical advisor',
    finished: [
      'Each rules version shows who reviewed it and the date.',
      'A row cannot ship until the advisor marks it signed.',
      'The record is the answer when a campus asks who owns the tables.'
    ]
  },
  {
    id: 'passkey',
    horizon: 'Now',
    title: 'Passkey sign-in',
    who: 'Maya',
    finished: [
      'Sign in with a passkey on her phone. No password to remember.',
      'She can still check without an account.',
      'The campus role switcher in this demo is the stand-in for that login.'
    ]
  },
  {
    id: 'label-model',
    horizon: 'Now',
    title: 'Label sentence model',
    who: 'The check engine',
    finished: [
      'A model reads a public label and quotes one birth-control sentence.',
      'It can only add “possible interaction.” It cannot override a guideline.',
      'It never receives Maya’s chart. The admin screen can already run the cached rifampin label.'
    ]
  },
  {
    id: 'security',
    horizon: 'Now',
    title: 'Campus security review',
    who: 'Privacy office and IT',
    finished: [
      'A completed HECVAT questionnaire.',
      'Encryption in transit and at rest, and a retention setting the director controls.',
      'This is what has to pass before a pilot is allowed on the campus network.'
    ]
  },
  {
    id: 'pilot-measures',
    horizon: 'Pilot',
    title: 'Pilot measures',
    who: 'Student health director',
    finished: [
      'Pharmacist-confirmed flags this month: 11.',
      'Minutes a nurse practitioner saved per question: shown against her own baseline.',
      'Repeat checks within 90 days. These numbers are the write-up, not a sample dashboard.'
    ]
  },
  {
    id: 'needs-contraception',
    horizon: 'Pilot',
    title: 'Drugs that require birth control',
    who: 'Dr. Reyes and Maya',
    finished: [
      'Isotretinoin is on her list. The screen says a reliable method is required while she takes it.',
      'The source is the iPLEDGE program, cited.',
      'If she has no method, the chip is a known interaction, not a shrug.'
    ]
  },
  {
    id: 'missed-dose',
    horizon: 'Pilot',
    title: 'Missed-dose guidance',
    who: 'Maya',
    finished: [
      'She says she missed one combined pill yesterday.',
      'The screen follows US SPR: take it as soon as she remembers, no extra method for one missed pill.',
      'Two or more missed pills get a different sentence. Reminders are opt-in.'
    ]
  },
  {
    id: 'sso',
    horizon: 'Pilot',
    title: 'Campus sign-in and retention',
    who: 'Student health director',
    finished: [
      'Staff sign in with the campus account. The demo switcher goes away.',
      'She sets how long checks are kept.',
      'A roster lists who may open the worklist. Students are not on that roster.'
    ]
  },
  {
    id: 'ehr-note',
    horizon: 'Pilot',
    title: 'Note for the chart',
    who: 'Dr. Reyes',
    finished: [
      'After she marks Advised, she can copy a one-page note: drug, method, outcome, source, her line.',
      'She pastes it into the campus record. DownUnder does not write the chart itself.'
    ]
  },
  {
    id: 'pharmacist',
    horizon: 'Pilot',
    title: 'Pharmacist quick check',
    who: 'Campus or community pharmacist',
    finished: [
      'No student account. She enters method and one drug.',
      'She gets the same four outcomes and a hand-out she can print.',
      'This is the second buyer, after the health center.'
    ]
  },
  {
    id: 'spanish',
    horizon: 'Pilot',
    title: 'Spanish',
    who: 'Maya',
    finished: [
      'The buttons and the guidance switch to Spanish.',
      'The quoted FDA sentence stays in English, with a note that it is the label’s language.',
      'The outcome words stay the same four, translated, never “seguro.”'
    ]
  },
  {
    id: 'rules-log',
    horizon: 'Pilot',
    title: 'Rules change log',
    who: 'Clinical advisor',
    finished: [
      'Every result stores the rules version that produced it.',
      'A log shows what changed, who signed it, and the date.',
      'Old checks are not silently rewritten.'
    ]
  },
  {
    id: 'partner-api',
    horizon: 'Pilot',
    title: 'Telehealth API',
    who: 'A contraception telehealth company',
    finished: [
      'Their intake calls one check and gets the outcome, the sentence, and the source.',
      'They pay a platform fee plus a small amount per check.',
      'The student’s phone app is not required for that call.'
    ]
  },
  {
    id: 'fhir',
    horizon: 'Platform',
    title: 'Health-record connection',
    who: 'Campus EHR and telehealth',
    finished: [
      'A clinician opens DownUnder from the chart she already uses.',
      'Method and medicines can come from the record when the student agrees.',
      'The flag can be filed back as a note, not as an automatic order.'
    ]
  },
  {
    id: 'alumni',
    horizon: 'Platform',
    title: 'After graduation',
    who: 'Maya, later',
    finished: [
      'She keeps the same method and medicine list when she leaves campus.',
      'The app stays free.',
      'The health center no longer sees her. New checks are hers alone unless she shares them.'
    ]
  },
  {
    id: 'hormonal-conditions',
    horizon: 'Platform',
    title: 'Hormonal conditions',
    who: 'Maya',
    finished: [
      'She adds PCOS, endometriosis, or hormonal acne.',
      'A check asks whether the new medicine matters for that condition and for her method.',
      'Same engine. This is a second module, not a new app.'
    ]
  },
  {
    id: 'pregnancy',
    horizon: 'Platform',
    title: 'Pregnancy and breastfeeding',
    who: 'Maya',
    finished: [
      'She marks planning a pregnancy, or breastfeeding.',
      'The check reads LactMed and the label section for that situation.',
      'Birth control is still on the profile. The question widens. It does not become a diagnosis.'
    ]
  },
  {
    id: 'menopause',
    horizon: 'Platform',
    title: 'Menopause',
    who: 'The same person, later',
    finished: [
      'Hormone therapy is checked against her other medicines.',
      'The buyer can be an employer or a health plan, not only a campus.',
      'The record she started at 20 is the one still in use.'
    ]
  },
  {
    id: 'preventive',
    horizon: 'Platform',
    title: 'Screening reminders',
    who: 'Maya',
    finished: [
      'Opt-in reminders for cervical screening and HPV vaccination.',
      'The lock screen does not say the reason.',
      'No cycle tracking and no symptom checker.'
    ]
  },
  {
    id: 'cohort',
    horizon: 'Platform',
    title: 'Counts across campuses',
    who: 'A payer or a research group, by private contract',
    finished: [
      'Totals only: method, drug class, outcome, week.',
      'A student is included only if she opted in. Counts under 10 are dropped.',
      'No name, no medicine list, no sale to an advertiser, no public download.'
    ]
  }
];

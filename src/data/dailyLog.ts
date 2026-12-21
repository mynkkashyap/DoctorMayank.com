export interface McqQuestion {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface DailyLearningEntry {
  date: string; // YYYY-MM-DD (used as storage key)
  displayDate: string;
  rotation: string;
  title: string;
  summary: string;
  pearls: string[];
  tags: string[];
  mcqs: McqQuestion[];
}

export const DAILY_LOGS: DailyLearningEntry[] = [
  {
    date: '2026-12-21',
    displayDate: '21 Dec 2026',
    rotation: 'Internal Medicine',
    title: 'Bedside Fluid, Pneumonia & Calcium Checks',
    summary:
      'Quick ward takeaways from acute kidney injury workups, community-acquired pneumonia triage, and interpreting low serum calcium alongside albumin.',
    pearls: [
      'When a patient with oliguric AKI is on diuretics, FENa becomes unreliable—use FEUrea instead (<35% suggests prerenal, >50% suggests intrinsic renal injury).',
      'CURB-65 awards 1 point each for Confusion, Urea >7 mmol/L (BUN >19 mg/dL), RR ≥30/min, SBP <90 or DBP ≤60 mmHg, and Age ≥65.',
      'Hypoalbuminemia lowers total serum calcium; correct it with Ca + 0.8 × (4.0 − albumin in g/dL), or order ionized calcium when status is critical.',
    ],
    tags: ['AKI', 'CURB-65', 'Electrolytes', 'Ward Pearls'],
    mcqs: [
      {
        id: '2026-12-21-q1',
        topic: 'Nephrology · AKI',
        question:
          'A patient with oliguric acute kidney injury has been receiving loop diuretics. Which urinary index and cutoff best supports a prerenal etiology?',
        options: [
          'FENa > 3%',
          'FEUrea < 35%',
          'FEUrea > 50%',
          'Serum BUN alone without urine indices',
        ],
        correctIndex: 1,
        explanation:
          'Loop diuretics interfere with tubular sodium handling and can raise FENa above the classic <1% prerenal threshold. Urea reabsorption is less affected by diuretics, so FEUrea <35% points toward prerenal azotemia (while >50% suggests intrinsic injury).',
      },
      {
        id: '2026-12-21-q2',
        topic: 'Pulmonology · CAP',
        question:
          'A 68-year-old adult with community-acquired pneumonia has new confusion, RR 32/min, BP 112/74 mmHg, and BUN 22 mg/dL. What is the CURB-65 score?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation:
          'Confusion (+1), Urea/BUN >19 mg/dL (+1), RR ≥30/min (+1), BP 112/74 mmHg (0), and Age ≥65 (+1) give a total score of 4—high-risk CAP warranting inpatient care and close monitoring.',
      },
      {
        id: '2026-12-21-q3',
        topic: 'Electrolytes · Calcium',
        question:
          'A patient has a total serum calcium of 7.4 mg/dL and serum albumin of 2.5 g/dL (normal albumin = 4.0 g/dL). What is the albumin-corrected calcium?',
        options: ['7.9 mg/dL', '8.6 mg/dL', '9.0 mg/dL', '9.4 mg/dL'],
        correctIndex: 1,
        explanation:
          'Corrected Ca = 7.4 + 0.8 × (4.0 − 2.5) = 7.4 + 1.2 = 8.6 mg/dL, which sits inside the typical 8.5–10.5 mg/dL range. In critically ill patients, measure ionized calcium directly if exact status changes management.',
      },
    ],
  },
  {
    date: '2026-12-20',
    displayDate: '20 Dec 2026',
    rotation: 'Ward Review',
    title: 'Anion Gap & Hypoalbuminemia Traps',
    summary:
      'Why critically ill patients with low albumin can look like they have a normal anion gap even when an unmeasured-anion acidosis is present.',
    pearls: [
      'The serum anion gap reflects the difference between unmeasured anions and unmeasured cations (typically 4–12 mmol/L when potassium is included).',
      'Every 1 g/L drop in serum albumin lowers the calculated anion gap by roughly 0.25 mmol/L.',
      'Always evaluate albumin and bicarbonate together so a masked high-anion-gap metabolic acidosis is not missed.',
    ],
    tags: ['Acid-Base', 'Anion Gap', 'ICU Basics'],
    mcqs: [
      {
        id: '2026-12-20-q1',
        topic: 'Acid-Base · Anion Gap',
        question:
          'Which abnormality lowers the calculated serum anion gap and can mask a high-anion-gap metabolic acidosis in ICU patients?',
        options: [
          'Hypoalbuminemia',
          'Hypernatremia',
          'Severe hypokalemia',
          'Respiratory alkalosis',
        ],
        correctIndex: 0,
        explanation:
          'Albumin is the major unmeasured anion in plasma. Each 1 g/L decrease in albumin reduces the anion gap by about 0.25 mmol/L, making a high-anion-gap acidosis appear falsely normal.',
      },
    ],
  },
];

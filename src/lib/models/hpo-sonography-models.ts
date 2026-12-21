import { HpoTermDuplet, PolishedHpoAnnotation } from "./hpo-annotation-models";


export type SonographyState = 'na' | 'low' | 'normal' | 'high';

export type SonographyCutoffKind = 'percentile' | 'ratio';

/** One side of the normal range. */
export interface SonographyBound {
  /** The "Decreased/Short/…" or "Increased/Enlarged/…" term, observed when this side is chosen. */
  term: HpoTermDuplet;
  /** Cutoff as a percentile (0–100). Low: value below it. High: value above it. */
  cutoff: number;
  kind: SonographyCutoffKind;
  /** Optional longer explanation (source, definition). Not shown in the table; behind an info icon. */
  note?: string;
}

export interface SonographyEntity {
  /** Row label, e.g. "Fetal thoracic circumference". */
  entity: string;
  /** Short form shown next to the entity, e.g. "ThC" or "FL/AC". */
  abbreviation?: string;
  /** The parent ("Abnormal …") term. Linked from the row, and EXCLUDED when Normal is chosen. */
  anchor: HpoTermDuplet;
  low?: SonographyBound;
  high?: SonographyBound;
}

/**
 * One ultrasound examination: the findings chosen for it and the gestational age it was done at.
 * A curator usually enters one exam per gestational age.
 */
export interface SonographyExam {
  /** Gestational age such as "G18w1d". Undefined if it is not known (only allowed when not required). */
  gestationalAge?: string;
  /** The tile chosen for each entity, keyed by the anchor's HPO id. Missing means N/A. */
  states: Record<string, SonographyState>;
}

export interface SonographyDialogData {
  entities: SonographyEntity[];
  /** Gestational age filled in when the dialog opens, e.g. "G20w" (the last one used, say). */
  gestationalAge?: string;
  /**
   * If true (the default) an exam with findings cannot be added or applied without a gestational age.
   * Set it to false to allow annotations without onset.
   */
  requireGestationalAge?: boolean;
  /**
   * If true (the default) the exam's gestational age is also put on the excluded (Normal) findings,
   * which records WHEN the finding was found to be normal. Set it to false to leave excluded findings
   * without onset.
   */
  ageForExcluded?: boolean;
}

/** Pure mapping for one exam. N/A (the default) adds nothing. */
export function sonographyToAnnotations(
  entities: SonographyEntity[],
  states: Record<string, SonographyState>,
  gestationalAge?: string,
  ageForExcluded = true,
): PolishedHpoAnnotation[] {
  const out: PolishedHpoAnnotation[] = [];
  for (const e of entities) {
    let term: HpoTermDuplet | undefined;
    let excluded = false;
    switch (states[e.anchor.hpoId] ?? 'na') {
      case 'low':    term = e.low?.term;  break;
      case 'high':   term = e.high?.term; break;
      case 'normal': term = e.anchor; excluded = true; break;
    }
    if (!term) continue;
    const onsetString = excluded && !ageForExcluded ? undefined : gestationalAge;
    out.push({ termId: term.hpoId, label: term.hpoLabel, excluded, onsetString, modifiers: [] });
  }
  return out;
}

/** Annotations of several exams as one flat list, in the order the exams were added. */
export function examsToAnnotations(
  entities: SonographyEntity[],
  exams: SonographyExam[],
  ageForExcluded = true,
): PolishedHpoAnnotation[] {
  return exams.flatMap(x => sonographyToAnnotations(entities, x.states, x.gestationalAge, ageForExcluded));
}

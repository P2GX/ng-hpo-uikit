import { SonographyBound, SonographyCutoffKind, SonographyEntity } from '../models/hpo-sonography-models';

const PERCENTILE = /^P(\d+(?:\.\d+)?)$/i;

function parseCutoff(cell: string, where: string): { cutoff: number; kind: SonographyCutoffKind } {
  const m = PERCENTILE.exec(cell);
  if (m) {
    const p = Number(m[1]);
    if (!(p > 0 && p < 100)) throw new Error(`${where}: percentile must be between 0 and 100, got "${cell}"`);
    return { cutoff: p, kind: 'percentile' };
  }
  const v = Number(cell);
  if (!Number.isFinite(v) || v <= 0) {
    throw new Error(`${where}: cutoff must be "P<percentile>" or a positive ratio, got "${cell}"`);
  }
  return { cutoff: v, kind: 'ratio' };
}

function bound(id: string, label: string, cell: string, note: string, where: string): SonographyBound | undefined {
  if (!id) return undefined;
  if (!HPO_ID.test(id)) throw new Error(`${where}: bad HPO id "${id}"`);
  if (!label) throw new Error(`${where}: missing label for ${id}`);
  return { term: { hpoId: id, hpoLabel: label }, ...parseCutoff(cell, where), ...(note ? { note } : {}) };
}

/** One row per entity. Use "-" for an empty cell. The compiler enforces the column count. */
export type SonographyDefaultRow = readonly [
  entity: string,
  anchorLabel: string,
  anchorId: string, anchorLabel: string,
  lowId: string, lowLabel: string, lowPct: string, lowNote: string,
  highId: string, highLabel: string, highPct: string, highNote: string,
];



const HPO_ID = /^HP:\d{7}$/;



/** Builds and validates the entities. Throws with the row number and entity name on a bad row. */
export function buildSonographyEntities(rows: readonly SonographyDefaultRow[]): SonographyEntity[] {
  const out: SonographyEntity[] = [];
  const seenAnchors = new Set<string>();

  rows.forEach((row, i) => {
    const where = `Sonography row ${i + 1} (${row[0]})`;
    const [entity, aId, aLabel, lId, lLabel, lCutoff, lNote, hId, hLabel, hCutoff, hNote, abbr] =
      row.map(s => (s.trim() === '-' ? '' : s.trim()));

    if (!HPO_ID.test(aId) || !aLabel) throw new Error(`${where}: bad anchor`);
    if (seenAnchors.has(aId)) throw new Error(`${where}: duplicate anchor ${aId}`);
    seenAnchors.add(aId);

    const low = bound(lId, lLabel, lCutoff, lNote, where);
    const high = bound(hId, hLabel, hCutoff, hNote, where);
    if (!low && !high) throw new Error(`${where}: needs a low or a high term`);
    if (low && high && low.kind === high.kind && low.cutoff >= high.cutoff) {
        throw new Error(`${where}: low cutoff must be below high`);
    }
    if (low && high && low.term.hpoId === high.term.hpoId) throw new Error(`${where}: low and high term are identical`);

    out.push({
      entity,
      ...(abbr ? { abbreviation: abbr } : {}),
      anchor: { hpoId: aId, hpoLabel: aLabel },
      ...(low ? { low } : {}),
      ...(high ? { high } : {}),
    });
  });
  return out;
}

let cached: SonographyEntity[] | undefined;

/** HPO's recommended entities, built on first use so a typo can't break importing the library. */
export function sonographyDefaults(): SonographyEntity[] {
  return (cached ??= buildSonographyEntities(ROWS));
}


// BEGIN GENERATED ROWS (from tools/sonography/sonography-defaults.tsv; do not edit by hand, edit the TSV and regenerate)
// prettier-ignore
const ROWS: readonly SonographyDefaultRow[] = [
  ["Fetal growth restriction", "HP:0001511", "Fetal growth restriction", "HP:0001511", "Fetal growth restriction", "P10", "-", "-", "-", "-", "-", "IUGR"],
  ["Biparietal diameter", "HP:6001417", "Abnormal biparietal diameter", "HP:0020259", "Decreased biparietal diameter", "P3", "2 SD below mean or P3", "HP:0020260", "Increased biparietal diameter", "P97", "2 SD above mean or P97", "BPD"],
  ["Fetal head circumference", "HP:0020305", "Abnormal fetal head circumference", "HP:0020306", "Decreased fetal head circumference", "P3", "2 SD below the mean or 3P", "HP:0020307", "Increased fetal head circumference", "P97", "2 SD above mean or 97P", "HC"],
  ["Fetal occipitofrontal diameter", "HP:0020297", "Abnormal occipitofrontal diameter", "HP:0020298", "Decreased occipitofrontal diameter", "P5", "-", "HP:0020299", "Increased occipitofrontal diameter", "P95", "-", "OFD"],
  ["Fetal femur length", "HP:6001418", "Abnormal fetal femur length", "HP:0011428", "Short fetal femur length", "P2.5", "Or < 0.9 of the length predicted from the biparietal diameter.", "-", "-", "-", "-", "FL"],
  ["Fetal abdominal circumference", "HP:0020303", "Abnormal fetal abdominal circumference", "HP:6000339", "Decreased fetal abdominal circumference", "P5", "-", "HP:0020304", "Increased fetal abdominal circumference", "P95", "-", "AC"],
  ["Fetal scapula length", "HP:0020408", "Reduced fetal scapula length", "HP:0020408", "Reduced fetal scapula length", "P5", "-", "-", "-", "-", "-", "SL"],
  ["Fetal clavicle length", "HP:0020409", "Reduced fetal clavicle length", "HP:0020409", "Reduced fetal clavicle length", "P5", "-", "-", "-", "-", "-", "CL"],
  ["Fetal femur length:biparietal diameter ratio", "HP:0020413", "Decreased fetal femur length:biparietal diameter ratio", "HP:0020413", "Decreased fetal femur length:biparietal diameter ratio", "0.376", "-", "-", "-", "-", "-", "FL:BDP"],
  ["Fetal rib length", "HP:0020423", "Decreased fetal rib length", "HP:0020423", "Decreased fetal rib length", "P5", "-", "-", "-", "-", "-", "RL"],
  ["Fetal humerus length", "HP:0011429", "Short fetal humerus length", "HP:0011429", "Short fetal humerus length", "P5", "A short humerus length is defined as a fetal humerus length below the 5th percentile for gestational age, or a ratio of observed-to-expected humeral length (based on biparietal diameter) of <0.90.", "-", "-", "-", "-", "HL"],
  ["Fetal femur/foot length ratio", "HP:0025663", "Reduced fetal femur/foot length ratio", "HP:0025663", "Reduced fetal femur/foot length ratio", "0.89", "-", "-", "-", "-", "-", "FL:foot ratio"],
  ["Fetal femur length:abdominal circumference ratio", "HP:0020412", "Decreased fetal femur length:abdominal circumference ratio", "HP:0020412", "Decreased fetal femur length:abdominal circumference ratio", "0.16", "-", "-", "-", "-", "-", "FL:AC ratio"],
  ["Fetal TC:AC ratio", "HP:0034226", "Decreased fetal thoracic circumference:abdominal circumference ratio", "HP:0034226", "Decreased fetal thoracic circumference:abdominal circumference ratio", "0.6", "-", "-", "-", "-", "-", "TC:AC ratio"],
  ["Fetal thoracic circumference", "HP:0020407", "Reduced fetal thoracic circumference", "HP:0020407", "Reduced fetal thoracic circumference", "P5", "-", "-", "-", "-", "-", "ThC"],
];
// END GENERATED ROWS


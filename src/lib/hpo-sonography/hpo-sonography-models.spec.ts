import {
  SonographyEntity,
  SonographyExam,
  examsToAnnotations,
  sonographyToAnnotations,
} from '../models/hpo-sonography-models';

const lung: SonographyEntity = {
  entity: 'Fetal lung volume',
  anchor: { hpoId: 'HP:0020410', hpoLabel: 'Abnormal fetal lung volume' },
  low: { term: { hpoId: 'HP:0020411', hpoLabel: 'Decreased fetal lung volume' }, cutoff: 5, kind: 'percentile' },
  high: { term: { hpoId: 'HP:6000613', hpoLabel: 'Enlarged fetal lungs' }, cutoff: 95, kind: 'percentile' },
};
// one-sided: the anchor is the low term, there is no high term
const thorax: SonographyEntity = {
  entity: 'Fetal thoracic circumference',
  anchor: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' },
  low: { term: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' }, cutoff: 5, kind: 'percentile' },
};
const entities = [lung, thorax];

describe('sonographyToAnnotations', () => {
  it('adds nothing for N/A or for entities without a choice', () => {
    expect(sonographyToAnnotations(entities, {}, 'G18w1d')).toEqual([]);
    expect(sonographyToAnnotations(entities, { 'HP:0020410': 'na' }, 'G18w1d')).toEqual([]);
  });

  it('Low is the observed low term, High the observed high term', () => {
    const out = sonographyToAnnotations(entities, { 'HP:0020410': 'low' }, 'G18w1d');
    expect(out).toEqual([
      { termId: 'HP:0020411', label: 'Decreased fetal lung volume', excluded: false, onsetString: 'G18w1d', modifiers: [] },
    ]);
    const high = sonographyToAnnotations(entities, { 'HP:0020410': 'high' }, 'G18w1d');
    expect(high[0]).toMatchObject({ termId: 'HP:6000613', excluded: false });
  });

  it('Normal excludes the anchor term', () => {
    const out = sonographyToAnnotations(entities, { 'HP:0020410': 'normal' }, 'G18w1d');
    expect(out).toEqual([
      { termId: 'HP:0020410', label: 'Abnormal fetal lung volume', excluded: true, onsetString: 'G18w1d', modifiers: [] },
    ]);
  });

  it('a one-sided entity gives the same term observed (Low) or excluded (Normal)', () => {
    const low = sonographyToAnnotations(entities, { 'HP:0020407': 'low' });
    const normal = sonographyToAnnotations(entities, { 'HP:0020407': 'normal' });
    expect(low[0]).toMatchObject({ termId: 'HP:0020407', excluded: false });
    expect(normal[0]).toMatchObject({ termId: 'HP:0020407', excluded: true });
  });

  it('High on an entity without a high term adds nothing', () => {
    expect(sonographyToAnnotations(entities, { 'HP:0020407': 'high' }, 'G18w1d')).toEqual([]);
  });

  it('leaves out the age of excluded findings when asked to', () => {
    const states = { 'HP:0020410': 'low', 'HP:0020407': 'normal' } as const;
    const out = sonographyToAnnotations(entities, states, 'G18w1d', false);
    expect(out.find(a => !a.excluded)?.onsetString).toBe('G18w1d');
    expect(out.find(a => a.excluded)?.onsetString).toBeUndefined();
  });

  it('has no onset when there is no age', () => {
    const out = sonographyToAnnotations(entities, { 'HP:0020410': 'low' });
    expect(out[0].onsetString).toBeUndefined();
  });
});

describe('examsToAnnotations', () => {
  it('flattens the exams in order, each with its own age', () => {
    const exams: SonographyExam[] = [
      { gestationalAge: 'G18w1d', states: { 'HP:0020410': 'low' } },
      { gestationalAge: 'G19w4d', states: { 'HP:0020407': 'normal' } },
    ];
    const out = examsToAnnotations(entities, exams);
    expect(out.map(a => [a.termId, a.excluded, a.onsetString])).toEqual([
      ['HP:0020411', false, 'G18w1d'],
      ['HP:0020407', true, 'G19w4d'],
    ]);
  });

  it('the same entity can be normal in one exam and abnormal in a later one', () => {
    const exams: SonographyExam[] = [
      { gestationalAge: 'G18w', states: { 'HP:0020407': 'normal' } },
      { gestationalAge: 'G28w', states: { 'HP:0020407': 'low' } },
    ];
    const out = examsToAnnotations(entities, exams);
    expect(out.map(a => [a.excluded, a.onsetString])).toEqual([[true, 'G18w'], [false, 'G28w']]);
  });

  it('is empty for no exams', () => {
    expect(examsToAnnotations(entities, [])).toEqual([]);
  });
});

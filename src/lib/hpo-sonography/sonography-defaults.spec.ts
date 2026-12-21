import { sonographyDefaults } from './sonography-defaults';

describe('sonographyDefaults', () => {
  it('parses and validates every row', () => {
    expect(() => sonographyDefaults()).not.toThrow();
    expect(sonographyDefaults().length).toBeGreaterThan(0);
  });

  it('has unique anchors and unique abbreviations', () => {
    const rows = sonographyDefaults();
    const anchors = rows.map(r => r.anchor.hpoId);
    expect(new Set(anchors).size).toBe(anchors.length);
    const abbreviations = rows.map(r => r.abbreviation).filter((a): a is string => !!a);
    expect(new Set(abbreviations).size).toBe(abbreviations.length);
  });
});

import { AgeService } from './age_service';

describe('AgeService.validateAgeInput', () => {
  let service: AgeService;

  beforeEach(() => {
    service = new AgeService(); // a fresh service for every test
  });

  it('accepts an HPO onset label', () => {
    expect(service.validateAgeInput('Infantile onset')).toBe(true);
  });

  // A table of cases: one test per row, named after the input.
  it.each(['P1Y', 'P1Y6M', 'P10D', 'P0D', 'G20w', 'G20w3d', 'na'])('accepts %s', input => {
    expect(service.validateAgeInput(input)).toBe(true);
  });

  // malformed age strings
  it.each(['P', 'xyz', '', 'G20w7d'])('rejects "%s"', input => {
    expect(service.validateAgeInput(input)).toBe(false);
  });

  it('normalises lower-case ISO strings to upper case', () => {
    const mapped = service.mapEtlAgeString('p31y4m1d');
    expect(mapped).toBe('P31Y4M1D');
    expect(service.validateAgeInput(mapped!)).toBe(true);
  });

  it('normalizes mis-capitalized gestational age string', () => {
    const mapped = service.mapEtlAgeString("g30W1D");
    expect(mapped).toBe('G30w1d');
    expect(service.validateAgeInput(mapped!)).toBe(true);
  });

});
describe('AgeService gestational age helpers', () => {
  let service: AgeService;

  beforeEach(() => {
    service = new AgeService();
  });

  it.each([
    [18, 1, 'G18w1d'],
    [18, 0, 'G18w'],
    [18, undefined, 'G18w'],
    [1, 6, 'G1w6d'],
    [42, 6, 'G42w6d'],
  ])('formats %s weeks %s days as %s', (weeks, days, expected) => {
    expect(service.formatGestationalAge(weeks, days)).toBe(expected);
    expect(service.validateAgeInput(expected)).toBe(true);
  });

  it.each([
    [0, 0], [43, 0], [18, 7], [18, -1], [18.5, 0], [18, 1.5], [Number.NaN, 0],
  ])('refuses %s weeks %s days', (weeks, days) => {
    expect(service.formatGestationalAge(weeks, days)).toBeNull();
  });

  it('parses a gestational age back into weeks and days', () => {
    expect(service.parseGestationalAge('G18w1d')).toEqual({ weeks: 18, days: 1 });
    expect(service.parseGestationalAge('G20w')).toEqual({ weeks: 20, days: 0 });
    expect(service.parseGestationalAge('g20W3D')).toEqual({ weeks: 20, days: 3 });
  });

  it.each(['P1Y', 'Infantile onset', 'G20w7d', '', 'G'])('does not parse "%s"', input => {
    expect(service.parseGestationalAge(input)).toBeNull();
    expect(service.isGestationalAge(input)).toBe(false);
  });

  it('lists the remembered gestational ages, shortest first, and nothing else', () => {
    service.addSelectedTerms(['G19w4d', 'P1Y', 'G18w1d', 'Infantile onset', 'G18w']);
    expect(service.gestationalTerms()).toEqual(['G18w', 'G18w1d', 'G19w4d']);
  });
});

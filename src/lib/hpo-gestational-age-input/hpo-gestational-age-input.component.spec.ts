import { TestBed } from '@angular/core/testing';
import { HpoGestationalAgeInputComponent } from './hpo-gestational-age-input.component';
import { AgeService } from '../services/age_service';

function setup(rememberedAges: string[] = []) {
  TestBed.configureTestingModule({ imports: [HpoGestationalAgeInputComponent] });
  TestBed.inject(AgeService).addSelectedTerms(rememberedAges);
  const fixture = TestBed.createComponent(HpoGestationalAgeInputComponent);
  fixture.detectChanges();
  const root = fixture.nativeElement as HTMLElement;
  const [weeks, days] = Array.from(root.querySelectorAll<HTMLInputElement>('.gai-num'));
  const type = (el: HTMLInputElement, value: string) => {
    el.value = value;
    el.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  return { fixture, root, weeks, days, type, comp: fixture.componentInstance };
}

describe('HpoGestationalAgeInputComponent', () => {
  it('builds the value from weeks and days', () => {
    const { weeks, days, type, comp, root } = setup();
    type(weeks, '18');
    expect(comp.value()).toBe('G18w');
    type(days, '1');
    expect(comp.value()).toBe('G18w1d');
    expect(root.querySelector('.gai-canonical')?.textContent).toContain('G18w1d');
  });

  it('is null and shows an error for impossible values', () => {
    const { weeks, days, type, comp, root } = setup();
    type(weeks, '18');
    type(days, '7');
    expect(comp.value()).toBeNull();
    expect(root.querySelector('.gai-error')?.textContent).toContain('days from 0 to 6');
    type(days, '');
    type(weeks, '50');
    expect(comp.value()).toBeNull();
    expect(root.querySelector('.gai-error')).not.toBeNull();
  });

  it('asks for the weeks when only days are typed', () => {
    const { days, type, comp, root } = setup();
    type(days, '3');
    expect(comp.value()).toBeNull();
    expect(root.querySelector('.gai-error')?.textContent).toContain('weeks');
  });

  it('warns, but still accepts, an unusually early age', () => {
    const { weeks, type, comp, root } = setup();
    type(weeks, '8');
    expect(comp.value()).toBe('G8w');
    expect(root.querySelector('.gai-warning')).not.toBeNull();
  });

  it('shows a value set from outside in the two fields, and clears them again', () => {
    const { fixture, weeks, days } = setup();
    fixture.componentRef.setInput('value', 'G19w4d');
    fixture.detectChanges();
    expect(weeks.value).toBe('19');
    expect(days.value).toBe('4');
    fixture.componentRef.setInput('value', null);
    fixture.detectChanges();
    expect(weeks.value).toBe('');
    expect(days.value).toBe('');
  });

  it('does not wipe what is being typed while the value is still invalid', () => {
    const { weeks, type, comp } = setup();
    type(weeks, '50');
    expect(comp.value()).toBeNull();
    expect(weeks.value).toBe('50');
  });

  it('offers the gestational ages used before as chips and fills the fields from one', () => {
    const { fixture, root, weeks, days, comp } = setup(['G19w4d', 'P1Y', 'G18w1d']);
    const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('.gai-chip'));
    expect(chips.map(c => c.textContent?.trim())).toEqual(['G18w1d', 'G19w4d']);
    chips[1].click();
    fixture.detectChanges();
    expect(comp.value()).toBe('G19w4d');
    expect(weeks.value).toBe('19');
    expect(days.value).toBe('4');
  });

  it('emits "entered" on Enter', () => {
    const { weeks, comp } = setup();
    const spy = vi.fn();
    comp.entered.subscribe(spy);
    weeks.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

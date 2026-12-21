import { TestBed } from '@angular/core/testing';
import { HpoSonographyDialogComponent } from './hpo-sonography-dialog.component';
import { SonographyDialogData } from '../models/hpo-sonography-models';
import { AgeService } from '../services/age_service';

// jsdom does not implement the <dialog> methods, so give it minimal ones.
beforeAll(() => {
  const proto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
  proto['showModal'] = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
  proto['close'] = function (this: HTMLDialogElement) {
    if (this.hasAttribute('open')) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    }
  };
});

const data: SonographyDialogData = {
  entities: [
    {
      entity: 'Fetal lung volume',
      anchor: { hpoId: 'HP:0020410', hpoLabel: 'Abnormal fetal lung volume' },
      low: { term: { hpoId: 'HP:0020411', hpoLabel: 'Decreased fetal lung volume' }, cutoff: 5, kind: 'percentile' },
      high: { term: { hpoId: 'HP:6000613', hpoLabel: 'Enlarged fetal lungs' }, cutoff: 95, kind: 'percentile' },
    },
    {
      entity: 'Fetal thoracic circumference',
      anchor: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' },
      low: { term: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' }, cutoff: 5, kind: 'percentile' },
    },
  ],
};

async function setup(dialogData: SonographyDialogData = data) {
  TestBed.configureTestingModule({ imports: [HpoSonographyDialogComponent] });
  const fixture = TestBed.createComponent(HpoSonographyDialogComponent);
  fixture.componentRef.setInput('data', dialogData);
  const done = vi.fn();
  fixture.componentInstance.done.subscribe(done);
  fixture.detectChanges();
  await fixture.whenStable();
  const root = fixture.nativeElement as HTMLElement;

  const ageFields = () => {
    const [weeks, days] = Array.from(root.querySelectorAll<HTMLInputElement>('.gai-num'));
    return { weeks, days };
  };
  const type = (el: HTMLInputElement, value: string) => {
    el.value = value;
    el.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const setAge = (weeks: string, days = '') => {
    type(ageFields().weeks, weeks);
    type(ageFields().days, days);
  };
  const choose = (entity: string, value: string) => {
    const group = root.querySelector(`[role="radiogroup"][aria-label="${entity}"]`)!;
    (group.querySelector(`input[value="${value}"]`) as HTMLInputElement).click();
    fixture.detectChanges();
  };
  const checked = (entity: string) =>
    (root.querySelector(`[role="radiogroup"][aria-label="${entity}"] input:checked`) as HTMLInputElement).value;
  const button = (text: string) =>
    Array.from(root.querySelectorAll<HTMLButtonElement>('.sono-footer button')).find(b => b.textContent?.trim() === text)!;
  const click = (text: string) => { button(text).click(); fixture.detectChanges(); };

  return { fixture, root, done, ageFields, setAge, choose, checked, button, click };
}

describe('HpoSonographyDialogComponent', () => {
  it('opens the dialog', async () => {
    const { root } = await setup();
    expect(root.querySelector('dialog')?.hasAttribute('open')).toBe(true);
  });

  it('starts from the age in the data', async () => {
    const { root, ageFields } = await setup({ ...data, gestationalAge: 'G20w' });
    expect(ageFields().weeks.value).toBe('20');
    expect(root.querySelector('.gai-canonical')?.textContent).toContain('G20w');
  });

  it('blocks Add exam and Apply until findings have a gestational age', async () => {
    const { choose, button, setAge, root } = await setup();
    expect(button('Add exam').disabled).toBe(true);        // nothing chosen yet
    expect(button('Apply').disabled).toBe(false);          // nothing chosen, nothing missing
    choose('Fetal lung volume', 'low');
    expect(button('Add exam').disabled).toBe(true);
    expect(button('Apply').disabled).toBe(true);
    expect(root.querySelector('.sono-hint')?.textContent).toContain('gestational age');
    setAge('18', '1');
    expect(button('Add exam').disabled).toBe(false);
    expect(button('Apply').disabled).toBe(false);
    expect(root.querySelector('.sono-hint')).toBeNull();
  });

  it('Apply gives the annotations with the age as onset, and remembers the age', async () => {
    const { choose, setAge, click, done } = await setup();
    setAge('18', '1');
    choose('Fetal lung volume', 'low');
    choose('Fetal thoracic circumference', 'normal');
    click('Apply');
    expect(done).toHaveBeenCalledTimes(1);
    expect(done).toHaveBeenCalledWith([
      { termId: 'HP:0020411', label: 'Decreased fetal lung volume', excluded: false, onsetString: 'G18w1d', modifiers: [] },
      { termId: 'HP:0020407', label: 'Reduced fetal thoracic circumference', excluded: true, onsetString: 'G18w1d', modifiers: [] },
    ]);
    expect(TestBed.inject(AgeService).gestationalTerms()).toContain('G18w1d');
    expect(TestBed.inject(AgeService).lastApplied()).toBe('G18w1d');
  });

  it('Add exam keeps the findings, clears the tiles and the age, and a second exam adds to them', async () => {
    const { choose, checked, setAge, click, done, ageFields, root } = await setup();
    setAge('18', '1');
    choose('Fetal lung volume', 'low');
    click('Add exam');

    // the first exam is listed, the form is ready for the next one
    expect(root.querySelector('.exam-chip')?.textContent).toContain('G18w1d (1 finding)');
    expect(checked('Fetal lung volume')).toBe('na');
    expect(ageFields().weeks.value).toBe('');

    setAge('19', '4');
    choose('Fetal thoracic circumference', 'normal');
    click('Apply');
    expect(done).toHaveBeenCalledWith([
      expect.objectContaining({ termId: 'HP:0020411', excluded: false, onsetString: 'G18w1d' }),
      expect.objectContaining({ termId: 'HP:0020407', excluded: true, onsetString: 'G19w4d' }),
    ]);
  });

  it('can remove an added exam', async () => {
    const { choose, setAge, click, done, root, fixture } = await setup();
    setAge('18', '1');
    choose('Fetal lung volume', 'low');
    click('Add exam');
    (root.querySelector('.exam-remove') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(root.querySelector('.exam-chip')).toBeNull();
    click('Apply');
    expect(done).toHaveBeenCalledWith([]);
  });

  it('can leave out the age when it is not required', async () => {
    const { choose, button, click, done } = await setup({ ...data, requireGestationalAge: false });
    choose('Fetal lung volume', 'low');
    expect(button('Apply').disabled).toBe(false);
    click('Apply');
    expect(done).toHaveBeenCalledWith([expect.objectContaining({ termId: 'HP:0020411', onsetString: undefined })]);
  });

  it('can leave the age off the excluded findings', async () => {
    const { choose, setAge, click, done } = await setup({ ...data, ageForExcluded: false });
    setAge('18');
    choose('Fetal lung volume', 'low');
    choose('Fetal thoracic circumference', 'normal');
    click('Apply');
    expect(done).toHaveBeenCalledWith([
      expect.objectContaining({ excluded: false, onsetString: 'G18w' }),
      expect.objectContaining({ excluded: true, onsetString: undefined }),
    ]);
  });

  it('Cancel gives undefined', async () => {
    const { choose, setAge, click, done } = await setup();
    setAge('18');
    choose('Fetal lung volume', 'low');
    click('Cancel');
    expect(done).toHaveBeenCalledWith(undefined);
  });

  it('disables High where there is no high term', async () => {
    const { root } = await setup();
    const high = root.querySelector('[role="radiogroup"][aria-label="Fetal thoracic circumference"] input[value="high"]') as HTMLInputElement;
    expect(high.disabled).toBe(true);
  });
});

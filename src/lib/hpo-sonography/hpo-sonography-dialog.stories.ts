import { Meta, StoryObj } from '@storybook/angular';
import { expect, fn } from 'storybook/test';
import { HpoSonographyDialogComponent } from './hpo-sonography-dialog.component';
import { SonographyDialogData } from '../models/hpo-sonography-models';
import { sonographyDefaults } from './sonography-defaults';


// Terms are real HPO IDs; percentiles are placeholders, not curated values.
const data: SonographyDialogData = {
  gestationalAge: 'G20w',
  entities: [
    {
      entity: 'Fetal lung volume',
      anchor: { hpoId: 'HP:0020410', hpoLabel: 'Abnormal fetal lung volume' },
      low:  { term: { hpoId: 'HP:0020411', hpoLabel: 'Decreased fetal lung volume' }, cutoff: 5, kind: 'percentile',
              note: 'Placeholder note: source and definition of the cutoff go here.' },
      high: { term: { hpoId: 'HP:6000613', hpoLabel: 'Enlarged fetal lungs' }, cutoff: 95, kind: 'percentile' },
    },
    {
      // One-sided entity: the anchor IS the low term.
      entity: 'Fetal thoracic circumference',
      anchor: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' },
      low:    { term: { hpoId: 'HP:0020407', hpoLabel: 'Reduced fetal thoracic circumference' }, cutoff: 5, kind: 'percentile' },
    },
    {
      entity: 'Fetal abdominal circumference',
      anchor: { hpoId: 'HP:0020303', hpoLabel: 'Abnormal fetal abdominal circumference' },
      low:  { term: { hpoId: 'HP:6000339', hpoLabel: 'Decreased fetal abdominal circumference' }, cutoff: 5, kind: 'percentile' },
      high: { term: { hpoId: 'HP:0020304', hpoLabel: 'Increased fetal abdominal circumference' }, cutoff: 95, kind: 'percentile' },
    },
  ],
};

const meta: Meta<HpoSonographyDialogComponent> = {
  title: 'Dialogs/Sonography Dialog',
  component: HpoSonographyDialogComponent,
  tags: ['autodocs'],
  args: { data, done: fn() },
};
export default meta;
type Story = StoryObj<HpoSonographyDialogComponent>;

export const Default: Story = {};


/** Everything in sonography-defaults.ts, so curation mistakes show up visually. */
export const AllDefaults: Story = {
  args: { data: { entities: sonographyDefaults(), gestationalAge: 'G20w' } },
  play: async ({ canvas }) => {
    for (const e of sonographyDefaults()) {
      await expect(canvas.getByRole('radiogroup', { name: e.entity })).toBeVisible();
    }
  },
};

/** Low on the first row, Normal on the second: one observed, one excluded. */
export const LowAndNormal: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const lung = canvas.getByRole('radiogroup', { name: 'Fetal lung volume' });
    const thorax = canvas.getByRole('radiogroup', { name: 'Fetal thoracic circumference' });
    await userEvent.click(lung.querySelector('input[value="low"]') as HTMLElement);
    await userEvent.click(thorax.querySelector('input[value="normal"]') as HTMLElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Apply' }));
    await expect(args.done).toHaveBeenCalledWith([
      expect.objectContaining({ termId: 'HP:0020411', excluded: false, onsetString: 'G20w' }),
      expect.objectContaining({ termId: 'HP:0020407', excluded: true }),
    ]);
  },
};

/** Cancel (or Esc / backdrop) emits undefined. */
export const Cancelled: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await expect(args.done).toHaveBeenCalledWith(undefined);
  },
};

/** No starting age: choosing a finding without an age blocks Add exam and Apply, with a hint. */
export const AgeRequired: Story = {
  args: { data: { entities: data.entities } },
  play: async ({ canvas, userEvent }) => {
    const lung = canvas.getByRole('radiogroup', { name: 'Fetal lung volume' });
    await userEvent.click(lung.querySelector('input[value="low"]') as HTMLElement);
    await expect(canvas.getByRole('button', { name: 'Apply' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Add exam' })).toBeDisabled();
    await expect(canvas.getByText('Enter a gestational age to add or apply.')).toBeVisible();
  },
};

/**
 * Two exams in one session, like the paper that reports 18 weeks 1 day and 19 weeks 4 days:
 * enter the age, choose the findings, "Add exam", then do the next exam and Apply.
 * The result is one flat list; every annotation carries the age of its exam.
 */
export const TwoExams: Story = {
  args: { data: { entities: data.entities } },
  play: async ({ canvas, userEvent, args }) => {
    const weeks = canvas.getByRole('spinbutton', { name: 'Weeks' });
    const days = canvas.getByRole('spinbutton', { name: 'Days' });
    const lung = canvas.getByRole('radiogroup', { name: 'Fetal lung volume' });
    const thorax = canvas.getByRole('radiogroup', { name: 'Fetal thoracic circumference' });

    await userEvent.type(weeks, '18');
    await userEvent.type(days, '1');
    await userEvent.click(lung.querySelector('input[value="low"]') as HTMLElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add exam' }));
    await expect(canvas.getByText(/G18w1d \(1 finding\)/)).toBeVisible();

    await userEvent.type(weeks, '19');
    await userEvent.type(days, '4');
    await userEvent.click(thorax.querySelector('input[value="normal"]') as HTMLElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Apply' }));

    await expect(args.done).toHaveBeenCalledWith([
      expect.objectContaining({ termId: 'HP:0020411', excluded: false, onsetString: 'G18w1d' }),
      expect.objectContaining({ termId: 'HP:0020407', excluded: true, onsetString: 'G19w4d' }),
    ]);
  },
};

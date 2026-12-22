import { Component, ElementRef, afterNextRender, computed, inject, input, linkedSignal, output, signal, viewChild } from '@angular/core';
import { PolishedHpoAnnotation } from '../models/hpo-annotation-models';
import {
  SonographyBound,
  SonographyDialogData,
  SonographyEntity,
  SonographyExam,
  SonographyState,
  examsToAnnotations,
  sonographyToAnnotations,
} from '../models/hpo-sonography-models';
import { HpoGestationalAgeInputComponent } from '../hpo-gestational-age-input/hpo-gestational-age-input.component';
import { IconComponent } from '../svg-icons/svg-icon.component';
import { openExternalUrl } from '../services/open-external-url';
import { AgeService } from '../services/age_service';

@Component({
  selector: 'hpo-sonography-dialog',
  standalone: true,
  imports: [IconComponent, HpoGestationalAgeInputComponent],
  templateUrl: './hpo-sonography-dialog.component.html',
  styleUrls: ['./hpo-sonography-dialog.component.scss'],
})
export class HpoSonographyDialogComponent {
  data = input.required<SonographyDialogData>();
  /**
   * All annotations from Apply (every exam added, plus the one being edited), each with the
   * gestational age of its exam as `onsetString`. Undefined on cancel / Esc / backdrop.
   */
  done = output<PolishedHpoAnnotation[] | undefined>();

  protected readonly options: { value: SonographyState; text: string }[] = [
    { value: 'low', text: 'Low' },
    { value: 'normal', text: 'Normal' },
    { value: 'high', text: 'High' },
    { value: 'na', text: 'N/A' },
  ];

  private ageService = inject(AgeService);

  /** The tiles chosen for the exam being edited. */
  protected states = signal<Record<string, SonographyState>>({});
  /** Key of the threshold note currently expanded, e.g. "HP:0020410:low". */
  protected openNote = signal<string | null>(null);
  /** Gestational age of the exam being edited. Starts from `data().gestationalAge`. */
  protected gestationalAge = linkedSignal<string | null>(() => this.data().gestationalAge ?? null);
  /** Exams already added with "Add exam". */
  protected committed = signal<SonographyExam[]>([]);

  private requireAge = computed(() => this.data().requireGestationalAge ?? true);
  private ageForExcluded = computed(() => this.data().ageForExcluded ?? true);

  private currentAnnotations = computed(() =>
    sonographyToAnnotations(this.data().entities, this.states(), this.gestationalAge() ?? undefined, this.ageForExcluded()));
  private committedAnnotations = computed(() =>
    examsToAnnotations(this.data().entities, this.committed(), this.ageForExcluded()));
  private allAnnotations = computed(() => [...this.committedAnnotations(), ...this.currentAnnotations()]);

  protected nObserved = computed(() => this.allAnnotations().filter(a => !a.excluded).length);
  protected nExcluded = computed(() => this.allAnnotations().filter(a => a.excluded).length);

  /** One line per added exam, for the "Exams added" strip. */
  protected committedView = computed(() =>
    this.committed().map(x => ({
      age: x.gestationalAge ?? 'no age',
      count: sonographyToAnnotations(this.data().entities, x.states, x.gestationalAge, this.ageForExcluded()).length,
    })));

  protected hasSelection = computed(() => this.currentAnnotations().length > 0);
  /** The exam being edited has findings but no gestational age, and one is required. */
  protected missingAge = computed(() => this.hasSelection() && this.requireAge() && !this.gestationalAge());

  private dialogEl = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private ageInput = viewChild.required(HpoGestationalAgeInputComponent);
  private pending?: PolishedHpoAnnotation[];
  private emitted = false;

  /** Text typed in the search box. */
  protected query = signal('');

  constructor() {
    afterNextRender(() => this.dialogEl().nativeElement.showModal());
  }

  protected stateOf(e: SonographyEntity): SonographyState {
    return this.states()[e.anchor.hpoId] ?? 'na';
  }
  protected set(e: SonographyEntity, s: SonographyState): void {
    this.states.update(m => ({ ...m, [e.anchor.hpoId]: s }));
  }
  protected isDisabled(e: SonographyEntity, s: SonographyState): boolean {
    return (s === 'low' && !e.low) || (s === 'high' && !e.high);
  }
  protected titleFor(e: SonographyEntity, s: SonographyState): string {
    if (s === 'na') return 'No annotation will be added';
    const t = s === 'low' ? e.low?.term : s === 'high' ? e.high?.term : e.anchor;
    if (!t) return 'No such HPO term';
    return `${s === 'normal' ? 'Excluded' : 'Observed'}: ${t.hpoLabel} (${t.hpoId})`;
  }

  protected thresholdText(b: SonographyBound, side: 'low' | 'high'): string {
    const op = side === 'low' ? '<' : '>';
    return b.kind === 'percentile' ? `${op} ${ordinal(b.cutoff)}` : `${op} ${b.cutoff}`;
  }
  protected toggleNote(key: string): void {
    this.openNote.update(k => (k === key ? null : key));
  }
  protected openAnchor(ev: Event, e: SonographyEntity): void {
    ev.preventDefault();
    void openExternalUrl(`https://hpo.jax.org/browse/term/${e.anchor.hpoId}`);
  }

  /** Enter in the age fields: move on to the first finding row. */
  protected focusFirstRow(): void {
    this.dialogEl().nativeElement
      .querySelector<HTMLInputElement>('.sono-table input[type="radio"]:not(:disabled)')?.focus();
  }

  /** Stores the exam being edited and clears the tiles for the next one. */
  private commitCurrent(): void {
    this.committed.update(list => [...list, { gestationalAge: this.gestationalAge() ?? undefined, states: this.states() }]);
    this.states.set({});
  }

  /** Adds the current exam to the list and gets ready for the next one: tiles and age are cleared. */
  protected onAddExam(): void {
    if (!this.hasSelection() || this.missingAge()) return;
    this.commitCurrent();
    this.gestationalAge.set(null);
    this.ageInput().focus();
  }

  protected onRemoveExam(index: number): void {
    this.committed.update(list => list.filter((_, i) => i !== index));
  }

  protected onApply(): void {
    if (this.missingAge()) return;
    if (this.hasSelection()) this.commitCurrent();
    this.pending = examsToAnnotations(this.data().entities, this.committed(), this.ageForExcluded());
    // remember the ages so the app's other age pickers offer them too
    for (const x of this.committed()) {
      if (x.gestationalAge) {
        this.ageService.addSelectedTerm(x.gestationalAge);
        this.ageService.setLastApplied(x.gestationalAge);
      }
    }
    this.close();
  }

  close(): void { const d = this.dialogEl().nativeElement; if (d.open) d.close(); }
  protected onBackdropClick(ev: MouseEvent): void { if (ev.target === ev.currentTarget) this.close(); }

  /** Single emission point: Apply, Cancel, Esc and backdrop all land here. */
  protected onNativeClose(): void {
    if (this.emitted) return;
    this.emitted = true;
    this.done.emit(this.pending);
  }

    /** Entities matching the query in the entity name, abbreviation, or any of its HPO labels. */
  protected visibleEntities = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.data().entities;
    if (!q) return all;
    return all.filter(e =>
      [e.entity, e.abbreviation, e.anchor.hpoLabel, e.low?.term.hpoLabel, e.high?.term.hpoLabel]
        .some(s => s?.toLowerCase().includes(q)));
  });

  protected onQuery(ev: Event): void {
    this.query.set((ev.target as HTMLInputElement).value);
    this.openNote.set(null);   // a note row for a hidden entity would look orphaned
  }
  protected clearQuery(): void { this.query.set(''); }
}

function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export { SonographyDialogData };

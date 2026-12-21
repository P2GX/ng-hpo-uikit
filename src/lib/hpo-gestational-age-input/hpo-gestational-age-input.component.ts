import { Component, ElementRef, computed, effect, inject, input, model, output, signal, untracked, viewChild } from '@angular/core';
import { AgeService } from '../services/age_service';

/**
 * Enters a gestational age as weeks and days and turns it into the canonical string used by the
 * library, for example "G18w1d" (or "G18w" when days is 0).
 *
 * The bound value is null while the fields are empty or invalid. Gestational ages used before are
 * offered as one-click chips (they come from the shared AgeService).
 */
@Component({
  selector: 'hpo-gestational-age-input',
  standalone: true,
  templateUrl: './hpo-gestational-age-input.component.html',
  styleUrls: ['./hpo-gestational-age-input.component.scss'],
})
export class HpoGestationalAgeInputComponent {
  /** The gestational age, e.g. "G18w1d". Null while the fields are empty or invalid. */
  value = model<string | null>(null);
  label = input('Gestational age');
  /** Offer the gestational ages used before as quick-pick chips. */
  showRecent = input(true);
  /** Emitted when the user presses Enter in the weeks or days field. */
  entered = output<void>();

  private ageService = inject(AgeService);
  private weeksEl = viewChild.required<ElementRef<HTMLInputElement>>('weeksEl');

  protected readonly maxWeeks = this.ageService.maxGestationalWeeks;
  protected weeks = signal('');
  protected days = signal('');

  protected recent = computed(() => (this.showRecent() ? this.ageService.gestationalTerms().slice(0, 8) : []));

  protected result = computed<{ value: string | null; error: string | null; warning: string | null }>(() => {
    const w = this.weeks().trim();
    const d = this.days().trim();
    if (!w && !d) return { value: null, error: null, warning: null };
    if (!w) return { value: null, error: 'Enter the weeks.', warning: null };
    const weeks = Number(w);
    const value = this.ageService.formatGestationalAge(weeks, d ? Number(d) : 0);
    if (value === null) {
      return {
        value: null,
        error: `Weeks must be a whole number from 1 to ${this.maxWeeks}, days from 0 to 6.`,
        warning: null,
      };
    }
    return { value, error: null, warning: weeks < 10 ? 'Unusually early for a sonographic measurement: please check.' : null };
  });

  constructor() {
    // The parent can change the value (for example clear it). Mirror that into the two fields,
    // but not when the change came from the fields themselves.
    effect(() => {
      const v = this.value();
      if (v === untracked(() => this.result().value)) return;
      const parts = v ? this.ageService.parseGestationalAge(v) : null;
      untracked(() => {
        this.weeks.set(parts ? String(parts.weeks) : '');
        this.days.set(parts && parts.days ? String(parts.days) : '');
      });
    });
  }

  protected onWeeks(ev: Event): void {
    this.weeks.set((ev.target as HTMLInputElement).value);
    this.value.set(this.result().value);
  }

  protected onDays(ev: Event): void {
    this.days.set((ev.target as HTMLInputElement).value);
    this.value.set(this.result().value);
  }

  protected pick(term: string): void {
    const parts = this.ageService.parseGestationalAge(term);
    if (!parts) return;
    this.weeks.set(String(parts.weeks));
    this.days.set(parts.days ? String(parts.days) : '');
    this.value.set(this.result().value);
  }

  /** Moves keyboard focus to the weeks field and selects its content. */
  focus(): void {
    const el = this.weeksEl().nativeElement;
    el.focus();
    el.select();
  }
}

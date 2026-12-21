import { computed, Injectable, signal } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// regexes for human strings such as 4y2m and 4yrs 2nth
const RE_YEAR = /(\d+(?:\.\d+)?)\s*y/i;
const RE_MONTH = /(\d+(?:\.\d+)?)\s*m/i;
const RE_WEEK = /(\d+(?:\.\d+)?)\s*w/i;
const RE_DAY = /(\d+)\s*d/i;
// Matches ISO8601 durations like "P1Y6M3D" or "P0D" (at least one of years, months, days)
const ISO8601_RE = /^P(?=\d)(?:\d+Y)?(?:\d+M)?(?:\d+D)?$/;
// Matches G35w1d etc.
const GESTATIONAL_AGE_RE = /^G\d{1,2}w(?:([0-6])d)?$/i;
// Same, but captures the weeks and the (optional) days
const GESTATIONAL_PARTS_RE = /^G(\d{1,2})w(?:([0-6])d)?$/i;
/** Longest pregnancy we accept when a gestational age is built from weeks and days (in weeks). */
const MAX_GESTATIONAL_WEEKS = 42;

/** Length of a gestational age in days, for sorting. Gestational ages are validated before they get here. */
function gestationalDays(term: string): number {
    const m = GESTATIONAL_PARTS_RE.exec(term);
    return m ? Number(m[1]) * 7 + (m[2] ? Number(m[2]) : 0) : Number.POSITIVE_INFINITY;
}


@Injectable({
    providedIn: 'root'
})
export class AgeService {
    readonly ALLOWED_AGE_LABELS = new Set(['na', 'Antenatal onset',
        'Embryonal onset', 'Fetal onset',
        'Late first trimester onset' , 'Second trimester onset' ,'Third trimester onset', 
        'Congenital onset',
        'Pediatric onset',
        'Neonatal onset', 'Infantile onset',  'Childhood onset',  'Juvenile onset' ,
        'Adult onset','Young adult onset',  'Early young adult onset' , 'Intermediate young adult onset' , 'Late young adult onset',
        'Middle age onset', 'Late onset' ]);

    readonly AGE_TERM_MAP: Record<string, string> = {
        antenatal: "Antenatal onset",
        neonate: "Neonatal onset",
        neonatal: "Neonatal onset",
        birth: "Congenital onset",
        congenital: "Congenital onset",
        childhood: "Childhood onset",
        adult: "Adult onset",
        unk: "na",
        na: "na",
    };

    /** The source of truth for user-selected age strings.*/
    private _selectedTerms = signal<string[]>(["na"]);
    /** Expose the signal as read-only for components */
    readonly selectedTerms = this._selectedTerms.asReadonly();
    /** for autocomplete lists */
    readonly allAvailableTerms = computed(() => {
        return Array.from(new Set([...this.ALLOWED_AGE_LABELS, ...this._selectedTerms()]));
    });
    /** The remembered gestational ages (such as "G18w1d"), youngest first. For quick-pick lists. */
    readonly gestationalTerms = computed(() =>
        this._selectedTerms()
            .filter(t => GESTATIONAL_AGE_RE.test(t))
            .sort((a, b) => gestationalDays(a) - gestationalDays(b)));
    /** Upper limit, in weeks, that formatGestationalAge accepts. */
    readonly maxGestationalWeeks = MAX_GESTATIONAL_WEEKS;
    // keep track of last age applied by user, often we apply it to a series of HPO terms
    private _lastApplied = signal<string | undefined>(undefined);
    readonly lastApplied = this._lastApplied.asReadonly();

    /**
     * Returns true if the input is 
     * 1. A valid ISO8601 age string.
     * 2. A gestational age string.
     * 3. A known HPO onset term ("na" is also an allowed entry)
     */
    validateAgeInput(input: string): boolean {
        return input === "na" ||
        this.ALLOWED_AGE_LABELS.has(input) || 
        ISO8601_RE.test(input) || 
        GESTATIONAL_AGE_RE.test(input);
    }

    /** True for a gestational age string such as "G18w" or "G18w1d". */
    isGestationalAge(term: string): boolean {
        return GESTATIONAL_AGE_RE.test(term);
    }

    /**
     * Builds the canonical gestational age string: "G18w1d", or "G18w" when days is 0.
     * Returns null unless weeks is a whole number from 1 to 42 and days a whole number from 0 to 6.
     */
    formatGestationalAge(weeks: number, days = 0): string | null {
        if (!Number.isInteger(weeks) || !Number.isInteger(days)) return null;
        if (weeks < 1 || weeks > MAX_GESTATIONAL_WEEKS || days < 0 || days > 6) return null;
        return days === 0 ? `G${weeks}w` : `G${weeks}w${days}d`;
    }

    /** Inverse of formatGestationalAge: "G18w1d" gives { weeks: 18, days: 1 }. Null if it is not a gestational age. */
    parseGestationalAge(term: string): { weeks: number; days: number } | null {
        const m = GESTATIONAL_PARTS_RE.exec(term);
        return m ? { weeks: Number(m[1]), days: m[2] ? Number(m[2]) : 0 } : null;
    }

    /** Expose an Angular validator that uses the same logic */
    validator(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            const value = control.value;
            if (!value) return null; // don't mark empty as invalid, let required handle that
            return this.validateAgeInput(value) ? null : { invalid: true };
        };
    }

    /** always present "na" as the first value. These are the age terms that are selectable for the phenotypic features */
    addSelectedTerms(terms: string[]) {
        this._selectedTerms.update(current => Array.from(new Set([...current, ...terms])));
    }

    addSelectedTerm(term: string) {
        this._selectedTerms.update(current => Array.from(new Set([...current, term])));
    }

    removeSelectedTerm(term: string) {
        this._selectedTerms.update(current => current.filter(t => t !== term));
    }

    removeSelectedTerms(terms: string[]) {
        const removeSet = new Set(terms);
        this._selectedTerms.update(current => current.filter(t => !removeSet.has(t)));
    }

    clearSelectedTerms() {
        this._selectedTerms.set(["na"]);
    }

    mapAgeStringToSymbolic(input: string): string | null {
        const lower = input.toLowerCase();
        if (this.AGE_TERM_MAP[lower]) return this.AGE_TERM_MAP[lower];
        if (this.ALLOWED_AGE_LABELS.has(input)) return input;
        return null;
    }

    // transform strings like 11 and 11.2 (years) into ISO format
    numericYearToIso(input: string): string | undefined {
        const yVal = parseFloat(input) ?? 0;
        const years = Math.floor(yVal);
        const monthsFromY = Math.round((yVal - years) * 12);
        let res = "P";
        if (years > 0) res += `${years}Y`;
        if (monthsFromY > 0) res += `${monthsFromY}M`;
        return res === "P" ? undefined : res;
    }

    // Lenient parser: unanchored on purpose. It accepts any text with a number and a unit
    mapYmdToIso(input: string): string | undefined {
        const yMatch = RE_YEAR.exec(input);
        const mMatch = RE_MONTH.exec(input);
        const wMatch = RE_WEEK.exec(input);
        const dMatch = RE_DAY.exec(input);

        const yVal = yMatch ? parseFloat(yMatch[1]) : 0;
        const mVal = mMatch ? parseFloat(mMatch[1]) : 0;
        const wVal = wMatch ? parseFloat(wMatch[1]) : 0;
        const dVal = dMatch ? parseFloat(dMatch[1]) : 0;

        if (yVal === 0 && mVal === 0 && wVal === 0 && dVal === 0) return undefined;

        const years = Math.floor(yVal);
        const monthsFromY = Math.round((yVal - years) * 12);
        const totalMonths = Math.floor(mVal) + monthsFromY;

        const daysFromW = Math.round(wVal * 7);
        const totalDays = Math.floor(dVal) + daysFromW;

        let res = "P";
        if (years > 0) res += `${years}Y`;
        if (totalMonths > 0) res += `${totalMonths}M`;
        if (totalDays > 0) res += `${totalDays}D`;

        return res === "P" ? undefined : res;
    }

    /**
     * Normalize free-text age input (e.g. "childhood", "4y2m", "g35w1d") and validate it.
     * Returns the canonical string, or null if the input cannot be interpreted.
     */
    normalizeAgeInput(raw: string): string | null {
        const trimmed = raw.trim();
        if (!trimmed) return null;
        const normalized = this.mapEtlAgeString(trimmed);
        return normalized && this.validateAgeInput(normalized) ? normalized : null;
    }

    mapEtlAgeString(input: string | null | undefined): string | undefined {
        if (! input) return undefined;
        const symbolic = this.mapAgeStringToSymbolic(input);
        if (symbolic) return symbolic;
        const normalized = 'G' + input.slice(1).toLowerCase();
        if (GESTATIONAL_AGE_RE.test(normalized)) return normalized;
        const upper = input.toUpperCase();
        if (ISO8601_RE.test(upper)) return upper;
        return this.mapYmdToIso(input);
    }

    /** Called by the age dialog only (not on cohort load), so it means "last thing the curator chose". */
    setLastApplied(term: string) {
        if (term && term.trim().toLowerCase() !== 'na') {
            this._lastApplied.set(term);
        }
    }

}
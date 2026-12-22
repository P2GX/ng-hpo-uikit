import * as _angular_core from '@angular/core';
import { ElementRef, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import * as _angular_platform_browser from '@angular/platform-browser';
import { Observable } from 'rxjs';
import { FormControl, FormGroup, ValidatorFn } from '@angular/forms';

type ToastKind = 'error' | 'success' | 'warning';
interface Toast {
    id: number;
    message: string;
    kind: ToastKind;
    dismissLabel: string;
}
declare class NotificationService {
    private nextId;
    readonly toasts: _angular_core.WritableSignal<Toast[]>;
    showError(message: string, duration?: number): void;
    showSuccess(message: string, duration?: number): void;
    showWarning(message: string, duration?: number): void;
    dismiss(id: number): void;
    private push;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<NotificationService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<NotificationService>;
}

/**
 * Represents a standardized hit returned by an arbitrary ontology search provider.
 * * This model serves as the common data contract for generic autocomplete and UI lookup
 * elements within the component toolkit.
 * * @example
 * ```typescript
 * const hpoHit: OntologyMatch = {
 * id: 'HP:0001250',
 * label: 'Seizure',
 * matchedText: 'Epilepsy' // Matched on a synonym
 * };
 * ```
 */
interface OntologyMatch {
    /**
     * The unique alphanumeric identifier for the ontology term.
     * @example 'HP:0001250', 'GO:0008150'
     */
    id: string;
    /**
     * The canonical, primary clinical label designated to the term.
     */
    label: string;
    /**
     * The exact literal string matched during the query search execution.
     * This may differ from the primary `label` if the match occurred on an
     * alternative term synonym.
     */
    matchedText: string;
}

interface OntologyLoadEvent {
    status: 'loading' | 'success' | 'error' | 'cancel';
    payload?: {
        version?: string;
        termCount?: number;
        errorMessage?: string;
    };
}

declare class FooterComponent {
    private sanitizer;
    appName: _angular_core.InputSignal<string>;
    appVersion: _angular_core.InputSignal<string>;
    gitHubIssuesUrl: _angular_core.InputSignal<string>;
    currentYear: _angular_core.InputSignal<number>;
    helpRequested: _angular_core.OutputEmitterRef<void>;
    protected sanitizedIssuesUrl: _angular_core.Signal<_angular_platform_browser.SafeUrl>;
    onHelpClick(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<FooterComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<FooterComponent, "hpo-shared-footer", never, { "appName": { "alias": "appName"; "required": true; "isSignal": true; }; "appVersion": { "alias": "appVersion"; "required": true; "isSignal": true; }; "gitHubIssuesUrl": { "alias": "gitHubIssuesUrl"; "required": true; "isSignal": true; }; "currentYear": { "alias": "currentYear"; "required": false; "isSignal": true; }; }, { "helpRequested": "helpRequested"; }, never, never, true, never>;
}

declare class IconComponent {
    name: _angular_core.InputSignal<string>;
    size: _angular_core.InputSignal<number>;
    path: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IconComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IconComponent, "app-icon", never, { "name": { "alias": "name"; "required": true; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class HelpButtonComponent {
    title: _angular_core.InputSignal<string>;
    lines: _angular_core.InputSignal<string[]>;
    helpUrl: _angular_core.InputSignal<string>;
    private popoverEl;
    toggle(): void;
    openDocs(): Promise<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HelpButtonComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HelpButtonComponent, "hpo-help-button", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "lines": { "alias": "lines"; "required": true; "isSignal": true; }; "helpUrl": { "alias": "helpUrl"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/** Mirrors Rust's `std::ops::Range<usize>`, which serde serializes as `{ start, end }`. */
interface Span {
    start: number;
    end: number;
}
/** A named entity identified by text mining. */
interface FenominalHit {
    termId: string;
    label: string;
    span: Span;
    excluded: boolean;
}
/** A contiguous piece of a sentence: either a recognized entity or plain text. */
type FenominalSegment = {
    kind: 'hit';
    text: string;
    hit: FenominalHit;
} | {
    kind: 'text';
    text: string;
    span: Span;
};
/** A sentence of the original text. */
interface FenominalSentence {
    start: number;
    originalText: string;
    segments: FenominalSegment[];
}
interface UiFenominalHit {
    id: string;
    termId: string;
    label: string;
    span: Span;
    isDragging?: boolean;
    isSelected?: boolean;
    severity?: string;
    onset?: string;
    excluded: boolean;
    modifiers: HpoTermDuplet[];
}
declare function ui_from_fenominal(hit: FenominalHit, id: string): UiFenominalHit;
type UiFenominalSegment = {
    kind: 'text';
    text: string;
    span: {
        start: number;
        end: number;
    };
} | {
    kind: 'hit';
    text: string;
    hit: UiFenominalHit;
};
interface UiFenominalSentence {
    start: number;
    originalText: string;
    segments: UiFenominalSegment[];
}

/** An HPO term. Matches ga4ghphetools HpoTermDuplet (camelCase on the wire). */
interface HpoTermDuplet {
    hpoLabel: string;
    hpoId: string;
}
interface HierarchyMapItem {
    currentTermId: string;
    parents: HpoTermDuplet[];
    children: HpoTermDuplet[];
}
interface PolishedHpoAnnotation {
    termId: string;
    label: string;
    excluded: boolean;
    onsetString?: string;
    modifiers: HpoTermDuplet[];
}
interface HitSpanPatch {
    action: 'SPAN_BOUNDARIES_CHANGED' | 'SPAN_POSITION_SHIFTED';
    sentenceStart: number;
    segmentIndex: number;
    span: {
        start: number;
        end: number;
    };
}
type OntologyAutocompleteProvider = (query: string) => Observable<OntologyMatch[]>;
interface DeleteHitRequest {
    sentenceStart: number;
    hit: FenominalHit;
}

interface ModifierDialogResult {
    selectedModifiers: HpoTermDuplet[];
}

declare class HpoPolishRowComponent {
    readonly annotation: _angular_core.ModelSignal<PolishedHpoAnnotation>;
    readonly hierarchy: _angular_core.WritableSignal<HierarchyMapItem>;
    hierarchyProvider: _angular_core.InputSignal<(termId: string) => Promise<HierarchyMapItem>>;
    readonly availableModifiers: _angular_core.InputSignal<HpoTermDuplet[]>;
    readonly updated: _angular_core.OutputEmitterRef<PolishedHpoAnnotation>;
    readonly deleteRequested: _angular_core.OutputEmitterRef<void>;
    readonly termClick: _angular_core.OutputEmitterRef<string>;
    modifierSearchQuery: _angular_core.WritableSignal<string>;
    private triggerEl;
    menuPosition: _angular_core.WritableSignal<{
        top: number;
        left: number;
    }>;
    readonly showHierarchyMenu: _angular_core.WritableSignal<boolean>;
    showModifierMenu: _angular_core.WritableSignal<boolean>;
    readonly isModifierDialogOpen: _angular_core.WritableSignal<boolean>;
    filteredModifiers: _angular_core.Signal<HpoTermDuplet[]>;
    formattedModifierOptions: _angular_core.Signal<{
        id: HpoTermDuplet;
        label: HpoTermDuplet;
    }[]>;
    readonly remainingModifierLabels: _angular_core.Signal<string>;
    modifierButtonText: _angular_core.Signal<"+Add modifier" | "Edit">;
    toggleModifierModal(): void;
    onModifierDialogDone(result: ModifierDialogResult): void;
    updateModifiers(updatedMods: HpoTermDuplet[]): void;
    toggleHierarchyMenu(): void;
    openHierarchyMenu(): Promise<void>;
    replaceTerm(target: HpoTermDuplet): Promise<void>;
    toggleObserved(): void;
    removeModifier(idx: number): void;
    changeOnset(newOnset: string): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoPolishRowComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoPolishRowComponent, "tr[hpo-polisher-row]", never, { "annotation": { "alias": "annotation"; "required": true; "isSignal": true; }; "hierarchyProvider": { "alias": "hierarchyProvider"; "required": true; "isSignal": true; }; "availableModifiers": { "alias": "availableModifiers"; "required": false; "isSignal": true; }; }, { "annotation": "annotationChange"; "updated": "updated"; "deleteRequested": "deleteRequested"; "termClick": "termClick"; }, never, never, true, never>;
}

declare class ModifierSelectorComponent {
    availableModifiers: _angular_core.InputSignal<HpoTermDuplet[]>;
    selectedModifiers: _angular_core.InputSignal<HpoTermDuplet[]>;
    selectionChanged: _angular_core.OutputEmitterRef<HpoTermDuplet[]>;
    close: _angular_core.OutputEmitterRef<void>;
    select(mod: HpoTermDuplet): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ModifierSelectorComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ModifierSelectorComponent, "app-modifier-selector", never, { "availableModifiers": { "alias": "availableModifiers"; "required": true; "isSignal": true; }; "selectedModifiers": { "alias": "selectedModifiers"; "required": true; "isSignal": true; }; }, { "selectionChanged": "selectionChanged"; "close": "close"; }, never, never, true, never>;
}

declare class OntologyAutocompleteComponent {
    private elRef;
    placeholder: _angular_core.InputSignal<string>;
    inputString: _angular_core.InputSignal<string>;
    autocompleteProvider: _angular_core.InputSignal<OntologyAutocompleteProvider>;
    requireConfirmation: _angular_core.InputSignal<boolean>;
    confirmPosition: _angular_core.InputSignal<"bottom" | "right">;
    popupMenuDirection: _angular_core.InputSignal<"up" | "down">;
    selected: _angular_core.OutputEmitterRef<OntologyMatch>;
    inputElement: _angular_core.Signal<ElementRef<HTMLInputElement>>;
    control: FormControl<string>;
    isOpen: _angular_core.WritableSignal<boolean>;
    activeHighlightIndex: _angular_core.WritableSignal<number>;
    activeSelection: _angular_core.WritableSignal<OntologyMatch>;
    hasValidSelection: _angular_core.Signal<boolean>;
    constructor(elRef: ElementRef);
    isValid: _angular_core.Signal<boolean>;
    hasError: _angular_core.Signal<boolean>;
    private readonly cache;
    options: _angular_core.Signal<OntologyMatch[]>;
    onDocumentClick(event: MouseEvent): void;
    truncatedSelectionLabel: _angular_core.Signal<string>;
    showDropdown(): void;
    hideDropdown(): void;
    selectOption(option: OntologyMatch): void;
    confirmSelection(): void;
    onKeyDown(event: KeyboardEvent): void;
    clear(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<OntologyAutocompleteComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<OntologyAutocompleteComponent, "hpo-ontology-autocomplete", never, { "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "inputString": { "alias": "inputString"; "required": false; "isSignal": true; }; "autocompleteProvider": { "alias": "autocompleteProvider"; "required": true; "isSignal": true; }; "requireConfirmation": { "alias": "requireConfirmation"; "required": true; "isSignal": true; }; "confirmPosition": { "alias": "confirmPosition"; "required": false; "isSignal": true; }; "popupMenuDirection": { "alias": "popupMenuDirection"; "required": false; "isSignal": true; }; }, { "selected": "selected"; }, never, never, true, never>;
}

declare class HpoPolishingWorkspaceComponent {
    private onsetSort;
    sentences: _angular_core.InputSignal<FenominalSentence[]>;
    readonly segmentsReplaced: _angular_core.OutputEmitterRef<{
        sentence: FenominalSentence;
        segmentIndex: number;
        newSegments: FenominalSegment[];
    }>;
    availableModifiers: _angular_core.InputSignal<HpoTermDuplet[]>;
    hierarchyProvider: _angular_core.InputSignal<(termId: string) => Promise<HierarchyMapItem>>;
    autocompleteProvider: _angular_core.InputSignal<OntologyAutocompleteProvider>;
    protected activeTermId: _angular_core.WritableSignal<string>;
    complete: _angular_core.OutputEmitterRef<PolishedHpoAnnotation[]>;
    cancel: _angular_core.OutputEmitterRef<void>;
    badgeMoved: _angular_core.OutputEmitterRef<{
        originalTermId: string;
        newTextWindow: string;
        newSpan: {
            start: number;
            end: number;
        };
    }>;
    protected localSentences: _angular_core.WritableSignal<UiFenominalSentence[]>;
    protected hpoInputString: string;
    protected selectedHpoMatch: _angular_core.WritableSignal<OntologyMatch>;
    protected uniqueTableAnnotations: _angular_core.Signal<PolishedHpoAnnotation[]>;
    private hasInitialized;
    constructor();
    handleAnnotationUpdate(oldItem: PolishedHpoAnnotation, newItem: PolishedHpoAnnotation): void;
    protected deleteAnnotationEverywhere(termId: string): void;
    protected handleAutocompleteSelection(match: OntologyMatch): void;
    /**
     * Transforms the currently selected autocomplete search result into a structured clinical hit
     * and appends it to the workspace state loop.
     *
     * This method maps an {@link OntologyMatch} into an augmented {@link FenominalHit} payload.
     * Rather than updating the layout table directly, it introduces a synthetic sentence envelope into
     * the underlying `localSentences` tracking signal. Because the data table updates reactively via
     * the `uniqueTableAnnotations` computed signal, the newly injected concept instantly computes into
     * a fresh table row ready for modifier curation.
     *
     * Workflow side-effects:
     * - Appends a mock sentence tracking chunk into the `localSentences` signal.
     * - Instantiates default uncurated properties (`is_observed: true`, empty modifiers) for the entry.
     * - Resets the internal `selectedHpoMatch` state signal to `null`.
     * - Empties the `hpoInputString` bounding model to prepare the autocomplete search input field for subsequent queries.
     *
     * @protected
     * @returns {void}
     */
    protected injectManualHpoToken(): void;
    protected deleteHit(request: DeleteHitRequest): void;
    onSegmentsReplaced(event: {
        sentence: FenominalSentence;
        segmentIndex: number;
        newSegments: FenominalSegment[];
    }): void;
    protected saveAndFinish(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoPolishingWorkspaceComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoPolishingWorkspaceComponent, "hpo-polishing-workspace", never, { "sentences": { "alias": "sentences"; "required": false; "isSignal": true; }; "availableModifiers": { "alias": "availableModifiers"; "required": false; "isSignal": true; }; "hierarchyProvider": { "alias": "hierarchyProvider"; "required": true; "isSignal": true; }; "autocompleteProvider": { "alias": "autocompleteProvider"; "required": true; "isSignal": true; }; }, { "segmentsReplaced": "segmentsReplaced"; "complete": "complete"; "cancel": "cancel"; "badgeMoved": "badgeMoved"; }, never, never, true, never>;
}

declare class HpoAgeSelectorDialogComponent implements OnInit {
    dialogRef: ElementRef<HTMLDialogElement>;
    currentSelection: _angular_core.InputSignal<string>;
    selected: _angular_core.OutputEmitterRef<string>;
    dismissed: _angular_core.OutputEmitterRef<void>;
    private ageService;
    private notificationService;
    customAge: _angular_core.WritableSignal<string>;
    showSuggestions: _angular_core.WritableSignal<boolean>;
    existingAgeStrings: _angular_core.Signal<string[]>;
    readonly lastApplied: _angular_core.Signal<string>;
    readonly showUseLast: _angular_core.Signal<boolean>;
    filteredTerms: _angular_core.Signal<string[]>;
    /** The typed text, if it parses to a valid age that is not already in the list. */
    newValidTerm: _angular_core.Signal<string>;
    ngOnInit(): void;
    open(): void;
    close(): void;
    onInputChange(value: string): void;
    onSelectExisting(term: string): void;
    onSubmitCustom(): void;
    onCancel(): void;
    onBackdropClick(event: MouseEvent): void;
    onDocumentClick(event: MouseEvent): void;
    onUseLast(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoAgeSelectorDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoAgeSelectorDialogComponent, "hpo-age-selector-dialog", never, { "currentSelection": { "alias": "currentSelection"; "required": false; "isSignal": true; }; }, { "selected": "selected"; "dismissed": "dismissed"; }, never, never, true, never>;
}

declare class HpoAgeSelectorComponent {
    dialogComponent: HpoAgeSelectorDialogComponent;
    selectedOnset: _angular_core.InputSignal<string>;
    size: _angular_core.InputSignal<"small" | "normal">;
    disabled: _angular_core.InputSignal<boolean>;
    onsetChanged: _angular_core.OutputEmitterRef<string>;
    openSelectorDialog(): void;
    onDialogSelected(result: string): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoAgeSelectorComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoAgeSelectorComponent, "hpo-age-selector", never, { "selectedOnset": { "alias": "selectedOnset"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "onsetChanged": "onsetChanged"; }, never, never, true, never>;
}

declare class HpoMiningComponent {
    pastedText: string;
    isMining: _angular_core.WritableSignal<boolean>;
    success: _angular_core.OutputEmitterRef<FenominalSentence[]>;
    error: _angular_core.OutputEmitterRef<string>;
    cancel: _angular_core.OutputEmitterRef<void>;
    miningRequested: _angular_core.OutputEmitterRef<{
        text: string;
        callback: (result: FenominalSentence[] | string) => void;
    }>;
    /**
     * Triggers the text mining pipeline by handing the text off to the host application
     */
    runTextMining(): void;
    loadExampleText(): void;
    onCancel(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoMiningComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoMiningComponent, "hpo-mining-workspace", never, {}, { "success": "success"; "error": "error"; "cancel": "cancel"; "miningRequested": "miningRequested"; }, never, never, true, never>;
}

declare class HpoModifierComponent {
    availableModifiers: _angular_core.InputSignal<HpoTermDuplet[]>;
    selectedModifiers: _angular_core.ModelSignal<HpoTermDuplet[]>;
    placeholder: _angular_core.InputSignal<string>;
    modifierToggled: _angular_core.OutputEmitterRef<{
        modifier: HpoTermDuplet;
        selected: boolean;
    }>;
    menuClosed: _angular_core.OutputEmitterRef<void>;
    protected quickModifiers: _angular_core.Signal<HpoTermDuplet[]>;
    protected control: FormControl<string | HpoTermDuplet>;
    private searchQuery;
    protected isOpen: _angular_core.WritableSignal<boolean>;
    protected activeIndex: _angular_core.WritableSignal<number>;
    protected filteredOptions: _angular_core.Signal<HpoTermDuplet[]>;
    constructor();
    private mustBeKnownTerm;
    protected isSelected(term: HpoTermDuplet): boolean;
    protected selectQuickModifier(mod: HpoTermDuplet): void;
    protected onFocus(): void;
    protected onFocusOut(event: FocusEvent): void;
    protected onKeydown(event: KeyboardEvent): void;
    protected onOptionSelected(option: HpoTermDuplet): void;
    protected removeModifier(term: HpoTermDuplet): void;
    private addModifier;
    protected clear(): void;
    protected closeMenu(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoModifierComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoModifierComponent, "hpo-modifier", never, { "availableModifiers": { "alias": "availableModifiers"; "required": true; "isSignal": true; }; "selectedModifiers": { "alias": "selectedModifiers"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; }, { "selectedModifiers": "selectedModifiersChange"; "modifierToggled": "modifierToggled"; "menuClosed": "menuClosed"; }, never, never, true, never>;
}

declare class LoadOntologyComponent {
    label: _angular_core.InputSignal<string>;
    isLoading: _angular_core.InputSignal<boolean>;
    isLoaded: _angular_core.InputSignal<boolean>;
    statusMessage: _angular_core.InputSignal<string>;
    termCount: _angular_core.InputSignal<number>;
    helpUrl: _angular_core.InputSignal<string>;
    helpLines: _angular_core.InputSignal<string[]>;
    onLoad: _angular_core.OutputEmitterRef<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LoadOntologyComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LoadOntologyComponent, "ui-load-ontology", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "isLoading": { "alias": "isLoading"; "required": true; "isSignal": true; }; "isLoaded": { "alias": "isLoaded"; "required": true; "isSignal": true; }; "statusMessage": { "alias": "statusMessage"; "required": true; "isSignal": true; }; "termCount": { "alias": "termCount"; "required": false; "isSignal": true; }; "helpUrl": { "alias": "helpUrl"; "required": false; "isSignal": true; }; "helpLines": { "alias": "helpLines"; "required": false; "isSignal": true; }; }, { "onLoad": "onLoad"; }, never, never, true, never>;
}

interface OrcidDialogData {
    currentOrcid?: string;
}
declare class OrcidDialogComponent implements AfterViewInit {
    private fb;
    currentOrcid?: string;
    closed: EventEmitter<string>;
    dialogEl: ElementRef<HTMLDialogElement>;
    orcidForm: FormGroup;
    ngOnInit(): void;
    ngAfterViewInit(): void;
    onCancel(): void;
    onSave(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<OrcidDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<OrcidDialogComponent, "app-orcid-dialog", never, { "currentOrcid": { "alias": "currentOrcid"; "required": false; }; }, { "closed": "closed"; }, never, never, true, never>;
}

declare class PhenopacketLoaderComponent {
    readonly onIngest: _angular_core.InputSignal<(payload: string) => Promise<void> | void>;
    readonly isDragging: _angular_core.WritableSignal<boolean>;
    readonly fileName: _angular_core.WritableSignal<string>;
    readonly errorMessage: _angular_core.WritableSignal<string>;
    readonly phenopacketIngested: _angular_core.OutputEmitterRef<any>;
    readonly ingestError: _angular_core.OutputEmitterRef<string>;
    onFileSelected(event: Event): void;
    onDragOver(event: DragEvent): void;
    onDragLeave(): void;
    onDrop(event: DragEvent): void;
    private processFile;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PhenopacketLoaderComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PhenopacketLoaderComponent, "hpo-phenopacket-loader", never, { "onIngest": { "alias": "onIngest"; "required": true; "isSignal": true; }; }, { "phenopacketIngested": "phenopacketIngested"; "ingestError": "ingestError"; }, never, never, true, never>;
}

type SonographyState = 'na' | 'low' | 'normal' | 'high';
type SonographyCutoffKind = 'percentile' | 'ratio';
/** One side of the normal range. */
interface SonographyBound {
    /** The "Decreased/Short/…" or "Increased/Enlarged/…" term, observed when this side is chosen. */
    term: HpoTermDuplet;
    /** Cutoff as a percentile (0–100). Low: value below it. High: value above it. */
    cutoff: number;
    kind: SonographyCutoffKind;
    /** Optional longer explanation (source, definition). Not shown in the table; behind an info icon. */
    note?: string;
}
interface SonographyEntity {
    /** Row label, e.g. "Fetal thoracic circumference". */
    entity: string;
    /** Short form shown next to the entity, e.g. "ThC" or "FL/AC". */
    abbreviation?: string;
    /** The parent ("Abnormal …") term. Linked from the row, and EXCLUDED when Normal is chosen. */
    anchor: HpoTermDuplet;
    low?: SonographyBound;
    high?: SonographyBound;
}
/**
 * One ultrasound examination: the findings chosen for it and the gestational age it was done at.
 * A curator usually enters one exam per gestational age.
 */
interface SonographyExam {
    /** Gestational age such as "G18w1d". Undefined if it is not known (only allowed when not required). */
    gestationalAge?: string;
    /** The tile chosen for each entity, keyed by the anchor's HPO id. Missing means N/A. */
    states: Record<string, SonographyState>;
}
interface SonographyDialogData {
    entities: SonographyEntity[];
    /** Gestational age filled in when the dialog opens, e.g. "G20w" (the last one used, say). */
    gestationalAge?: string;
    /**
     * If true (the default) an exam with findings cannot be added or applied without a gestational age.
     * Set it to false to allow annotations without onset.
     */
    requireGestationalAge?: boolean;
    /**
     * If true (the default) the exam's gestational age is also put on the excluded (Normal) findings,
     * which records WHEN the finding was found to be normal. Set it to false to leave excluded findings
     * without onset.
     */
    ageForExcluded?: boolean;
}
/** Pure mapping for one exam. N/A (the default) adds nothing. */
declare function sonographyToAnnotations(entities: SonographyEntity[], states: Record<string, SonographyState>, gestationalAge?: string, ageForExcluded?: boolean): PolishedHpoAnnotation[];
/** Annotations of several exams as one flat list, in the order the exams were added. */
declare function examsToAnnotations(entities: SonographyEntity[], exams: SonographyExam[], ageForExcluded?: boolean): PolishedHpoAnnotation[];

/** One row per entity. Use "-" for an empty cell. The compiler enforces the column count. */
type SonographyDefaultRow = readonly [
    entity: string,
    anchorLabel: string,
    anchorId: string,
    anchorLabel: string,
    lowId: string,
    lowLabel: string,
    lowPct: string,
    lowNote: string,
    highId: string,
    highLabel: string,
    highPct: string,
    highNote: string
];
/** Builds and validates the entities. Throws with the row number and entity name on a bad row. */
declare function buildSonographyEntities(rows: readonly SonographyDefaultRow[]): SonographyEntity[];
/** HPO's recommended entities, built on first use so a typo can't break importing the library. */
declare function sonographyDefaults(): SonographyEntity[];

declare class TextMiningContainerComponent {
    dialogRef: ElementRef<HTMLDialogElement>;
    private notificationService;
    selectedSentence: _angular_core.WritableSignal<FenominalSentence>;
    selectedSegment: _angular_core.WritableSignal<FenominalSegment>;
    selectedIndex: _angular_core.WritableSignal<number>;
    sentences: _angular_core.InputSignal<FenominalSentence[]>;
    deleteHitRequested: _angular_core.OutputEmitterRef<DeleteHitRequest>;
    readonly autocompleteProvider: _angular_core.InputSignal<OntologyAutocompleteProvider>;
    readonly segmentsReplaced: _angular_core.OutputEmitterRef<{
        sentence: FenominalSentence;
        segmentIndex: number;
        newSegments: FenominalSegment[];
    }>;
    protected collapsedUntilIndex: _angular_core.WritableSignal<number>;
    protected collapseUpTo(sentenceStart: number): void;
    /** Resets layout back to the full text mapping */
    protected resetCollapse(): void;
    protected isSentenceCollapsed(sentenceStart: number): boolean;
    protected deleteHit(sentence: FenominalSentence, hit: FenominalHit): void;
    openManualAnnotationDialog(sentence: FenominalSentence, segmentIndex: number): void;
    handleDialogResult(result: FenominalSegment[] | null): void;
    private readonly punctuationOnlyPattern;
    isPunctuationOnly(text: string): boolean;
    protected getTooltipText(hit: FenominalHit): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<TextMiningContainerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<TextMiningContainerComponent, "hpo-text-mining-container", never, { "sentences": { "alias": "sentences"; "required": false; "isSignal": true; }; "autocompleteProvider": { "alias": "autocompleteProvider"; "required": true; "isSignal": true; }; }, { "deleteHitRequested": "deleteHitRequested"; "segmentsReplaced": "segmentsReplaced"; }, never, never, true, never>;
}

interface HpoTwostepData {
    mineTextProvider: (text: string) => Promise<FenominalSentence[]>;
    hierarchyProvider: (termId: string) => Promise<HierarchyMapItem>;
    availableModifiers: () => Promise<HpoTermDuplet[]>;
    autocompleteProvider: (query: string) => Observable<OntologyMatch[]>;
}
declare class HpoTwostepMiningComponent implements OnInit {
    config: _angular_core.InputSignal<HpoTwostepData>;
    private readonly notificationService;
    protected currentStep: _angular_core.WritableSignal<1 | 2>;
    protected curatedSentences: _angular_core.WritableSignal<FenominalSentence[]>;
    protected readonly availableModifiers: _angular_core.WritableSignal<HpoTermDuplet[]>;
    curationComplete: _angular_core.OutputEmitterRef<PolishedHpoAnnotation[]>;
    cancelled: _angular_core.OutputEmitterRef<void>;
    errorOccurred: _angular_core.OutputEmitterRef<string>;
    successOccurred: _angular_core.OutputEmitterRef<string>;
    ngOnInit(): void;
    /**
     * Step 1 Callback: Ingests raw text annotations from the parser engine
     */
    protected handleMiningRequest(event: {
        text: string;
        callback: (result: FenominalSentence[] | string) => void;
    }): void;
    protected onTextMiningSuccess(parsedSentences: FenominalSentence[]): void;
    protected onTextMiningError(message: string): void;
    /**
     * Step 2 Callback: Ingests final curated tokens to return to the backend database
     */
    protected onCurationComplete(finalSentences: PolishedHpoAnnotation[]): void;
    protected onSegmentsReplaced(event: {
        sentence: FenominalSentence;
        segmentIndex: number;
        newSegments: FenominalSegment[];
    }): void;
    protected close(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoTwostepMiningComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoTwostepMiningComponent, "lib-hpo-twostep-mining", never, { "config": { "alias": "config"; "required": true; "isSignal": true; }; }, { "curationComplete": "curationComplete"; "cancelled": "cancelled"; "errorOccurred": "errorOccurred"; "successOccurred": "successOccurred"; }, never, never, true, never>;
}

declare class DocumentButtonComponent {
    /** Tooltip / accessible title, e.g. "Show PMIDs" or "Edit Modes of Inheritance" */
    label: _angular_core.InputSignal<string>;
    /** Visible text next to the icon, e.g. "PMIDs" or "MOI" */
    text: _angular_core.InputSignal<string>;
    clicked: _angular_core.OutputEmitterRef<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<DocumentButtonComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<DocumentButtonComponent, "hpo-document-button", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "text": { "alias": "text"; "required": false; "isSignal": true; }; }, { "clicked": "clicked"; }, never, never, true, never>;
}

declare class ToastContainerComponent {
    protected notificationService: NotificationService;
    private popoverEl;
    constructor();
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ToastContainerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ToastContainerComponent, "app-toast-container", never, {}, {}, never, never, true, never>;
}

declare class AgeService {
    readonly ALLOWED_AGE_LABELS: Set<string>;
    readonly AGE_TERM_MAP: Record<string, string>;
    /** The source of truth for user-selected age strings.*/
    private _selectedTerms;
    /** Expose the signal as read-only for components */
    readonly selectedTerms: _angular_core.Signal<string[]>;
    /** for autocomplete lists */
    readonly allAvailableTerms: _angular_core.Signal<string[]>;
    /** The remembered gestational ages (such as "G18w1d"), youngest first. For quick-pick lists. */
    readonly gestationalTerms: _angular_core.Signal<string[]>;
    /** Upper limit, in weeks, that formatGestationalAge accepts. */
    readonly maxGestationalWeeks = 42;
    private _lastApplied;
    readonly lastApplied: _angular_core.Signal<string>;
    /**
     * Returns true if the input is
     * 1. A valid ISO8601 age string.
     * 2. A gestational age string.
     * 3. A known HPO onset term ("na" is also an allowed entry)
     */
    validateAgeInput(input: string): boolean;
    /** True for a gestational age string such as "G18w" or "G18w1d". */
    isGestationalAge(term: string): boolean;
    /**
     * Builds the canonical gestational age string: "G18w1d", or "G18w" when days is 0.
     * Returns null unless weeks is a whole number from 1 to 42 and days a whole number from 0 to 6.
     */
    formatGestationalAge(weeks: number, days?: number): string | null;
    /** Inverse of formatGestationalAge: "G18w1d" gives { weeks: 18, days: 1 }. Null if it is not a gestational age. */
    parseGestationalAge(term: string): {
        weeks: number;
        days: number;
    } | null;
    /** Expose an Angular validator that uses the same logic */
    validator(): ValidatorFn;
    /** always present "na" as the first value. These are the age terms that are selectable for the phenotypic features */
    addSelectedTerms(terms: string[]): void;
    addSelectedTerm(term: string): void;
    removeSelectedTerm(term: string): void;
    removeSelectedTerms(terms: string[]): void;
    clearSelectedTerms(): void;
    mapAgeStringToSymbolic(input: string): string | null;
    numericYearToIso(input: string): string | undefined;
    mapYmdToIso(input: string): string | undefined;
    /**
     * Normalize free-text age input (e.g. "childhood", "4y2m", "g35w1d") and validate it.
     * Returns the canonical string, or null if the input cannot be interpreted.
     */
    normalizeAgeInput(raw: string): string | null;
    mapEtlAgeString(input: string | null | undefined): string | undefined;
    /** Called by the age dialog only (not on cohort load), so it means "last thing the curator chose". */
    setLastApplied(term: string): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<AgeService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<AgeService>;
}

declare class HpoSonographyDialogComponent {
    data: _angular_core.InputSignal<SonographyDialogData>;
    /**
     * All annotations from Apply (every exam added, plus the one being edited), each with the
     * gestational age of its exam as `onsetString`. Undefined on cancel / Esc / backdrop.
     */
    done: _angular_core.OutputEmitterRef<PolishedHpoAnnotation[]>;
    protected readonly options: {
        value: SonographyState;
        text: string;
    }[];
    private ageService;
    /** The tiles chosen for the exam being edited. */
    protected states: _angular_core.WritableSignal<Record<string, SonographyState>>;
    /** Key of the threshold note currently expanded, e.g. "HP:0020410:low". */
    protected openNote: _angular_core.WritableSignal<string>;
    /** Gestational age of the exam being edited. Starts from `data().gestationalAge`. */
    protected gestationalAge: _angular_core.WritableSignal<string>;
    /** Exams already added with "Add exam". */
    protected committed: _angular_core.WritableSignal<SonographyExam[]>;
    private requireAge;
    private ageForExcluded;
    private currentAnnotations;
    private committedAnnotations;
    private allAnnotations;
    protected nObserved: _angular_core.Signal<number>;
    protected nExcluded: _angular_core.Signal<number>;
    /** One line per added exam, for the "Exams added" strip. */
    protected committedView: _angular_core.Signal<{
        age: string;
        count: number;
    }[]>;
    protected hasSelection: _angular_core.Signal<boolean>;
    /** The exam being edited has findings but no gestational age, and one is required. */
    protected missingAge: _angular_core.Signal<boolean>;
    private dialogEl;
    private ageInput;
    private pending?;
    private emitted;
    /** Text typed in the search box. */
    protected query: _angular_core.WritableSignal<string>;
    constructor();
    protected stateOf(e: SonographyEntity): SonographyState;
    protected set(e: SonographyEntity, s: SonographyState): void;
    protected isDisabled(e: SonographyEntity, s: SonographyState): boolean;
    protected titleFor(e: SonographyEntity, s: SonographyState): string;
    protected thresholdText(b: SonographyBound, side: 'low' | 'high'): string;
    protected toggleNote(key: string): void;
    protected openAnchor(ev: Event, e: SonographyEntity): void;
    /** Enter in the age fields: move on to the first finding row. */
    protected focusFirstRow(): void;
    /** Stores the exam being edited and clears the tiles for the next one. */
    private commitCurrent;
    /** Adds the current exam to the list and gets ready for the next one: tiles and age are cleared. */
    protected onAddExam(): void;
    protected onRemoveExam(index: number): void;
    protected onApply(): void;
    close(): void;
    protected onBackdropClick(ev: MouseEvent): void;
    /** Single emission point: Apply, Cancel, Esc and backdrop all land here. */
    protected onNativeClose(): void;
    /** Entities matching the query in the entity name, abbreviation, or any of its HPO labels. */
    protected visibleEntities: _angular_core.Signal<SonographyEntity[]>;
    protected onQuery(ev: Event): void;
    protected clearQuery(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoSonographyDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoSonographyDialogComponent, "hpo-sonography-dialog", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; }, { "done": "done"; }, never, never, true, never>;
}

/**
 * Enters a gestational age as weeks and days and turns it into the canonical string used by the
 * library, for example "G18w1d" (or "G18w" when days is 0).
 *
 * The bound value is null while the fields are empty or invalid. Gestational ages used before are
 * offered as one-click chips (they come from the shared AgeService).
 */
declare class HpoGestationalAgeInputComponent {
    /** The gestational age, e.g. "G18w1d". Null while the fields are empty or invalid. */
    value: _angular_core.ModelSignal<string>;
    label: _angular_core.InputSignal<string>;
    /** Offer the gestational ages used before as quick-pick chips. */
    showRecent: _angular_core.InputSignal<boolean>;
    /** Emitted when the user presses Enter in the weeks or days field. */
    entered: _angular_core.OutputEmitterRef<void>;
    private ageService;
    private weeksEl;
    protected readonly maxWeeks = 42;
    protected weeks: _angular_core.WritableSignal<string>;
    protected days: _angular_core.WritableSignal<string>;
    protected recent: _angular_core.Signal<string[]>;
    protected result: _angular_core.Signal<{
        value: string | null;
        error: string | null;
        warning: string | null;
    }>;
    constructor();
    protected onWeeks(ev: Event): void;
    protected onDays(ev: Event): void;
    protected pick(term: string): void;
    /** Moves keyboard focus to the weeks field and selects its content. */
    focus(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<HpoGestationalAgeInputComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<HpoGestationalAgeInputComponent, "hpo-gestational-age-input", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; "showRecent": { "alias": "showRecent"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; "entered": "entered"; }, never, never, true, never>;
}

export { AgeService, DocumentButtonComponent, FooterComponent, HelpButtonComponent, HpoAgeSelectorComponent, HpoAgeSelectorDialogComponent, HpoGestationalAgeInputComponent, HpoMiningComponent, HpoModifierComponent, HpoPolishRowComponent, HpoPolishingWorkspaceComponent, HpoSonographyDialogComponent, HpoTwostepMiningComponent, IconComponent, LoadOntologyComponent, ModifierSelectorComponent, NotificationService, OntologyAutocompleteComponent, OrcidDialogComponent, PhenopacketLoaderComponent, TextMiningContainerComponent, ToastContainerComponent, buildSonographyEntities, examsToAnnotations, sonographyDefaults, sonographyToAnnotations, ui_from_fenominal };
export type { DeleteHitRequest, FenominalHit, FenominalSegment, FenominalSentence, HierarchyMapItem, HitSpanPatch, HpoTermDuplet, HpoTwostepData, OntologyAutocompleteProvider, OntologyLoadEvent, OntologyMatch, OrcidDialogData, PolishedHpoAnnotation, SonographyBound, SonographyCutoffKind, SonographyDefaultRow, SonographyDialogData, SonographyEntity, SonographyExam, SonographyState, Span, Toast, ToastKind, UiFenominalHit, UiFenominalSegment, UiFenominalSentence };

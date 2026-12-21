# HPO Sonography Dialog

`hpo-sonography-dialog` is a modal table for entering prenatal sonography measurements that have
numeric cutoffs (femur length, thoracic circumference, ratios...). Each row has tiled
**Low / Normal / High / N/A** buttons. Qualitative terms stay with the normal autocomplete.

| Choice | Annotation produced |
| :--- | :--- |
| Low | the "Decreased" term, observed |
| High | the "Increased" term, observed |
| Normal | the anchor ("Abnormal ...") term, **excluded** |
| N/A (default) | nothing |

## Gestational age

Every finding needs an age of onset. The dialog asks for one gestational age per **exam**
(an `hpo-gestational-age-input`: weeks and days, e.g. `G18w1d`) and applies it to all findings of
that exam. To record a second visit, press **Add exam**: the findings are kept, the tiles and age are
cleared, and you enter the next exam. **Apply** returns one flat list of annotations.

```typescript
const data: SonographyDialogData = {
  entities: sonographyDefaults(),
  gestationalAge: 'G20w',     // optional starting age
  requireGestationalAge: true, // default true
  ageForExcluded: true,        // default true: Normal findings also carry the age
};
```

`gestationalAge` replaces the former `onsetString`. The same term may appear in several exams;
the consumer decides how to merge them. Ages used are remembered in `AgeService`.

## For developers

We keep the prenatal sonography annotations in tools/sonography/sonography-defaults.tsv. This is the only source of truth.
If an update is needed, edit this file and then recreate the typescript code:

1. Copy the generated code the clipboard (Mac only)
```bash
node tools/sonography/tsv-to-ts.mjs | pbcopy
```

In sonography-defaults.ts, replace everything from // BEGIN GENERATED ROWS through // END GENERATED ROWS with the output.

Confirm the two files agree:
```bash
node tools/sonography/tsv-to-ts.mjs --check
```

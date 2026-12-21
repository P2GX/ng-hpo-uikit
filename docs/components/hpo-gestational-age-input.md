# Gestational Age Input

`hpo-gestational-age-input` enters a gestational age as weeks (1-42) and days (0-6) and produces
the canonical string `G18w1d` (`G18w` when days is 0). Ages under 10 weeks give a soft warning.
Ages remembered in `AgeService` appear as clickable chips.

```html
<hpo-gestational-age-input label="Exam gestational age" [(value)]="age" (entered)="next()" />
```

| Input/Output | Description |
| :--- | :--- |
| `value` | two-way model, `string \| null` |
| `label` | field label |
| `showRecent` | show remembered ages (default true) |
| `entered` | emitted when the user presses Enter on a valid age |
| `focus()` | focus the weeks field |

`AgeService` gained `isGestationalAge`, `parseGestationalAge`, `formatGestationalAge`,
`gestationalTerms` and `maxGestationalWeeks`.

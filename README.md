# Amer Karim · Science Glossary

A bilingual glossary of the physics, chemistry and maths terms in the Thanawiya syllabus: 65 terms, each with its English name, its Arabic name and a one-line Arabic definition, searchable in either language. In Arabic.

**Live:** https://amerkarim8.github.io/Amer-Karim-Science-Glossary/

## What it does

1. **Search in either language.** Typing `momentum` or `الزخم` finds the same term, case does not matter, and the definition text is searched too, so `أفوجادرو` finds the mole.
2. **A subject filter.** Physics, chemistry or maths, with the total and the split printed beside the result count.
3. **A term picker.** A button that steps through the glossary deterministically, showing the English term, the Arabic term and the definition.

The terms are the ones these pages actually use: displacement, stress and strain, the electromotive force, resistivity, half-life, work function, molarity, titration, solubility product, activation energy, the discriminant, partial fractions, the scalar product, the conditional probability and the standard deviation among them.

## The library

`lib.js` is a UMD module: the page loads it with a `<script>` tag and the tests import the same file.

```js
Glossary.counts()                 // {physics: 30, chemistry: 17, maths: 18, total: 65}
Glossary.search('momentum')[0].ar // 'الزخم'
Glossary.search('', 'maths').length   // 18
Glossary.pick(5).en               // 'work'
```

## Tests

```bash
npm test
```

The 16 tests cover every term carrying both languages, a subject and a real definition, no term listed twice in either language, the counts adding up, searching by English, by Arabic, ignoring case and inside the definition, an empty search returning everything, the subject filter alone and combined with a query, a search that matches nothing, the refusals with their Arabic messages, the picker being deterministic and inside the list, the library in a bare `vm` context, no duplicate id, and the page loading that same library without carrying its own term list.

CI runs the suite on Node 18, 20 and 22 on every push.

MIT © Amer Karim

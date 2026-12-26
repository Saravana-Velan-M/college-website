# GASC Nemmeli faculty

The dataset contains 26 teaching staff across six departments, plus the Principal. It was checked against the college directory and individual profiles on 27 December 2026.

## Use with React and Vite

1. Copy `faculty.js` and the entire `faculty-photos` folder into `src`. Keep them together.
2. If components already use `import { FACULTY } from '../data'`, replace the old array in `src/data.js` with the line below. Keep other exports there.

```js
export { FACULTY } from './faculty'
```

If the same data file also uses FACULTY internally, use these two lines instead.

```js
import { FACULTY } from './faculty'
export { FACULTY }
```

The photo imports are included. Remove old photo imports from your data file if nothing else uses them. Use `<img src={f.photo} alt={f.name} />` in a faculty card.

## Department lookups

The department values match the project, including `BCA` for Computer Applications. B.Com (Computer Applications) is a separate department. Sociology is the Principal's subject in the supplied data and earlier college directory. The current Principal page omits the department field.

The college uses “Head” in the current profiles. Three Commerce profiles carry that title. Use `filter` to show all recorded matches. An empty array means the directory does not identify a head for that department.

```js
const heads = FACULTY.filter(
  f => f.department === p.department && /\b(HOD|Head)\b/i.test(f.role)
)
```

## Sources and conventions

- [Academic directory](https://www.gascnemmeli.in/faculties) and [Principal](https://www.gascnemmeli.in/principal)
- [Older directory](https://www.gascnemmeli.in/faculty) for the Principal's Sociology label
- Qualification and NET / SET are combined in `degree`. Punctuation is standardized. The college prints “UGC-NET & JRT” for T. Chairmakkani and R. Devi. That wording is preserved.
- The site provides default icons for M. Kumarasami and M. Nehru. Their original icons are included as faculty3 and faculty10.
- All image files come from the linked profile pages. Local copies preserve the original image bytes.

| Photo | Official profile | Department |
| --- | --- | --- |
| faculty1 | [Dr. S. KALAVATHI](https://www.gascnemmeli.in/faculty/dr-s-kalavathi) | Sociology |
| faculty2 | [Dr. R. Morris Joy](https://www.gascnemmeli.in/faculty/dr-r-morris-joy) | Tamil |
| faculty3 | [Mr. M. Kumarasami](https://www.gascnemmeli.in/faculty/prof-m-kumarasami) | Historical Studies |
| faculty4 | [Dr. K. KATHIRAVAN](https://www.gascnemmeli.in/faculty/dr-k-kathiravan) | Tamil |
| faculty5 | [Dr. M. VENI](https://www.gascnemmeli.in/faculty/dr-m-veni) | Commerce |
| faculty6 | [Dr. E. Elumalai](https://www.gascnemmeli.in/faculty/dr-e-elumalai) | Tamil |
| faculty7 | [Dr. V. SENTHIL KUMAR](https://www.gascnemmeli.in/faculty/dr-v-senthil-kumar) | BCA |
| faculty8 | [Mrs. D.K. PRIYA](https://www.gascnemmeli.in/faculty/mrs-dk-priya) | BCA |
| faculty9 | [Dr. T. SHAKILA](https://www.gascnemmeli.in/faculty/dr-t-shakila) | B.Com (Computer Applications) |
| faculty10 | [Dr. M. NEHRU](https://www.gascnemmeli.in/faculty/dr-m-nehru) | Commerce |
| faculty11 | [Dr. P. PACKIALEKSHMI](https://www.gascnemmeli.in/faculty/drppagiya) | Tamil |
| faculty12 | [Dr. V. AMIRTHALINGAM](https://www.gascnemmeli.in/faculty/dr-v-amirthalingam) | Tamil |
| faculty13 | [Dr. T. CHAIRMAKKANI](https://www.gascnemmeli.in/faculty/dr-t-chairmakkani) | Tamil |
| faculty14 | [Dr. R. DEVI](https://www.gascnemmeli.in/faculty/dr-r-devi) | Tamil |
| faculty15 | [Mrs. K. THANGAMARI](https://www.gascnemmeli.in/faculty/mrs-k-thangamari) | BCA |
| faculty16 | [Dr. S. SATHIYA](https://www.gascnemmeli.in/faculty/dr-s-sathiya) | Commerce |
| faculty17 | [Mr. M. ISAKI KARTHIK](https://www.gascnemmeli.in/faculty/mr-m-isaki-karthik) | English |
| faculty18 | [Mrs. N. GEETHA](https://www.gascnemmeli.in/faculty/mrs-n-geetha) | Commerce |
| faculty19 | [Dr. K. VIJAYAKUMARI](https://www.gascnemmeli.in/faculty/dr-k-vijayakumari) | Historical Studies |
| faculty20 | [Mr. M. SURAJ](https://www.gascnemmeli.in/faculty/mr-m-suraj) | Historical Studies |
| faculty21 | [Dr. G. SUBASHCHANDIRABOSE](https://www.gascnemmeli.in/faculty/dr-g-subashchandirabose) | Commerce |
| faculty22 | [Mrs. K. CHITRA](https://www.gascnemmeli.in/faculty/mrs-k-chitra) | Commerce |
| faculty23 | [Dr. V. JAYAKANNAN](https://www.gascnemmeli.in/faculty/dr-v-jayakannan) | Tamil |
| faculty24 | [Mrs. S. AGILA](https://www.gascnemmeli.in/faculty/mrs-s-agila) | English |
| faculty25 | [Dr. M.K. KALPANA](https://www.gascnemmeli.in/faculty/dr-mk-kalpana) | BCA |
| faculty26 | [Dr. M. TAMIL SELVAN](https://www.gascnemmeli.in/faculty/dr-m-tamil-selvan) | Tamil |
| faculty27 | [Mr. E. RAMAKRISHNAN](https://www.gascnemmeli.in/faculty/mr-e-ramakrishnan) | Commerce |

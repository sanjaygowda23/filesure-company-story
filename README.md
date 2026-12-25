# A company's story

Turns the raw filings of a made-up company, Tarangini Packaging Private Limited, into a page a business owner can read in a minute.

Plain HTML, CSS and JavaScript. No framework, no build step.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` directly won't work, because browsers block `fetch` from a folder.

Tests need Node 20 or later: `node --test`

## Files

| File | Job |
|---|---|
| `clean.js` | Raw filings in, trusted data and a list of problems out. One function per problem. |
| `story.js` | Turns the clean data into sentences. |
| `app.js` | Loads the file and draws the page. |
| `samples.js` | Test files: empty, wrong, broken and very long. |
| `styles.css` | All the styling. |
| `tests/` | Checks on the cleaning rules. |

## Problems in the data

| Problem | What the page does |
|---|---|
| Amounts are in rupees, lakhs and crores | Converts everything to rupees |
| 2018-19 accounts (S1081) appear twice, with the date in two formats | Counts them once |
| 2021-22 accounts were filed (S1166), then revised (S1171) | Uses the revised version |
| No accounts for 2020-21 | Leaves a gap, with no estimate |
| 2023-24 accounts (S1239) say lakhs, 100 times too small for the years around them | Reads them as crores, and marks them as our reading |
| Loan repaid (S1190, June 2019) before it was registered (S1102, January 2020) | Places it at June 2023, the only year that fits its filing number, and marks the date as doubtful |
| Annual returns missing for 6 of 9 years | Says so |
| 2019-20 accounts (S1129) filed about 11 weeks later than usual | Says so, without calling it a missed deadline |
| The list is not in date order | Sorts it |

## Try the edge cases

Add `?sample=empty`, `?sample=notFilings`, `?sample=wrong` or `?sample=long` to the address, or use the buttons at the bottom of the page.

The font is Geist, under the SIL Open Font License (`fonts/LICENSE.txt`).

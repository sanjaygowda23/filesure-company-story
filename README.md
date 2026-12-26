# A company's story

A page that turns the raw filings of one made-up company, Tarangini Packaging Private Limited, into a story a business owner can read in a minute. Built as a take-home project for FileSure.

**Live page:** https://filesure-company-story-psi.vercel.app/

Plain HTML, CSS and JavaScript. No framework, no build step, no server: the file is read in the browser.

## What the page shows

| Section | What is in it |
|---|---|
| **Overview** | The company, the story in one sentence, and four figures: revenue and profit for the latest year (each with the change on the year before and the filing it comes from), growth since the first year with a small revenue chart, and the number of problems found. Below them, the three most serious problems. |
| **Financials** | Revenue and profit for every year. Pick a year for its numbers. Switch between **Corrected** and **As filed** to see exactly what the cleaning changed. A marker sits under each year whose filings have a problem. |
| **Timeline** | Each year's revenue and profit beside a title, one sentence and the events filed that year (shares, loans, directors). |
| **Data quality** | What remains uncertain, then every problem: what the filings say, what we did, and links to the filings involved. Filter by Fixed, Our reading or Left open. |
| **Original filings** | Every entry exactly as it came, with the rows we did not use crossed out, so a reader can check our work. |
| **Try another file** | Drop or pick any filings file in the same format, or open one of four test files. |

## Problems in the data

Each problem is marked **Fixed** (the data itself shows the answer), **Our reading** (very likely, but not certain) or **Left open** (this data can't settle it). Nothing is corrected silently.

| Problem | What the page does | Status |
|---|---|---|
| 2023-24 accounts (S1239) say lakhs, 100 times too small for the years on either side | Reads them as crores, hatches their bars and says so | Our reading |
| No accounts for 2020-21 | Leaves a gap, with no estimate | Left open |
| Loan repaid (S1190, June 2019) before it was registered (S1102, January 2020) | Places it at June 2023, the only year that fits its filing number, and marks the date as doubtful | Our reading |
| 2021-22 accounts filed (S1166), then revised (S1171) | Uses the revised version | Fixed |
| Annual returns missing for 6 of 9 years | Says so, and shows shareholders only where a return exists | Left open |
| 2019-20 accounts (S1129) filed about 11 weeks later than usual | Says so, without calling it a missed deadline (deadlines were extended for Covid) | Left open |
| Amounts in rupees, lakhs and crores | Converts everything to rupees | Fixed |
| 2018-19 accounts (S1081) listed twice, with the date in two formats | Counts them once | Fixed |
| The list is not in date order | Sorts it by date | Fixed |

The rules are general, not written for this file: the same code finds problems in any filings file.

## Empty, wrong and very long input

Use the buttons at the bottom of the page, or add one of these to the address:

| Address | What it shows |
|---|---|
| `?sample=empty` | A company with no filings: a friendly empty state |
| `?sample=notFilings` | Text that isn't JSON: a clear error |
| `?sample=wrong` | Impossible dates, unknown units, text where numbers should be, a negative loan |
| `?sample=long` | 41 years of filings and a very long company name |

Files over 5 MB are refused. Every value from a file goes onto the page as text, never as HTML, so a file can't inject code.

## How it is built

```
data/filings.json → clean.js → story.js → app.js → the page
```

| File | Job |
|---|---|
| `clean.js` | Raw filings in, trusted data and a list of problems out. One function per problem, for example `fixWrongUnit`, `buildYears` and `checkLoans`. No page code. |
| `story.js` | Turns the clean data into the headline, the summary and one sentence per year. |
| `app.js` | Loads the file and draws each section: overview, chart, timeline, data quality, filings. |
| `samples.js` | The four test files. |
| `styles.css` | All the styling. |
| `index.html` | The page skeleton. |
| `tests/clean.test.js` | 12 checks on the cleaning rules and the story text. |
| `fonts/` | Geist, under the SIL Open Font License (`fonts/LICENSE.txt`). |

`index.html` loads the stylesheet and scripts with `?v=7`. Raise the number with every release: Some hosts, GitHub Pages among them, let browsers keep each file for minutes, and without it a browser can mix an old stylesheet with a new page.

## Run it

```
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` straight from the folder won't work, because browsers block `fetch` there.

Tests need Node 20 or later:

```
node --test
```

## AI chats

The full, unedited AI chats for this project are in [`ai-chats/`](ai-chats/), as Markdown.

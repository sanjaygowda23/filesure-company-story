# Project plan: A company's story

Take-home project for FileSure.
**Deadline:** Sunday, 27 December 2026, 11:59 pm India time.
**Status on 25 December, evening:** the page is reviewed, redesigned and live on GitHub Pages. The AI chats, the video and sending are left. The live address is flagged by Google Safe Browsing (see section 8) and needs to move host.

**Live page:** https://sanjaygowda23.github.io/filesure-company-story/
**Repository:** https://github.com/sanjaygowda23/filesure-company-story

## 1. Goal

Turn one made-up company's filings into a web page that a business owner understands in a minute.

**Readers:** business owners, CAs and lawyers, on a phone or a laptop.

The page must:

- show what happened to the company, year by year
- show how revenue and profit changed
- find the problems in the data and say how each was handled
- work as well on a phone as on a laptop
- cope with input that is empty, wrong or very long

**Not included:** real company data, sign-in, a server or database, and comparing companies.

## 2. The story in the data

Tarangini Packaging Private Limited, set up on 11 July 2016.

| Year | Revenue | Profit or loss | What happened |
|---|---|---|---|
| 2016-17 | ₹18.4 lakh | −₹3.1 lakh | Set up by Meera Joshi and Arvind Rao |
| 2017-18 | ₹96.4 lakh | ₹4.1 lakh | First profit |
| 2018-19 | ₹2.15 crore | ₹18.2 lakh | Raised ₹45 lakh by issuing shares |
| 2019-20 | ₹1.98 crore | −₹22.6 lakh | Took a ₹1.2 crore loan |
| 2020-21 | No accounts | No accounts | Arvind Rao left, Farah Khan joined |
| 2021-22 | ₹4.13 crore | ₹29.8 lakh | Back in profit |
| 2022-23 | ₹6.38 crore | ₹54 lakh | Had 5 shareholders |
| 2023-24 | ₹8.91 crore (our reading) | ₹77 lakh (our reading) | Loan repaid (date in doubt) |
| 2024-25 | ₹11.25 crore | ₹1.02 crore | Best year so far |

## 3. Problems in the data

- **Fixed:** the data itself shows the answer.
- **Our reading:** very likely, but not certain.
- **Left open:** this data can't settle it.

| # | Problem | Filing | What the page does | Status |
|---|---|---|---|---|
| 1 | 2023-24 accounts say lakhs, but only crores fit the years on either side | S1239 | Reads them as crores and stripes the bars | Our reading |
| 2 | No accounts for 2020-21 | None | Leaves a gap, with no estimate | Left open |
| 3 | Loan repaid in June 2019, before it was registered in January 2020 | S1190, S1102 | Places it at June 2023, the only year that fits its filing number | Our reading |
| 4 | 2021-22 accounts filed, then revised | S1166, S1171 | Uses the revised version | Fixed |
| 5 | Annual returns missing for 6 of 9 years | None | Says so | Left open |
| 6 | 2019-20 accounts filed about 11 weeks later than usual | S1129 | Says so, without calling it a missed deadline | Left open |
| 7 | Amounts in rupees, lakhs and crores | S1014, S1204 | Converts everything to rupees | Fixed |
| 8 | 2018-19 accounts listed twice, with the date in two formats | S1081 | Counts them once | Fixed |
| 9 | The list is not in date order | S1130, S1131, S1190 | Sorts it by date | Fixed |

**Rule:** never correct anything silently. The original filings stay on the page so a reader can check the work.

## 4. Page design

A sticky bar links the sections: Overview, Financials, Timeline, Data quality (with the problem count) and Try a file.

1. **Overview:** a navy band. The company name, the story in one sentence, key facts, then four figures: revenue and profit (each with the change on the year before and the filing it comes from), growth with a small revenue chart, and the problem count. Below them, "What to check first": the three most serious problems.
2. **Financials:** the revenue and profit chart. Pick a year for details, or switch between "Corrected" and "As filed". A coloured marker sits under each year whose filings have a problem.
3. **Timeline:** each year's revenue and profit beside its title, sentence and events.
4. **Data quality:** "What remains uncertain" first, then every problem with what the filings say and what we did. The legend works as a filter by status.
5. **Original filings:** every entry, unchanged, with unused rows crossed out.
6. **Try another file:** drop or pick a file, or see the empty, wrong, broken and very long examples.

**Look:** Geist, navy `#192839` and FileSure purple `#A860B9`, taken from filesure.in. Orange-red marks losses and doubts, green marks what we fixed, hatching marks our reading.

**Main design decision:** the "Corrected / As filed" switch. It shows why the cleaning matters: as filed, 2023-24 revenue looks like it collapses to ₹8.91 lakh.

## 5. How it is built

Plain HTML, CSS and JavaScript, with no framework or build step. It is easy to host for free, explain and change live.

```
filings.json → clean.js → story.js → app.js → page
```

| File | Job |
|---|---|
| `clean.js` | Cleans the filings and lists the problems |
| `story.js` | Turns clean data into sentences |
| `app.js` | Loads the file and draws the page |
| `samples.js` | Test files |
| `styles.css` | Styling |
| `tests/clean.test.js` | Checks the cleaning rules and the story text (12 tests) |

`index.html` loads the stylesheet and scripts with `?v=5`. Bump the number on every release: GitHub Pages lets browsers keep each file for 10 minutes, and without it a browser can mix an old stylesheet with a new page.

## 6. Tasks

### Done

- [x] Read the brief and the data
- [x] Write the cleaning rules
- [x] Build the page
- [x] Pass the automated tests (11, now 12)
- [x] Check in Chrome at 1280, 390 and 320 pixels wide
- [x] Check empty, wrong, broken and very long files

### Friday, 25 December: review

- [x] Check every number against `filings.json` (checked by script in the review; spot-check a few by hand before recording)
- [x] Try to break the page, and note anything wrong (see "AI mistakes caught" below)
- [x] Decide on the open questions in section 7
- [x] Ask for changes to the design and wording: redesigned twice, then refined
- [x] Fix the headline, the repeated title and the wording of the 2023-24 problem
- [x] Redesign: section bar, key figures, timeline, problem filter, drop zone
- [x] Navy hero, "What to check first", problem markers on the chart
- [x] Figures show the change on the year before and their source; "What remains uncertain"

### Saturday, 26 December: publish and learn

- [x] Push the code to a public GitHub repository
- [x] Turn on GitHub Pages
- [x] Open the live link in a fresh browser with no sign-in
- [ ] Open the live link on a real phone
- [ ] Move the live page off `sanjaygowda23.github.io` (Netlify, Vercel or Cloudflare Pages), because of the Safe Browsing flag
- [ ] Learn to explain `fixWrongUnit`, `checkLoans` and `buildYears`
- [ ] Practise two or three small live changes

### Sunday, 27 December: record and send

- [ ] Finish all changes
- [ ] Record the video, 10 minutes or less
- [ ] Export every AI chat as Markdown into `ai-chats`, and check each one is complete
- [ ] Create a share link for each chat
- [ ] Push the final version
- [ ] Check that every link opens without signing in
- [ ] Send everything by the afternoon

### AI mistakes caught (for the video)

- My first fix for the repeated title would have renamed 2022-23 too, because 2021-22 also set a record. Caught by reading what the rule gives for the real data.
- The new headline split "2016-17" across two lines on a phone. Tests passed; only a screenshot showed it.
- The original page never hid rows behind "Show all": CSS that set `display` beat the `hidden` attribute, so the 41-year example showed every year. An automated check also passed wrongly, because it read the hidden flag instead of what was on screen.
- In the redesign, the new top bar reused the class name `.bar`, which the chart's bars already used, and the chart broke. Later the chart markers reused `.none`. Both caught in screenshots.
- After a release, a browser showed the new page with the old stylesheet, because GitHub Pages caches each file for 10 minutes. Fixed with `?v=` on every file.

## 7. Decisions on the open questions

1. **Headline from 2016-17:** kept, but it names the years ("from ₹18.4 lakh in 2016-17 to ₹11.25 crore in 2024-25") instead of claiming "in 8 years". The 2016-17 entry says it was not a full year.
2. **Repeated title:** 2023-24 is now "Another record year, on our reading".
3. **Corrected first:** yes. Readers want the true story; the hatching, the line above the chart and the "As filed" switch show the change openly.

## 8. Risks

| Risk | What to do |
|---|---|
| The chat export is incomplete, so the project isn't reviewed | Open each file and check that all your messages are there |
| The video or live link needs a sign-in | Test both in a private window |
| The live page breaks after a late change | Run `node --test`, then recheck the live link |
| The code is hard to explain on a call | Practise explaining it out loud before recording |
| No real example of an AI mistake for the video | Done: see "AI mistakes caught" in section 6 |
| Google Safe Browsing flags `sanjaygowda23.github.io` as dangerous, so reviewers see a warning page | Move the live page to another free host before sending. Later, turn off Pages for `netflix-homepage`, the likely cause, and ask for a review in Search Console |
| A browser mixes old and new files after a release | Bump `?v=` in `index.html` on every release |

## 9. What to send

- [ ] Live page (live on GitHub Pages, but on a flagged address: move it first)
- [x] Public GitHub repository
- [ ] Full, unedited AI chats: share links and `.md` files
- [ ] Video with screen, face and voice, 10 minutes or less

The project is finished when all four are sent from the **Send your work** tab and every link opens for someone who isn't signed in.

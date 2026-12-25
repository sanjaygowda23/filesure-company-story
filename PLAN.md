# Project plan: A company's story

Take-home project for FileSure.
**Deadline:** Sunday, 27 December 2026, 11:59 pm India time.
**Status on 25 December:** the page is built and tested. Review, publishing, the video and sending are left.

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

Sections, in order:

1. **Headline and summary:** the whole story in a few sentences, with key facts beside it.
2. **Revenue and profit chart:** pick a year for details, or switch between "Corrected" and "As filed".
3. **Year by year:** a title, a sentence and the events for each year.
4. **Problems:** what the filings say, and what we did.
5. **Original filings:** every entry, unchanged.
6. **Try another file:** open a file, or see the empty, wrong, broken and very long examples.

**Look:** white background, navy text, purple bars and the Geist font, to sit well beside filesure.in. Orange marks losses and doubts.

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
| `tests/clean.test.js` | Checks the cleaning rules |

## 6. Tasks

### Done

- [x] Read the brief and the data
- [x] Write the cleaning rules
- [x] Build the page
- [x] Pass 11 automated tests
- [x] Check in Chrome at 1280, 390 and 320 pixels wide
- [x] Check empty, wrong, broken and very long files

### Friday, 25 December: review

- [ ] Check every number against `filings.json` by hand
- [ ] Try to break the page, and note anything wrong
- [ ] Decide on the open questions in section 7
- [ ] Ask for changes to the design and wording

### Saturday, 26 December: publish and learn

- [ ] Push the code to a public GitHub repository
- [ ] Turn on GitHub Pages
- [ ] Open the live link in a private window and on a real phone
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

## 7. Open questions

1. Should the headline start from 2016-17, when the company ran for under nine months of that year?
2. Is "Growing, with record profit" too repetitive for two years in a row?
3. Is it right to show our reading of 2023-24 by default, or should "As filed" come first?

## 8. Risks

| Risk | What to do |
|---|---|
| The chat export is incomplete, so the project isn't reviewed | Open each file and check that all your messages are there |
| The video or live link needs a sign-in | Test both in a private window |
| The live page breaks after a late change | Run `node --test`, then recheck the live link |
| The code is hard to explain on a call | Practise explaining it out loud before recording |
| No real example of an AI mistake for the video | Review the page closely on Friday, and report what you find in the chat |

## 9. What to send

- [ ] Live page
- [ ] Public GitHub repository
- [ ] Full, unedited AI chats: share links and `.md` files
- [ ] Video with screen, face and voice, 10 minutes or less

The project is finished when all four are sent from the **Send your work** tab and every link opens for someone who isn't signed in.

# FileSure company story project

**Shared by Sanjay.** This is a copy of a chat between Claude and Sanjay. Content may include unverified or unsafe content that does not represent the views of Anthropic. Shared snapshot may contain attachments and data not displayed here.

### Sanjay said: Skip to content



[Careers](https://careers.filesure.in/)

[About FileSure](https://www.filesure.in/about) [filesure.in](https://www.filesure.in/)

Take-home project

A company’s story

Send it bySunday, 27 December at 11:59 pm India time2 days left

What to send

1. 1Live page
2. 2GitHub repository
3. 3AI chats
4. 4Video

[Send my project](https://careers.filesure.in/project/send)

Questions? Reply to the project email and our team will help.

[1The project](https://careers.filesure.in/project) [2Send your work](https://careers.filesure.in/project/send)

A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Sunday, 27 December at 11:59 pm India time.

The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[Download the filings (JSON)](https://careers.filesure.in/public/data/filings.json)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

Without the AI chats and the video, the project is not reviewed.

The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at

- Does it work? We know every problem we put in the data. We’ll check which ones you found.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?

[Send my project](https://careers.filesure.in/project/send)

Instant access to business intelligence

Careers

- [Open positions](https://careers.filesure.in/#jobs)
- [Why FileSure](https://careers.filesure.in/#why)
- [Write to us](mailto:careers@filesure.in)

FileSure

- [filesure.in](https://www.filesure.in/)
- [About](https://www.filesure.in/about)
- [Meet our team](https://www.filesure.in/team)

Legal

- [Hiring privacy](https://careers.filesure.in/privacy)
- [Terms](https://www.filesure.in/terms-and-conditions)

© 2026 FileSure India Private Limited. All rights reserved.CIN: U62013MH2023PTC411571

Message collapsed

### Claude responded: I'll build this with you, starting with the filings data and FileSure's own site, so the problems we find and the design are both based on the real thing.

I’ll build this with you, starting with the filings data and FileSure’s own site, so the problems we find and the design are both based on the real thing.

Used 2 tools, ran a command

Claude’s response was interrupted.

### Sanjay said: first explain what the project is

first explain what the project is

### Claude responded: This is a hiring test from FileSure, a site that makes the official records of Indian companies easy to look up.

This is a hiring test from FileSure, a site that makes the official records of Indian companies easy to look up. You get one made-up company’s filings and turn them into a web page that a business owner can understand in about a minute.

**The company**

The data covers Tarangini Packaging Private Limited, from 2016 to 2025. In short: it starts small with a loss, grows, raises ₹45 lakh, takes a ₹1.2 crore loan, and has a bad 2019-20. A director is replaced, then it grows to about ₹11.2 crore in revenue.

**The real test: problems hidden in the data**

They planted mistakes and will check which ones you found. I’ve read the file, and these stand out:

1. **Mixed units:** amounts are in rupees, lakhs and crores, so they can’t be compared until converted.
2. **Duplicate:** the 2018-19 accounts appear twice, with the date written in two formats.
3. **Missing year:** there are no accounts for 2020-21.
4. **Two versions:** the 2021-22 accounts were filed, then revised.
5. **Impossible dates:** the loan is “repaid” in June 2019, but registered in January 2020.
6. **Likely wrong unit:** 2023-24 revenue is ₹8.91 lakh, between years of ₹6.38 crore and ₹11.25 crore. It was almost certainly meant to be crores.
7. **Smaller gaps:** annual returns are missing for most years, and some filings are out of date order.

The page shouldn’t fix these silently. It should tell the reader what was wrong and what you did about it.

**What you send by Sunday, 27 December, 11:59 pm**

| Item | Who does it |
| --- | --- |
| Live page | I can build it, and you publish it on a free host |
| Public GitHub repository | I can prepare the files, and you push them |
| Full, unedited AI chats as `.md` files | You export them, **including this chat** |
| Video, 10 minutes or less | You, with your face, voice and screen |

**How they judge it**

They look at whether the page works, its design on phone and laptop, how well you prompt, and whether you understand what you built. If you’re shortlisted, you’ll change the page live on a call, so I’d keep the code simple enough for you to explain.

They also read your prompts, so your own opinions and corrections matter. A good start is to tell me what you’d want a business owner to notice first, and whether you agree with how I read the 2023-24 figure.

Do you want me to start building, or go through the data problems in more detail first?

Hidden

Files hidden when shared

### Claude responded: All 10 tests pass, and the rules catch nine problems in the data.

You’ve attached the filings, so I’ll take that as the go-ahead to build. The file matches the copy I read earlier. First I’m checking FileSure’s visual style so the page fits on their site.

Updated tasks, ran 2 commands, loaded 2 skills, 1 failed

All 10 tests pass, and the rules catch nine problems in the data. Now the page itself.

Read 7 files, ran 3 commands

Both layouts hold up, so I’m sending the files.

Shared files

The page is built and working. `preview.html` lets you try it now, and `company-story.zip` is the project to put on GitHub. I tested it in Chrome at laptop and phone widths with your file and the empty, wrong, broken and very long test files. There were no errors, and all 11 automated tests pass.

**What’s on the page**

- **Story:** a one-line headline, a short summary, then what happened each year.
- **Chart:** revenue and profit by year. Switch from “Corrected” to “As filed” and 2023-24 drops from ₹8.91 crore to ₹8.91 lakh, which shows why the cleaning matters.
- **Problems:** nine, each marked “Fixed”, “Our reading” or “Left open”, with links to the original filing.

**Two judgement calls to check**

1. **2023-24 accounts:** they say lakhs, but I read them as crores because only that fits the years on either side.
2. **Loan repayment:** it’s dated June 2019, before the loan was registered. Its filing number falls between December 2022 and October 2023, so I placed it at June 2023 and marked the date as doubtful.

**What you need to do by Sunday, 11:59 pm**

1. Unzip the project, put it in a public GitHub repository and turn on GitHub Pages. Then open the live link on your own phone.
2. Export this whole chat with a browser extension and save it as `.md` in the `ai-chats` folder.
3. Record the video. `clean.js` has one function per problem, so it’s the easiest file to walk through.

**For the “AI got something wrong” part:** they want to see how you caught a mistake, and so far I’ve caught my own. Try to break the page and tell me what you find. One place to start: the headline compares a first year of under nine months with a full year. Is that fair?

They’ll also read your prompts, and so far there are few of your own in this chat. Tell me what you’d change about the design or wording, and I’ll work from that.

### Sanjay said: give me the plan and everything

give me the plan and everything

### Claude responded: You have until Sunday, 27 December, 11:59 pm, so about two days.

You have until Sunday, 27 December, 11:59 pm, so about two days. The page is built, which leaves review, publishing, the video and sending. Aim to send by Sunday afternoon so there’s time to fix a broken link.

### Tonight: review it (1 hour)

1. Open `preview.html` and read the page as a business owner would.
2. Check every number against `filings.json` yourself. This is where you may catch a real mistake.
3. Try to break it with the buttons under “Try another file”, and by editing a copy of the JSON.
4. Send me what you’d change, in your own words. They judge your prompts, and this is the weakest part so far.

Decide what you think about these:

- Is it fair for the headline to start from a first year of under nine months?
- Two years in a row are titled “Growing, with record profit”. Is that too repetitive?
- Do you agree with reading 2023-24 as crores, and with moving the loan repayment to June 2023?

### Saturday: publish it (45 minutes)

1. Create an empty **public** repository on GitHub called `company-story`.
2. Unzip the project and run this inside the folder:

```
git init -b main
git add .
git commit -m "A company's story, from its filings"
git remote add origin https://github.com/YOUR-USERNAME/company-story.git
git push -u origin main
```

3. On GitHub, go to **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. After a few minutes, open the link in a private window and on your phone.

### Saturday: learn the code (1 hour)

| File | How to explain it |
| --- | --- |
| `clean.js` | Raw filings go in; clean data and a list of problems come out |
| `story.js` | Turns that data into sentences |
| `app.js` | Loads the file and draws the page |

Know these three functions in `clean.js`:

- **`fixWrongUnit`**: suspects a year only if it’s 20 times bigger or smaller than the years on _both_ sides, so real growth isn’t “corrected”.
- **`checkLoans`**: uses the filing numbers on either side to work out the likely date.
- **`buildYears`**: uses the revised accounts and leaves missing years empty.

### Sunday morning: record the video (about 8 minutes)

Show your screen and face, and use your own words.

| Time | Show |
| --- | --- |
| 0:00–0:30 | Who you are and what the page does |
| 0:30–2:30 | The page on a laptop, then at phone width |
| 2:30–3:30 | One design decision, such as the “Corrected / As filed” switch |
| 3:30–6:00 | The three code files and one function in detail |
| 6:00–7:30 | Something the AI got wrong and how **you** caught it |
| 7:30–8:00 | What you’d improve next |

The mistake must be real, because they can compare it with your chats. If you find one tonight, tell me here so the fix is on record.

### Sunday afternoon: send it

1. **Finish all changes first**, then export this chat, and any other AI chats you used for this, as Markdown.
2. Check that your messages are there in full, put the files in `ai-chats`, and push again.
3. Create a share link for each chat too.
4. Upload the video and check that it opens without signing in.
5. Send the live page, repository, chats and video from the **Send your work** tab.

### If you’re shortlisted

You’ll change the page live for 30 minutes. Practise small changes such as:

- adding a profit margin row
- changing the 20 times limit
- adding a new filing type
- changing the main colour

**Start with tonight’s review:** what are the first two or three things you’d change?

### Sanjay said: i need a project plan in md

i need a project plan in md

### Claude responded: Your project plan is ready as PROJECT-PLAN.md.

Created a file, shared files

Your project plan is ready as `PROJECT-PLAN.md`. It covers the goal, the company’s story, all nine data problems, the page design, how the code is built, a day-by-day checklist, risks and what to send.

- **It’s written as of today:** finished work is ticked and the rest is spread over Friday to Sunday. If you add it to your repository, leave it that way, because your chats show the plan came after the build.
- **It isn’t in `company-story.zip`:** to include it, copy it into the project folder before you push.

Section 7 has three open questions about the page. Your answers are a good place to start tonight’s review, so which would you change?

### Sanjay said: give a demo json

give a demo json

### Claude responded: The demo file exposed a real bug.

I’ll make a second made-up company in the same format, with different problems planted in it, and run it through the page’s code to check the result.

Created a file, ran a command, read a file

The demo file exposed a real bug. When a wrong unit makes a year 100 times too _big_, the “Corrected” chart is still sized for the wrong number, so every bar goes flat. I’m fixing that now.

Ran a command, read a file, shared files

Your demo file is `demo-filings.json`: a second made-up company, Neelkamal Demo Foods, in the same format as FileSure’s file. To try it, open `preview.html`, scroll to **Try another file**, press **Open a file** and choose it.

I planted these problems, and the page finds all of them:

| Problem | Where |
| --- | --- |
| Wrong unit: 132.6 crores that should be lakhs | 2019-20 accounts |
| Same accounts listed twice, with the date in two formats | 2018-19 accounts |
| No accounts | 2021-22 |
| Accounts filed, then revised | 2022-23 |
| Amounts in rupees, lakhs and crores | Several years |
| Annual returns missing | 4 of 7 years |

**It also exposed a real bug, now fixed.** FileSure’s file has a year that is 100 times too _small_, but this one has a year 100 times too _big_. I had made both chart views share one scale, so the wrong figure flattened every bar in the “Corrected” view. Each view now has its own scale.

**Use the new `company-story.zip` and `preview.html`**, because the earlier copies still have the bug. The demo file isn’t in the zip, and `filings.json` should stay as the page’s main data.

**For your video:** this is a true example of the AI getting something wrong, and your request for a demo file brought it to light. I spotted it in a screenshot, though, so say it that way. A mistake you catch yourself would be stronger. To look for one, change a value in the demo file, such as a date, a unit or a name, and see if the page still makes sense.

### Sanjay said: https://sanjaygowda23.github.io/filesure-company-story/\#top

Hidden

Files hidden when shared

[https://sanjaygowda23.github.io/filesure-company-story/#top](https://sanjaygowda23.github.io/filesure-company-story/#top)

### Claude responded: Your redesign looks good, and the live link opens without signing in.

You’ve got a redesigned version live, and your first screenshot shows the same flat-bar bug in it. I’ll look at the live page and its code to find the exact fix.

Ran 4 commands, read 2 files, and 2 more steps

Your redesign looks good, and the live link opens without signing in. Your first screenshot shows a real bug: the live site still has the old chart code, so the “Corrected” bars go flat with the demo file.

I fixed it in a copy of your own repository, so your design stays. **The live site won’t change until you replace these three files and push:**

| File | What changed |
| --- | --- |
| `app.js` | “Corrected” and “As filed” each get their own scale, so the bars show properly |
| `styles.css` | The top bar is now solid, because page text was showing through it. “Try a file” no longer fades out on a laptop. |
| `index.html` | `?v=5` is now `?v=6`, so browsers load the new files |

I tested it with FileSure’s data, your demo file and all four test examples, from phone to laptop width. There were no errors, and all 12 of your tests pass.

Run this in your project folder after replacing the files:

```
git add app.js styles.css index.html
git commit -m "Fix flat bars: give each chart view its own scale"
git push
```

Wait a few minutes, reload the live page and open the demo file again.

**Before you send it**

1. **Your `ai-chats` folder has no chats yet**, only its README. FileSure won’t review the project without them.
2. **Include every AI chat.** Your commits credit Claude for the redesign, but that work isn’t in this chat. Export that conversation too.
3. **Fix the chart key.** Some years have green dots, but the key under the chart shows only orange and purple. Explain all three colours, or use one colour for every dot.

The chart key is a good one to fix yourself, as practice for the live round. Search for `flag-key` in `app.js` and `styles.css` to find it.

### Sanjay said: i also had conversation in this chat write give me the chats

i also had conversation in this chat write give me the chats

### Claude responded: Yes, this chat counts and has to be included.

Searched the web

Yes, this chat counts and has to be included. But **I shouldn’t write it out for you**. FileSure’s brief says not to ask the AI for that, because it’s a rewrite and not the real chat. You need to export it yourself, which only takes a few minutes.

**1\. This chat**

1. Open it in Chrome on your computer and scroll to the top, so all of it loads.
2. Use a chat-export browser extension that saves Claude chats as Markdown. FileSure recommends this method. Check what access it asks for before you install it.
3. Name the file `01-claude-build.md`.
4. Click **Share** at the top right and create a public link. The link freezes the chat at that point, so later messages don’t show until you update it. Do this last. [support.claude.com](https://support.claude.com/en/articles/16762437-public-links-for-shared-chats)

**2\. The chat where you did the redesign**

- **If it was in Claude Code:** open that session and type `/export 02-redesign.md`. Giving a filename writes the chat straight to that file. The content is plain text, which is fine inside a `.md` file. [code.claude.com](https://code.claude.com/docs/en/sessions)
- **If it was another Claude.ai or ChatGPT chat:** export it the same way as this one.

**3\. Check each file**

- Your first message is there: the pasted FileSure brief.
- Every message you sent is there in full.
- Your last message is there.
- It has no passwords or private details, because the repository is public. If you find any, tell FileSure what you removed, since they asked for unedited chats.

**4\. Add them to GitHub**

Put the files in your `ai-chats` folder, then run:

```
git add ai-chats
git commit -m "Add full AI chat exports"
git push
```

Export only after you’ve made your last change, or the newest messages will be missing. If you attach the exported files here, I can check that nothing is missing or cut off, without changing them.

Which tool did you use for the redesign?

### Sanjay said: 2.

2. Audit the design of your FileSure Company Story website.
3. Understand the actual FileSure take-home assignment.
4. Check the official FileSure website's design, hierarchy and overall structure.
5. Visit the official website: [https://www.filesure.in/](https://www.filesure.in/)
6. Provide the fixes recommended for your website.

this is the chat history from another ai

### Claude responded: Thanks, but this isn't the chat itself.

Thanks, but this isn’t the chat itself. It’s a short list of what was asked, it starts at number 2, and none of the AI’s replies are there. It reads like a summary, and FileSure asks for the **full, unedited** conversation, so don’t submit this list as that chat.

**To get the real one**

1. Open the other AI and find that conversation in its history.
2. Export the whole chat as Markdown with the same browser extension, if it supports that AI. If it was in Claude Code, use `/export 02-redesign.md`.
3. Create a share link for it too, if that AI offers one.
4. Check that your first message, your last message and all the AI’s replies are there.
5. Put the file in `ai-chats` next to the export of this chat.

If you used more than one other AI, or several chats, export each one.

**If you can’t find it or it was deleted**, don’t recreate it. Tell FileSure plainly which chat is missing and what you used it for. Your GitHub commits already show the redesign, so a gap with no explanation would look worse than an honest note. You can ask them by replying to the project email.

I took this list as history, not as a new request, so I haven’t started an audit. If you want one, I can compare your live site with filesure.in and the brief, then give you a short list of fixes in order of importance.

Which AI was it, and can you still open that chat?

### Sanjay said: list all the prompts i have added in this chat

list all the prompts i have added in this chat

### Claude responded: You've sent 10 messages in this chat, counting this one.

You’ve sent 10 messages in this chat, counting this one. Your typed words are copied exactly; the long paste and attachments are described in brackets. Times are India time.

| # | When | Your prompt |
| --- | --- | --- |
| 1 | Fri 25 Dec, 12:00 am | \[Pasted the full FileSure take-home project page, with no message of your own\] |
| 2 | 12:01 am | “first explain what the project is” |
| 3 | 12:01 am | \[Attached `filings.json`, with no message\] |
| 4 | 8:24 pm | “give me the plan and everything” |
| 5 | 8:26 pm | “i need a project plan in md” |
| 6 | 9:21 pm | “give a demo json” |
| 7 | 9:23 pm | “ [https://sanjaygowda23.github.io/filesure-company-story/#top](https://sanjaygowda23.github.io/filesure-company-story/#top)” \[with two screenshots: the flat chart and the problems section\] |
| 8 | 9:24 pm | “i also had conversation in this chat write give me the chats” |
| 9 | 9:27 pm | “2\. Audit the design of your FileSure Company Story website.<br>3\. Understand the actual FileSure take-home assignment.<br>4\. Check the official FileSure website’s design, hierarchy and overall structure.<br>5\. Visit the official website: [https://www.filesure.in/](https://www.filesure.in/)<br>6\. Provide the fixes recommended for your website.<br>this is the chat history from another ai” |
| 10 | 11:58 pm | “list all the prompts i have added in this chat” |

You also stopped my first reply partway through, just before prompt 2.

**Use this list only to check your export.** It can’t replace the exported chat, because FileSure wants the whole conversation, including my replies.

**Your prompts are still the weak spot.** They’re short, and none says what you think of the design or disagrees with a decision. FileSure looks for “steering the AI when it goes wrong”. You have two days left, so use them for real feedback. For example, you could tell me:

- whether you agree with reading 2023-24 as crores, and why
- what confused you, or someone you showed the page to
- one thing in the redesign you’d change, and what you’d want instead

What’s the first thing you’d change on the live page?

### Sanjay said: from this prompt add only essential prompts which can bee added for the assignment

from this prompt add only essential prompts which can bee added for the assignment

### Claude responded: These are the prompts that shaped the project, copied exactly, with pastes and attachments in brackets:

These are the prompts that shaped the project, copied exactly, with pastes and attachments in brackets:

| # | Prompt | What it led to |
| --- | --- | --- |
| 1 | \[Pasted the full FileSure project brief\] | The task and its requirements |
| 2 | “first explain what the project is” | An explanation of the task and a first list of data problems |
| 3 | \[Attached `filings.json`\] | The cleaning rules, the page and its tests |
| 5 | “i need a project plan in md” | `PROJECT-PLAN.md` |
| 6 | “give a demo json” | A second test company, which exposed the flat-bar bug |
| 7 | “ [https://sanjaygowda23.github.io/filesure-company-story/#top](https://sanjaygowda23.github.io/filesure-company-story/#top)” \[with two screenshots\] | The same bug found in the live redesign, and a fix for it |

I left out 4, 8, 9 and 10, because they were about planning the work and exporting the chats, not the page itself.

**Don’t submit only these.** FileSure asks for every conversation in full and unedited, so sending a selection could look like you’re hiding the rest. The prompts I left out do you no harm.

You can use this list as a **guide** alongside the full export. Put this in `ai-chats/README.md`:

markdown

```markdown
# AI chats

The full, unedited chats are in this folder.

- `01-claude-build.md`: understanding the brief, cleaning the data, building the page, the demo file and the chart fix
- `02-redesign.md`: the redesign of the page

Key prompts in `01-claude-build.md`:

1. Pasted the project brief
2. "first explain what the project is"
3. Attached `filings.json`, which started the build
4. "i need a project plan in md"
5. "give a demo json", which exposed the flat-bar chart bug
6. Sent the live link and two screenshots, which led to the chart fix
```

Add it only once both export files are in the folder, and change the names if yours are different. If you can’t recover the redesign chat, replace that line with a plain note saying so.

Hidden

Files hidden when shared

### Sanjay said: also filter it out

also filter it out

### Claude responded: I filtered your redesign chat too.

I filtered your redesign chat too. These prompts are **much stronger** than the ones in this chat: you rejected a design, explained why, and asked the AI to judge advice before using it.

**Essential prompts, copied exactly**

| # | Prompt | Why it matters |
| --- | --- | --- |
| 1 | “go though my plan and project and all and make a very high solution first for the problem<br>check filings .json one more time i have added” \[with the FileSure brief\] | Gives context and asks for the data to be rechecked |
| 2 | “the ui-ux looks outdated first audit it and how the design should be made for the particular task research and what changes looks good audit it and make a ui ux attractive and user friendly” | Asks for an audit before changes |
| 3 | “the design u have made is not upto the mark and didnt meet the expectation…” \[then seven points on users, data and presentation\] | **Your best one:** you didn’t accept the first answer |
| 4 | \[Pasted an eight-part fix plan\] “go through given instructions and also check the instructions are good to go or not which is a good lead or a bad or stay in current design” | Questions advice instead of following it |
| 5 | “yes make those three changes and push it” | Your decision |
| 6 | “there are 9 problem so i scroll litlle if a pages has more than that what is the solution” | A real problem you noticed by using the page |

I left out “yes push it and turn on pages”, which is only a publishing step. The first line of your file is text from `ai-chats/README.md`, not a prompt.

**Two things to sort out**

1. **There may be a third chat.** The fix plan in prompt 4 reads like another AI wrote it, and it matches the list you sent me earlier. If so, export that chat too.
2. **This file has only your side.** Don’t submit it as the chat, because the AI’s replies are missing. Export the full conversation.

**Updated `ai-chats/README.md`**

markdown

```markdown
# AI chats

The full, unedited chats are in this folder.

- `01-claude-build.md`: the brief, data cleaning, first page, demo file and chart fix
- `02-redesign.md`: the redesign, publishing and design feedback
- `03-design-audit.md`: the fix plan I asked the redesign AI to check

Good places to start in `02-redesign.md`:

- "the design u have made is not upto the mark": I rejected a design and explained what it needed
- "check the instructions are good to go or not": I had a second AI's advice checked before using it
- "there are 9 problem so i scroll litlle": I found a problem by using the page
```

Remove the `03` line if there was no third chat.

**For your video,** prompts 3 and 6 are your own catches, so either is a stronger example than the chart bug I spotted. Show the page before and after, and say what you noticed.

[Ask Claude your own question](https://claude.ai/login?from=logout&reauth=1&returnTo=%2Fnew%3F)

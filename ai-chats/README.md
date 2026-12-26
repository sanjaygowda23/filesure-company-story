Full, unedited AI chat exports for this project go in this folder, as Markdown (.md).

**Note:** skills and connectors were already connected and used in Claude Code: the design-taste-frontend skill and the Firecrawl connector.

## Claude Code

Full chat: [claude-code-chat.md](claude-code-chat.md)


go though my plan and project and all and make a very high solution first for the problem

check filings .json one more time i have added

A company’s story
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Sunday, 27 December at 11:59 pm India time.

The task: tell a company’s story
Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

Show what happened to the company, year by year
Show how revenue and profit changed
Find the problems hidden in the data, and tell the reader how you handled them
Make it work as well on a phone as on a laptop
Download the filings (JSON)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.
Without the AI chats and the video, the project is not reviewed.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We know every problem we put in the data. We’ll check which ones you found.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
this is the assignment

yes push it and turn on pages

the ui-ux looks outdated first audit it and how the design should be made for the particular task research and what changes looks good audit it and make a ui ux attractive and user friendly

the design u have made is not upto the mark and didnt meet the expectation
go through what the product/project is
what category is it
what data avaialable
how can it is can be prenetated user friendly
and looks eye catching
can be notable or catch the data easily findings
modern design
and also should be expeected or same as teh given assignment

Here are the fixes I recommend for your existing **FileSure – A Company's Story** project. The goal is to align it with the official FileSure product while making your assignment more impressive.

# **Fix plan for your website**

## **1. Fix the navigation**

**Current recommended change:** Avoid too many navigation items.

Use:

## **FILESURE**

Company Story

Overview

Financials

Timeline

Data quality

## **2. Fix the hero section**

Use a clear editorial headline.

FILESURE / COMPANY INTELLIGENCE

# **Every company has a story. Every filing tells a part of it.**

Understand a company's financial journey through its MCA filings. Discover growth, challenges and the numbers behind its decisions.

MCA filing based

Year-by-year analysis

## **3. Fix the section hierarchy**

This is the most important structural change.

| Priority | Section               | Required improvement                   |
| -------- | --------------------- | -------------------------------------- |
| 1        | Company overview      | Identity and latest financial position |
| 2        | Financial snapshot    | Revenue, profit, assets, liabilities   |
| 3        | Company story         | Year-by-year explanations              |
| 4        | Financial performance | Revenue and profit charts              |
| 5        | Data quality          | Detected problems and resolutions      |
| 6        | Filing history        | Source documents and filing details    |

## **4. Fix the financial dashboard**

Don't use cards simply to display numbers.

Each financial metric should have:

- Financial year.
- Actual value.
- Previous-year comparison.
- Percentage change.
- Source or calculation explanation.

For example, revenue and profit should be independently understandable.

## **5. Fix the data-quality section**

This is a major scoring opportunity.

Use three categories:

Issue

**Problems detected**

Duplicate filings, missing values, inconsistent periods and unusual financial figures.

Handled

**How the data was handled**

Explain whether the record was excluded, normalized, retained or flagged.

Limitation

**What remains uncertain**

Clearly disclose anything that cannot be reliably calculated.

Do not silently modify financial figures to make charts look consistent.

## **6. Fix the visual design**

| Element         | Recommended direction            |
| --------------- | -------------------------------- |
| Background      | White / warm neutral             |
| Primary text    | Dark charcoal                    |
| Secondary text  | Muted grey                       |
| Accent          | Restrained brand blue            |
| Positive values | Green                            |
| Negative values | Red                              |
| Cards           | Subtle borders, minimal shadows  |
| Charts          | Clean lines and readable labels  |
| Typography      | Strong headings, tabular numbers |
| Spacing         | Consistent 8px-based spacing     |

## **7. Fix mobile responsiveness**

Make sure:

- Navigation becomes a compact mobile menu.
- Financial cards use two columns or one column where necessary.
- Charts resize without clipping.
- Tables scroll horizontally.
- Timeline remains readable.
- Upload controls work on touchscreens.

## **8. Fix the edge cases**

These are explicitly part of the assignment, so don't treat them as optional.

| Scenario               | Expected behaviour              |
| ---------------------- | ------------------------------- |
| Empty JSON             | Friendly empty state            |
| Invalid JSON           | Clear parsing error             |
| Wrong file type        | Explain supported format        |
| Missing financial year | Show missing-data indicator     |
| Duplicate records      | Explain deduplication           |
| 41 years               | Handle long history efficiently |

go through given instructions and also check the instructions are good to go or not
which is a good lead or a bad or stay in current design

yes make those three changes and push it

there are 9 problem so i scroll litlle if a pages has more than that what is the solution

## Claude app

Full chat: [claude-app-chat.md](claude-app-chat.md)

Share link: https://claude.ai/share/9791064d-53a5-4cdc-b217-aab205440fe4

You've sent 10 messages in this chat, counting this one. Your typed words are copied exactly; the long paste and attachments are described in brackets. Times are India time.

# When Your prompt

1 Fri 25 Dec, 12:00 am [Pasted the full FileSure take-home project page, with no message of your own]
2 12:01 am "first explain what the project is"
3 12:01 am [Attached filings.json, with no message]
4 8:24 pm "give me the plan and everything"
5 8:26 pm "i need a project plan in md"
6 9:21 pm "give a demo json"
7 9:23 pm "https://sanjaygowda23.github.io/filesure-company-story/#top" [with two screenshots: the flat chart and the problems section]
8 9:24 pm "i also had conversation in this chat write give me the chats"
9 9:27 pm "2. Audit the design of your FileSure Company Story website. 3. Understand the actual FileSure take-home assignment. 4. Check the official FileSure website's design, hierarchy and overall structure. 5. Visit the official website: https://www.filesure.in/ 6. Provide the fixes recommended for your website.
this is the chat history from another ai"
10 11:58 pm "list all the prompts i have added in this chat

## ChatGPT

Full chat: [chatgpt-chat.md](chatgpt-chat.md)

Share link: https://chatgpt.com/share/6b2fd2bb-48ac-83ec-9909-2ab7666e6a0a

# Rakhi Renewal Portal

A tiny, personal web app for telling someone close to you why they matter, dressed up as a ridiculous "annual contract renewal" you send them to open on their phone.

It started as a Rakshabandhan (the Indian festival celebrating sibling-like bonds) gift, but the concept isn't festival-specific: it's a cute, personalized, interactive way to make someone feel seen, built for one relationship at a time rather than as a generic e-card.

No two people who open it see the same thing. Each recipient gets their own name-gated link, their own in-jokes, their own language, and their own "award."

## The idea

Instead of a text or a card, the recipient gets a link to a small guided experience:

1. **Name + passcode gate**: they type their first name and a private passcode to unlock their version. Typos are tolerated (a fuzzy-match nudges them if they're close), and rows can represent two people at once (e.g. a joint award): either name, both names together, or a partial match all work.
2. **Breaking News**: a mock "award nomination" slide announces what they've been nominated for, in a custom category picked just for them.
3. **Guess the reason**: they guess *why* they think they won, and an AI in-character "judge" reacts to the guess before revealing anything.
4. **The memory reveal**: the real reason, a specific, personal memory only the two of you would know.
5. **Contract renewal**: a tongue-in-cheek "contract" listing the terms of the relationship (fully customizable per person, with sensible defaults), which they "Sign & Renew."
6. **Survey**: a short, lighthearted feedback exchange: a note back to the sender, a rating on the "how awesome am I" scale, and "what could I work on," which gets a real-time AI-generated, in-character reply back before they can finish.
7. **Certificate**: a closing "award certificate" slide with their name, their custom award title, and the year.

Everything above the passcode gate is served in the recipient's preferred language (currently English and Gujarati, colloquial rather than formal or literary), switched automatically based on who they are.

## Fun interactive touches

The whole thing is built to feel like a toy, not a form:

- **Swipe to navigate**: on mobile, each step responds to a left/right swipe like flipping through cards, on top of the regular tap-to-continue buttons.
- **Dodge-the-cursor buttons**: the "No, I don't remember" and "Reject & Negotiate" options sit in a little runway alongside their "correct" counterpart, and hop away the moment your cursor gets close, so there's really only one honest answer. The more you chase it, the bigger and more confident the "right" button gets.
- **The awesome-o-meter**: the 1 to 10 "how awesome am I" rating is a full-width slider styled to look like a mood gauge rather than a plain form input, so rating someone feels more like a game than a survey.
- **Live, in-character AI reactions**: the guess-judging and feedback-reply moments aren't canned text, they're generated per response, in the sender's own voice and tone, in real time.
- **A paper-cutout, sticker-collage visual style** throughout: hand-placed stars, blobs, and a rakhi thread motif instead of a generic template look.

## What makes each one personal

There's no admin panel and no database to manage, the entire "content" side of the app is a Google Sheet. One row per person (or per pair of people), with columns for their passcode, category/award title, the specific memory, a custom contract, a tone description for the AI to write in, and their language. Add a row, get a new personalized link. If the sheet isn't configured, the app falls back to a self-contained demo person so it's runnable and testable with zero setup.

Responses (the note, the rating, the feedback) get appended back to a second tab in the same sheet, so the sender can read them later without building any kind of dashboard.

## Tech stack

- **Next.js (App Router) + React**: single-page, step-based flow (`app/page.js`) with a handful of API routes for anything that needs a server (secrets, sheet access, AI calls)
- **Tailwind CSS**: hand-built playful/paper-cutout visual style, mobile-first, swipe-to-navigate between steps
- **Google Sheets API** (`googleapis`, service account auth): acts as the CMS and lightweight database, no other datastore
- **Gemini API**: generates the in-character "judge the guess" and "reply to feedback" lines at request time, with tone/voice and language passed in as instructions per person. If no API key is configured, it degrades gracefully to a static fallback line instead of breaking the flow

## Project structure

```
app/
  page.js              the entire step-by-step experience (client component)
  translations.js      per-language UI copy
  rakhi-data.js         demo fallback person, contract term defaults, banned-topic filtering for the survey
  api/
    check-name/        name lookup + fuzzy-match gate, before the passcode
    lookup/             name + passcode -> that person's personalized content
    agent/              Gemini-backed "judge the guess" / "feedback reply" endpoints
    submit/              appends the recipient's survey answers back to the sheet
lib/
  sheets.js             Google Sheets client + column-name lookup helper
  match.js               name matching/fuzzy-typo logic, incl. combined-name handling
  gemini.js              minimal Gemini REST wrapper
```

## Running it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without any environment variables set, it runs fully in **demo mode**: one built-in sample person, no external calls, so you can try the whole flow immediately.

To personalize it for real people, copy `.env.local.example` to `.env.local` and fill in:

- `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`: a Google Sheet shared with a service account, used as the content source and response log
- `GEMINI_API_KEY` (optional): enables the live AI-generated reactions, free tier key from [aistudio.google.com](https://aistudio.google.com/apikey)

No real names, passcodes, memories, or messages live in this repository, they only ever live in the private Google Sheet referenced by your own `.env.local`, which is gitignored.

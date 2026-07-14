# Stanes Reunion — Memory Game

A playful web app for collecting anonymous school memories and achievements for the reunion guessing game. Built with **Next.js** and deployable on **Vercel**.

## What it does

1. Classmates visit the site and submit a story (name + category + story text).
2. Each submission is saved to a **Google Sheet** with a timestamp.
3. At the reunion dinner, you project stories from the sheet and the batch guesses who wrote each one.

## Local development

```bash
npm install
cp .env.example .env.local
# Fill in your Google Sheets credentials (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Google Sheets setup (data capture)

Submissions are stored via the **Google Sheets API** using a service account.

### Step 1 — Create a Google Sheet

1. Create a new Google Sheet (e.g. "Stanes Reunion Memory Game").
2. Rename the first tab to `Submissions` (or set `GOOGLE_SHEET_TAB` to your tab name).
3. Copy the Sheet ID from the URL:  
   `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`

### Step 2 — Create a service account

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project (or use an existing one).
3. Enable the **Google Sheets API**.
4. Go to **IAM & Admin → Service Accounts** and create a service account.
5. Create a JSON key and download it.

### Step 3 — Share the sheet with the service account

1. Open the JSON key file and copy the `client_email` (e.g. `...@....iam.gserviceaccount.com`).
2. Share your Google Sheet with that email as **Editor**.

### Step 4 — Environment variables

Create `.env.local` (local) or add these in **Vercel → Project Settings → Environment Variables**:

| Variable | Description |
|----------|-------------|
| `GOOGLE_SHEET_ID` | Spreadsheet ID from the URL |
| `GOOGLE_SHEET_TAB` | Tab name (default: `Submissions`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `client_email` from the JSON key |
| `GOOGLE_PRIVATE_KEY` | `private_key` from the JSON key (keep `\n` line breaks) |

Each row saved to the sheet:

| Timestamp | Name | Category | Story |
|-----------|------|----------|-------|

Headers are written automatically on first submission if the sheet is empty.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Add the four environment variables above.
4. Deploy — Vercel detects Next.js automatically.

For `GOOGLE_PRIVATE_KEY` on Vercel, paste the full private key including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`, with literal `\n` for newlines.

## Product flow (implemented)

- **Name** — required; subtext explains anonymity until reunion dinner
- **Story type** — dropdown: school memory OR achievement/trivia
- **Story** — required textarea, 800 character limit; third-person / "I" tips
- **Submit** — fun success screen with option to submit another entry
- **Data** — appended to Google Sheet on each successful submit

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Google Sheets API (`googleapis`)

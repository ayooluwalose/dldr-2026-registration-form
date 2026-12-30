# DLDR 2026 Registration Form — DLCF Ota Region

A responsive, lightweight web registration form built for the **Deeper Life Global December Retreat (DLDR 2026) — DLCF Ota Region**, backed by a serverless **Google Sheets + Google Apps Script** pipeline.

## Features
- **Responsive Design:** Mobile-first HTML/CSS layout with quick-select retreat date pills and an event flyer header.
- **Instant Confirmation Receipt:** Generates a unique `DLDR26-XXXX` reference code and registration summary right after submission.
- **Serverless Google Sheets Backend (`Code.gs`):** Automatically creates the `Registrations` sheet, preserves leading zeros on Nigerian phone/WhatsApp numbers, and handles concurrent submissions safely with `LockService`.
- **Automatic Daily Headcount:** Generates a `Daily Count` tab powered by Google Sheets `QUERY` to track registrations per day.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Google Apps Script (`Code.gs`) + Google Sheets
- **Hosting:** Static web hosting (Netlify / GitHub Pages)

## Setup Instructions
1. Create a new Google Sheet and open **Extensions → Apps Script**.
2. Paste the contents of `Code.gs`, save, and click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
3. Copy the generated Web App URL and paste it into `SUBMISSION_URL` inside `index.html`.
4. Open `index.html` locally or deploy the folder to GitHub Pages / Netlify.
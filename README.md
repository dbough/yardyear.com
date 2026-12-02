# yardyear.com

Landing page and waitlist for Yard Year, a year-round lawn care plan built from your yard. The app itself lives in [dbough/yardyear](https://github.com/dbough/yardyear).

Next.js (App Router), deployed on Vercel. Waitlist signups go to Formspree.

## What's here

- `app/page.tsx`: the landing page
- `app/privacy/page.tsx`: privacy policy for the waitlist
- `components/WaitlistForm.tsx`: the signup form (email, ZIP, optional grass type, hidden spam trap)
- `components/YearWheel.tsx`: the year wheel graphic
- `lib/waitlist.ts`: grass options, validation, Florida ZIP check, Formspree endpoint

Each signup sends `email`, `zip`, `grass`, `florida` (yes/no, from ZIPs 32004 to 34997), and `source` (`hero` or `footer`). The email subject includes the ZIP and "(Florida)" when it applies, so Florida signups are easy to spot. `_gotcha` is Formspree's spam trap.

## Run it

```bash
npm install
npm run dev
```

No environment variables needed.

## Deploy

Import the repo in Vercel and deploy (defaults are fine). Then add `yardyear.com` under Project Settings > Domains and point your DNS at Vercel.

In Formspree, add `yardyear.com` (and your Vercel preview domain if you want to test there) to the form's allowed domains.

## Before launch

- Make sure `hello@yardyear.com` (used on the privacy page) receives mail, or change it in `app/privacy/page.tsx`.
- Read the privacy page and FAQ wording; they say the beta is free and emails aren't sold.

## Exporting the list

Formspree dashboard > the form > Submissions > Export (CSV).

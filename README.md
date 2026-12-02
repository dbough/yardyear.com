# yardyear.com

One-page waitlist site for Yard Year. Visitors enter their email and ZIP, and Formspree emails each signup to Dan. The app lives in [dbough/yardyear](https://github.com/dbough/yardyear).

## Files

- `index.html`: the whole site (page, styles and form script)
- `CNAME`: the custom domain, yardyear.com
- `.github/workflows/pages.yml`: deploys the site to GitHub Pages

## Hosting (GitHub Pages via GitHub Actions)

Every push to `main` runs the workflow, which publishes `index.html` and `CNAME`. You can also run it by hand from the Actions tab.

One-time setup:

1. Repo Settings > Pages: under Build and deployment, set Source to **GitHub Actions**.
2. Same page, Custom domain: enter `yardyear.com` and save. (With Actions deploys, this setting is what GitHub uses; the CNAME file is kept as a record.) Turn on Enforce HTTPS once the certificate is ready.
3. DNS: point `yardyear.com` at GitHub Pages (A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a `www` CNAME to `dbough.github.io`).
4. Formspree: add `yardyear.com` to the form's allowed domains.

## Form

Posts to `https://formspree.io/f/xoedgodj` with `email` and `zip`. The email subject is "Yard Year waitlist: ZIP". `_gotcha` is Formspree's spam trap. Without JavaScript the form still posts and Formspree shows its own thank-you page.

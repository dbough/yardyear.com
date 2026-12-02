# yardyear.com

One-page waitlist site for Yard Year. Visitors enter their email and ZIP, and Formspree emails each signup to Dan. The app lives in [dbough/yardyear](https://github.com/dbough/yardyear).

## Files

- `index.html`: the whole site (page, styles and form script)
- `CNAME`: tells GitHub Pages to serve the site at yardyear.com

## Hosting (GitHub Pages)

1. Repo Settings > Pages: source "Deploy from a branch," branch `main`, folder `/ (root)`.
2. Custom domain: `yardyear.com` (the CNAME file sets this), then turn on Enforce HTTPS once the certificate is ready.
3. DNS: point `yardyear.com` at GitHub Pages (A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a `www` CNAME to `dbough.github.io`).
4. Formspree: add `yardyear.com` to the form's allowed domains.

## Form

Posts to `https://formspree.io/f/xoedgodj` with `email` and `zip`. The email subject is "Yard Year waitlist: ZIP". `_gotcha` is Formspree's spam trap. Without JavaScript the form still posts and Formspree shows its own thank-you page.

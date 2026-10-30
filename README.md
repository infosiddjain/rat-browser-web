# Rat Browser website

Marketing site for the Rat Browser app, built with Next.js (App Router).

| Page | Route | File |
| --- | --- | --- |
| Home | `/` | `app/page.tsx` |
| Privacy policy | `/privacy` | `app/privacy/page.tsx` |
| Contact | `/contact` | `app/contact/page.tsx` |

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Before going live

Edit `lib/site.ts`:

- `SITE_URL`: your website address (used for link previews).
- `SUPPORT_EMAIL`: used by the contact form and every email link.
- `PLAY_STORE_URL`: the "Get it on Google Play" buttons (uses the app's package name).

The privacy text in `lib/site.ts` is a copy of the in-app policy
(`RatBrowserApp/src/screens/PrivacyScreen.tsx`). Keep the two in sync.

The contact form has no server: it opens the visitor's email app with the
message filled in.

## Deploy

Any Next.js host works (for example Vercel: import the repo, no settings
needed). Use `https://<your-domain>/privacy` as the privacy policy URL in
Google Play Console.

## Assets

- Font: Poppins (`app/fonts/`), the same font as the app.
- `app/icon.svg`: site icon (the app logo).
- `app/opengraph-image.png`: link preview image (the Play Store feature graphic).
- `public/screens/`: app screenshots.

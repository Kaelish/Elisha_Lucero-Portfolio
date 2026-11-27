# Elisha Lucero — Portfolio

A responsive, single-page React portfolio built with Vite. All portfolio sections live on one page; the project case studies open in an accessible modal rather than navigating to another route.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. The downloadable resume at `public/resume.pdf` is generated from the confirmed portfolio details with `npm run generate:resume`.

## Personalize

- Replace the platform homepage URLs in `src/data/portfolio.js` with personal GitHub and LinkedIn profile URLs.
- Replace `public/images/profile-placeholder.svg` with a profile photo and update its `<img>` alternative text in `src/App.jsx`.
- Replace the illustrated project previews in `public/images/` with project screenshots.
- Edit the resume source in `scripts/generate-resume.mjs`, then run `npm run generate:resume`.

The contact form validates the entered details and prepares an email draft in the visitor's email app. It does not send or store messages.

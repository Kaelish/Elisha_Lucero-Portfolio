# Elisha Lucero — Portfolio

A responsive, single-page React portfolio built with Vite. All portfolio sections live on one page; the project case studies open in an accessible modal rather than navigating to another route.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. The downloadable resume at `public/resume.pdf` is Elisha's supplied CV.

## Personalize

- Update the GitHub and LinkedIn profile URLs in `src/data/portfolio.js`.
- Replace `public/images/Formal-Picture.jpg` with a profile photo and update its `<img>` alternative text in `src/App.jsx`.
- Replace the project screenshots in `public/images/` with updated images when needed.
- Replace `public/resume.pdf` with an updated CV when needed.

The contact form opens a prefilled email draft addressed to Elisha. Visitors review and send it from their own email app; the site does not send or store messages. The repositories section loads public repositories from the GitHub API for the configured username. Contact details and project access links are maintained in `src/data/portfolio.js`.

# Syed Arfath Ahmed — Portfolio

Personal portfolio website built with **Angular 21** (standalone components, signals, zoneless).
Dark navy / teal glassmorphism design with typing animation, scroll-reveal, count-up stats,
animated skill bars, responsive mobile menu and SEO meta tags.

## Edit content

All text lives in one file: [`src/app/data/profile.ts`](src/app/data/profile.ts)
(experience, skills & percentages, awards, certifications, education, links).
Set `github` to your GitHub URL to show the GitHub icon. Replace `public/resume.pdf` to update the resume.

The hero cycles through `typedRoles` in `profile.ts`. It shows the first role without typing
for visitors who prefer reduced motion, and the heading has a stable label for screen readers.

## Run locally

```bash
npm install
npm start          # http://localhost:4200
```

## Build for production

```bash
npm run build      # output: dist/portfolio/browser
```

The output is a fully static site — upload the contents of `dist/portfolio/browser` to any static host.

## Hosting options

| Host | Steps |
| --- | --- |
| **Netlify** (easiest) | Drag & drop `dist/portfolio/browser` onto https://app.netlify.com/drop |
| **Vercel** (live: https://arfath-portfolio-beta.vercel.app) | `npx vercel --prod` — build settings are in `vercel.json` |
| **GitHub Pages** | `npx ng deploy` after `ng add angular-cli-ghpages`, or build with `npm run build -- --base-href /<repo-name>/` and publish the folder |
| **Azure Static Web Apps** | `npx @azure/static-web-apps-cli deploy dist/portfolio/browser --env production` (or connect the GitHub repo in the Azure portal; app location `/`, output `dist/portfolio/browser`) |
| **Firebase Hosting** | `firebase init hosting` (public dir `dist/portfolio/browser`, SPA: yes) → `firebase deploy` |

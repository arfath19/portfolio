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

## Themes

The site has two themes: **Navy + Teal** (dark) and **Paper + Ink Blue** (light), switched with the
sun/moon button in the navbar. A visitor's choice is saved in the browser; until they choose, the site
follows their system light/dark setting.

- Colours for both themes are CSS variables at the top of [`src/styles.scss`](src/styles.scss)
  (`:root` for dark, `:root[data-theme='light']` for light). Use these variables in component styles
  instead of hard-coded colours, e.g. `rgba(var(--accent-rgb), 0.1)`.
- The switching logic is in [`src/app/shared/theme.service.ts`](src/app/shared/theme.service.ts).
- A small inline script in [`src/index.html`](src/index.html) applies the theme before the page paints,
  so light-mode visitors never see a flash of the dark theme. It also sets the browser `theme-color`; if
  you change the background colours, update them there and in `THEME_COLORS` in `theme.service.ts`.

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

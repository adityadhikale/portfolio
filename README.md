# Aditya Dhikale - Personal Portfolio

A fast, static personal portfolio built with [Astro](https://astro.build) to showcase my work across web development, fintech tools, reporting automation, and operations.

**Live site:** [https://adityadhikale.netlify.app/](https://adityadhikale.netlify.app/)

![Portfolio Preview](./src/assets/images/portfolio-preview.png)

## Features

- **Static and fast**: Pure Astro with no UI framework. The only JavaScript is a small script for the menu, experience tabs, copy button and scroll effects.
- **Responsive**: Layout adapts from phones to wide desktops.
- **Project showcase**: One featured project, four illustrated cards and a compact list, all driven from one data file.
- **Accessible**: Skip link, visible focus outlines, keyboard-operated tabs, a pause button for the moving background, readable without JavaScript, and `prefers-reduced-motion` is respected.
- **SEO ready**: Canonical URL, Open Graph and Twitter cards, JSON-LD (`WebSite`, `Person`, `BreadcrumbList`), `sitemap.xml`, and `robots.txt`.
- **Resume download**: Direct link to `public/resume.pdf`.

## Tech Stack

- **Astro**: Static site generator (`output: 'static'`)
- **Plain CSS**: Single stylesheet with design tokens in `src/styles/global.css`
- **Vanilla JS**: `public/motion.js` for the mobile menu, experience tabs, copy button, and animations
- **Fonts**: Urbanist and DM Mono, self-hosted through Fontsource
- **Netlify**: Hosting and deployment

## Getting Started

### Prerequisites

- Node.js 22.23.4 or later (required by Astro)
- npm 9.6.5 or later

### Install and run

```bash
git clone https://github.com/adityadhikale/portfolio.git
cd portfolio
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```
/public
  AD.svg             # Favicon
  resume.pdf         # Downloadable resume
  motion.js          # Menu, tabs, copy button, scroll effects
  robots.txt
  sitemap.xml
  _redirects
/src
  /assets/images     # Profile picture and social preview image
  /components        # Header, Footer, Icon, Routes, CareerFlow, ProjectArt, ProjectStory, ProjectLinks
  /data
    projects.js      # Single source of truth for the project list
    profile.js       # Links, experience, education, skills, certifications
  /layouts
    BaseLayout.astro # <head>, SEO tags, JSON-LD, fonts
  /pages
    index.astro      # The single-page site
  /styles
    global.css       # All styles
astro.config.mjs
netlify.toml
```

## Updating Content

**Add or edit a project:** edit `src/data/projects.js`. Each entry takes:

```js
{
  name: 'Project name',
  type: 'Short category label',
  description: 'One or two sentences.',
  stack: ['Next.js', 'Supabase'], // optional
  github: 'https://github.com/...', // optional
  demo: 'https://...',              // optional
  tier: 'card',                     // optional: 'featured' or 'card', otherwise the compact list
  login: true,                      // optional: labels the live link "login required"
  crest: true,                      // optional: labelled "CREST internship" instead of "Personal project"
  hidden: true,                     // optional: keeps the entry here but off the page
  story: { need: '', built: '', result: '' }, // optional: three short lines, best on wide cards
  art: 'parser',                    // drawing in ProjectArt.astro, needed when tier is set
}
```

Projects appear in the order listed, so put the most important first. Live and code links show up automatically when present.

**Change experience, education, skills, or links:** edit `src/data/profile.js`. The About and hero text is in `src/pages/index.astro`.

**Change colours:** edit the four colours at the top of `src/styles/global.css`.

**Social preview image:** replace `src/assets/images/portfolio-preview.png`.

## Deployment

The site is deployed on Netlify. `netlify.toml` runs `npm run build` and publishes `dist/`, so pushing to `main` triggers a new deploy.

## Contact

Aditya Dhikale - [adityadhikale2003@gmail.com](mailto:adityadhikale2003@gmail.com)

- GitHub: [github.com/adityadhikale](https://github.com/adityadhikale)
- LinkedIn: [linkedin.com/in/aditya-dhikale-674643288](https://www.linkedin.com/in/aditya-dhikale-674643288/)

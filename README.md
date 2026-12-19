# Ahmed Azaiez | Portfolio

Personal portfolio built with React and Vite. It covers my work on a multi-tenant ERP/SaaS platform for restaurants and canteens, industrial computer-vision internships, and personal projects in machine learning.

Design: a cobalt color-block hero with a `profile.json` card, oversized headings, filterable project cards, a dated experience timeline, and light and dark themes that follow the system setting with a manual toggle.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Edit the content

All text lives in [`src/data.js`](src/data.js): profile, contact links, projects, skills, experience, education, languages and certificates. The components only render what is in that file.

- To show a "View on GitHub" link on a project card, add a `repo` field to that project.
- The CV is served from `public/Ahmed_Azaiez_CV.pdf`. Replace the file to update the Download CV button, or remove the file and the button in `src/components/Hero.jsx`.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository with `main` as the default branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.

The site then appears at `https://<your-username>.github.io/<repo-name>/`. Name the repo `<your-username>.github.io` to serve it from `https://<your-username>.github.io/` instead.

## Structure

```
src/
  data.js            all site content
  App.jsx            page layout and theme toggle
  components/        Hero, Projects, Experience, Skills, Contact, Section
  styles.css         design tokens (light and dark) and layout
public/              favicon and CV
.github/workflows/   GitHub Pages deployment
```

## Stack

React 18, Vite 5, plain CSS.

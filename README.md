# Portfolio

Personal portfolio site built with React and Vite. It covers my work on Tablineo (a multi-tenant restaurant and canteen SaaS), side projects in computer vision and automation, skills, experience and education.

Design notes: a cool-toned technical look, a signal-trace motif in the header, and an experience timeline drawn as a PLC ladder (two rails, one rung per role). Light and dark themes follow the system setting, with a manual toggle.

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

All text lives in [`src/data.js`](src/data.js): profile, projects, skills, experience and education. The components only render what is in that file.

To show the Contact section, fill in `email`, `github` and `linkedin` in the `contact` object. Empty values stay hidden. To add a "View on GitHub" link to a project, add a `repo` field to it.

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
  components/        Hero, Projects, Skills, Experience, Contact, Section
  styles.css         design tokens (light and dark) and layout
public/favicon.svg
.github/workflows/deploy.yml
```

## Stack

React 18, Vite 5, plain CSS.

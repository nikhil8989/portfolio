# Nikhil Rathore — Developer Portfolio

Responsive portfolio built with **HTML5**, **CSS3**, **Tailwind CSS**, and **Vanilla JavaScript**, featuring all details from `Nikhil_Rathore_Flutter.pdf` and automated **GitHub Pages** deployment.

## Project Structure

- `index.html` — Semantic HTML5 structure, SEO/Open Graph metadata, Tailwind CSS config, and modal/drawer containers.
- `css/styles.css` — Custom CSS styles for radial hero glow, card hover states, scroll margin offsets, and scrollbars.
- `js/resume-data.js` — Centralized, frozen `RESUME_DATA` object containing profile, work experience, projects, skills, education, and contact links.
- `js/app.js` — Modular DOM renderer, expandable experience cards, project architecture modal, dark/light theme toggle, and mobile navigation drawer.
- `assets/resume/Nikhil_Rathore_Flutter.pdf` — Downloadable resume PDF.
- `.github/workflows/deploy.yml` — GitHub Actions workflow staging and deploying the static site to GitHub Pages.

## Local Preview

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

# Nikhil Rathore — Developer Portfolio

Responsive Flutter Web portfolio built from all resume details (`Nikhil_Rathore_Flutter.pdf`) with automated GitHub Pages deployment.

## Project Structure

- `lib/models/portfolio_models.dart` — Immutable typed models for profile, work experience, projects, skills, and education.
- `lib/data/resume_data.dart` — Centralized resume data (update `githubUrl`, `linkedinUrl`, or `email` here without touching UI widgets).
- `lib/theme/app_theme.dart` — Dark & light themes with `Space Grotesk`, `Inter`, and `JetBrains Mono` typography.
- `lib/widgets/` — Responsive navbar, mobile drawer, section headers, and project architecture modal.
- `lib/sections/` — Isolated Hero, Work Experience, Projects, Skills, Education, and Contact Footer sections.
- `web/resume/Nikhil_Rathore_Flutter.pdf` — Downloadable resume PDF.
- `.github/workflows/deploy.yml` — CI/CD pipeline running `flutter analyze`, `flutter test`, `flutter build web`, and GitHub Pages deployment.

## Local Development & Verification

```bash
flutter pub get
flutter analyze
flutter test
flutter run -d chrome
```

## Hosting on GitHub Pages

1. Create a GitHub repository (e.g. `portfolio` or `<username>.github.io`).
2. Add your remote and push the `main` branch:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` automatically analyzes, tests, builds, and deploys the live site.

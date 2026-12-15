# Dipanwita Thakur — Academic Website

Static, responsive academic portfolio for **https://dipanwitat.github.io/**. The redesigned site uses local CSS and a small dependency-free JavaScript file. No npm installation, Jekyll theme, or external script CDN is required.

## Preview locally

Extract the ZIP and open the `dipanwitat.github.io-redesigned` folder. Open `index.html` in your browser, or start a local server from that directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Replace your existing GitHub Pages website

1. Download and extract this repository archive.
2. Keep a backup of your current GitHub repository. If using a local Git clone, do not delete the hidden `.git` directory.
3. Copy **the contents inside** `dipanwitat.github.io-redesigned` (not the enclosing folder) into your existing `dipanwitat.github.io` repository. Accept replacements. Include hidden files and directories such as `.github` and `.nojekyll`.
4. Commit and push to the existing repository's `main` branch:

```bash
git add .
git commit -m "Redesign academic website"
git push origin main
```

5. If publishing through the included workflow, open Settings → Pages and select GitHub Actions as the publishing source. The workflow is in the existing workflow filename, so copying it replaces the previous Jekyll workflow rather than adding a second deployment.
6. Confirm the deployment in the repository's Actions tab. Visit https://dipanwitat.github.io/.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Site contents

- `index.html`: homepage, short expandable biography, research, honours, editorial roles and year-filtered news archive (2018–2026).
- `research.html`: all 53 original publication entries (including patent, journals, conference papers, chapters and poster presentations), with searchable list.
- `project.html`: all original project and thesis descriptions.
- `teaching.html`, `gfl.html`: teaching and Green Federated Learning course.
- `student.html`: original supervision records.
- `service.html`: existing academic service records, conference leadership, certifications, talks, awards, working groups and reviewing.
- `contact.html`: original academic contact information and affiliations.
- `css/custom.css`: shared site styling.
- `js/site.js`: news filtering, publication search and biography toggle.
- `images/`, `resume/`, `lib/`: original assets, original downloadable CV and local Bootstrap grid.

The public membership ID numbers were omitted from the redesigned service page. The original ORCID hyperlink target was retained, but its source displayed a different ORCID number; the link now uses a neutral label. Please verify that it is your correct profile. External profile links, credentials, dates and publications were retained from the supplied repository and prior CV/biography information and were not independently audited. Confirm the forthcoming book and current positions before uploading. The linked downloadable CV is the PDF included in your supplied ZIP.

## Editing content

To add news, insert another `<li>` with a month/year and a text description inside the appropriate `news-year` section. To add a new year, duplicate a `news-year` section and add the corresponding option to the `news-year` selector.

To update the CV, replace `resume/CV_DipanwitaThakur.pdf` with the revised PDF using the same filename. The other existing image and research asset filenames are intentionally unchanged.

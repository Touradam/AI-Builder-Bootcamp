# AI Mastery Program

A static website for the full AI Mastery Program. The January 2027 cohort is about six weeks and twelve live sessions, ending with a project showcase. Tuition is not posted yet. Built with HTML, CSS, and vanilla JavaScript. No build step.

## Pages

- **index.html** — Home: program promise, six-week path, schedule, timezone converter, seat request
- **success.html** — Get Ready: requirements, expectations, instructor, and outcomes

## Project Structure

```
├── index.html
├── success.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js          # Site constants, cohort schedule, roadmap phases
│   ├── layout.js        # Header and footer
│   ├── interactions.js  # Roadmap flip cards, animations
│   ├── beta-gate.js     # Seat request and signup form
│   └── main.js          # Navigation and dynamic sections
├── assets/
│   ├── logo.svg
│   └── course-roadmap.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Getting Started

Open `index.html` in a browser — no server required.

Optional local server:

```bash
python -m http.server 8000
```

## Customization

### Notion signup form

In `js/data.js`, set:

```js
const NOTION_FORM_URL = 'https://your-notion-form-url';
```

### Seat request

The request button reads `cohortEnrollment` in `js/data.js`. It opens the Notion form. Tuition is not shown. Add a price only in that file when you are ready to publish one.

### Cohort schedule

Edit `cohortSchedule` and `roadmapPhases` in `js/data.js`. The home page and Get Ready page update from those values. `showCountdown` stays false until a first-session day is locked.

### Styling

Colors and layout use CSS variables at the top of `css/styles.css` (Midnight Champagne theme).

## Deployment

Repository: [github.com/Touradam/AIBuilder](https://github.com/Touradam/AIBuilder)

Only website files are tracked in git (HTML, CSS, JS, `assets/logo.svg`, `assets/course-roadmap.svg`, `robots.txt`, `sitemap.xml`, and the Pages workflow). Flyers, drafts, team images, and course materials stay local via `.gitignore`.

GitHub Pages deploys automatically via `.github/workflows/static.yml` on push to `master`.

```bash
git remote set-url origin https://github.com/Touradam/AIBuilder.git
git push -u origin master
```

If the site returns 404 after the first push, open the repo **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

## License

This project is private and proprietary.

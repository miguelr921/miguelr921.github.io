# Miguel Regalado — IT Audit & Compliance Portfolio

A single-page portfolio website for **Miguel Regalado**, IT Auditor & Compliance Specialist
focused on **GRC, AI risk & regulatory compliance** (ISO/IEC 27001, SOC 2, PCI DSS, NIST).
Built with plain HTML, CSS and JavaScript — no build step, no dependencies, no frameworks.

Content (experience, education, projects, skills) is sourced from the real CV
(`CV_MIGUEL_REGALADO_ENG_COMPLIANCE.pdf`) as of 2026-06-30.

## Files
- `index.html` — the portfolio (hero, about, experience timeline, projects, interactive console, contact)
- `style.css` — design system and styles
- `script.js` — matrix-rain background, typing effect, scroll reveal, active-nav highlighting, contact-form handling, live clock, interactive terminal, Konami easter egg, copy-to-clipboard
- `resume.html` — standalone, print-ready resume/CV (open it and use **Save as PDF**)
- `README.md` — this file

## Interactive features
- **Live terminal console** (`#console` section) — a real command-line a visitor can type into. Try `help`, `about`, `skills`, `projects`, `contact`, `resume`, `github`, `linkedin`, `sudo hire-me`, `clear`. Supports ↑ / ↓ command history. Commands and copy live in `initConsole()` in `script.js`.
- **Konami code easter egg** — ↑ ↑ ↓ ↓ ← → ← → B A anywhere on the page triggers an "ACCESS GRANTED" overlay (`initKonami()`).
- **Live UTC clock + status pill** in the navbar (desktop only) — `initClock()`.
- **Click-to-copy email** in the Contact section, with a toast confirmation and a legacy `execCommand` fallback for browsers/contexts where the Clipboard API is unavailable.

## Preview locally
Open `index.html` directly in a browser, or run a tiny local server (recommended, so paths behave like production):

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

## Still to do before sharing
- [ ] **Project repo links** — all project cards and the console's `github` command point to
      `github.com/miguelr921/cybersec-portfolio`. If individual labs live in different
      repos/folders, send the specific URLs and I'll link each project separately.
- [ ] **Phone number** — left off the public site by request (spam risk). It's on the CV PDF;
      add it to `resume.html`'s contact line if you want it on the downloadable resume too.
- [ ] **Stats** — the About section stats (`3+`, `4`, `4`, `C1`) are grounded in the CV; update
      them as your experience/cert count changes.

## Resume / CV
`resume.html` is a clean, light, print-optimized document that mirrors the portfolio content.
Open it and click **Save as PDF** (or press Ctrl/Cmd + P → "Save as PDF") to export a shareable resume.
The "Download CV" buttons on the site link to it.

## Deploy when you're ready
This is a static site, so hosting is free and quick. Two easy options:

### Option A — Netlify (drag & drop, ~1 minute)
1. Go to <https://app.netlify.com/drop>
2. Drag the whole project folder onto the page.
3. You instantly get a live URL (e.g. `your-site.netlify.app`). Rename it or add a custom domain in site settings.

### Option B — GitHub Pages
1. Create a new GitHub repository and push these files:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Build and deployment** → Source: *Deploy from a branch* → Branch: `main` / `root` → Save.
3. Your site goes live at `https://yourusername.github.io/portfolio/` within a minute or two.

> Tip: for a clean name-based URL, create a repo named `yourusername.github.io` — it will be served at `https://yourusername.github.io/`.

## Note on the contact form
The contact form currently validates input and shows a success message, but does **not** actually send
anything (front-end only). To receive messages, connect it to a service such as **Formspree** or
**Web3Forms**, or use **Netlify Forms** if you deploy on Netlify. This can be wired up on request.

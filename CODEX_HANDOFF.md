# Codex handoff: publish my portfolio using GitHub Pages

## Requested task

Verify and publish this complete portfolio on my GitHub account, InshafRazmi.
Preserve the current design and all three projects: Armstrong Fitness, EduVora,
and EcoDrop. Repository creation and public portfolio publication were requested.

Preferred repository: InshafRazmi/InshafRazmi.github.io
Intended public URL: https://inshafrazmi.github.io/

At the last check, this repository was not found. Recheck before creating it.
Use the authenticated environment; do not request secrets in chat. Do not alter
the separate GitHub profile repository InshafRazmi/InshafRazmi.

## Package layout

- Root: ready-to-publish GitHub Pages build, including .nojekyll and all assets.
- portfolio/: complete editable React/Vite source and package lockfile.
- portfolio/src/constants/profile.js: biography, links, skills, and education.
- portfolio/src/constants/projects.js: all project case studies.
- portfolio/src/constants/notes.js: About and experience notes.
- portfolio/src/personal.css: personal visual styling.
- portfolio/public/files/Inshaf_Razmi_Resume.pdf: downloadable resume.

## Run locally

```sh
cd portfolio
npm ci
npm run dev
```

## Build

```sh
cd portfolio
npm ci
npm run build
```

Output is portfolio/dist/. The default site origin is the preferred GitHub
Pages URL. If hosting elsewhere, set VITE_SITE_URL and update index.html social
metadata to that origin. An example is in portfolio/.env.example.

## Publish

The simplest path for this package is to commit its contents to the preferred
repository and configure GitHub Pages to use main / (root). The built website
is already at the root. Keep the editable application in portfolio/.

For future changes, rebuild in portfolio/ and copy the contents of portfolio/dist/
to the root, retaining .nojekyll. Alternatively configure a GitHub Actions Pages
workflow using the current official GitHub instructions to build from portfolio/.

Verify the live homepage, the three project case studies, images, resume
download, contact links, and a mobile viewport. Hash routing is used. Return the
verified public URL and source repository URL. Visitors should not need a
ChatGPT login. GitHub publication has not yet been completed.

## Project facts

- Armstrong Fitness: delivered client gym management system. React, TypeScript,
  Tauri, Rust, SQLite, Fastify, and Supabase.
  https://github.com/InshafRazmi/ArmStrong-Fitness
- EduVora: AI-assisted PDF summaries and quizzes; in development.
  https://github.com/InshafRazmi/EduVora
- EcoDrop: desktop/systems prototype within EcoShare. Verified native
  iPhone-to-Linux receiving on tested hardware, explicit approval, transfer
  progress, cancellation, receipts, and history. Outgoing AirDrop and broader
  hardware support remain limited or experimental. Do not claim universal
  compatibility or completed bidirectional transfers. React, TypeScript, Tauri,
  Rust, and Python.
  https://github.com/InshafRazmi/Eco-Share

## Profile

Inshaf Razmi - Full-Stack Developer; Founder, Razar Technologies.
Email: razmiinshaf@gmail.com
LinkedIn: https://www.linkedin.com/in/inshaf-razmi-a20080374/
Education: B.HICT undergraduate, Department of Technology, Gampaha
Wickramarachchi University.

## Checks and limits

Production build and project asset/reference checks passed. EcoDrop's case
study was checked in the desktop browser. The mobile layout is included but
was not separately verified in a phone-sized browser during this session.
The Mail app opens the visitor's email client unless a form endpoint is set.
Project artwork is illustrative. No application server or database is required.

Keep the credits to Mahdi Mortazavi's portfolio and Reza Abdollahi's original
desktop design/code. Do not redesign the site unless a verified issue requires it.
Do not upload node_modules, local secrets, or machine-specific hosting files.

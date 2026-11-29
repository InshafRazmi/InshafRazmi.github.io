# Inshaf Razmi — Developer Desktop

Featuring Armstrong Fitness, EduVora, and EcoDrop.

A personalized macOS-style portfolio with an iPhone-style home screen on mobile.
Built with React, Vite, Tailwind CSS, GSAP, and Zustand.

## Development

```sh
npm ci
npm run dev
npm run build
```

The production output is in `dist/`. Any static host can serve it.

## Personalization

- Biography, links, skills, and education: `src/constants/profile.js`
- Project case studies: `src/constants/projects.js`
- About and experience notes: `src/constants/notes.js`
- Interface copy: `src/i18n/ui.js`
- Personal visual refinements: `src/personal.css`
- Downloadable résumé: `public/files/Inshaf_Razmi_Resume.pdf`

The Mail app opens the visitor’s email client unless a contact service endpoint
is configured. No messages are stored or sent by this static site.

## Credits

Customized from [Mahdi Mortazavi’s portfolio](https://github.com/Mahdi-mortazavi/Mahdi-mortazavi.github.io),
commit c8f7ab825318a50a04e19d6f08f9f3ef6f3adb1f.
That project builds on [Reza Abdollahi’s original portfolio](https://github.com/Rezaabdollahi7/portfolio).
Their window manager, dock, terminal, and responsive desktop architecture are retained.
Project showcase imagery is illustrative; no visitor or client metrics are claimed.

## GitHub Pages publication

Run `VITE_SITE_URL=https://inshafrazmi.github.io npm run build` and publish
the contents of `dist/` at the root of the `InshafRazmi.github.io` repository.
Include `.nojekyll` and select `main` / `(root)` in the repository’s Pages settings.
The editable application can live in `portfolio/` alongside the built files.

EcoDrop’s source is [Eco-Share](https://github.com/InshafRazmi/Eco-Share).
Its case study distinguishes verified iPhone-to-Linux receiving from experimental
outgoing and broader platform support.

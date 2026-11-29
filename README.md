# Inshaf Razmi - Portfolio Project

Includes Armstrong Fitness, EduVora, and EcoDrop, with an interactive desktop
and mobile home-screen layout.

**For Codex: start with CODEX_HANDOFF.md.**

The root contains a ready-to-publish GitHub Pages build. All editable source
code, the lockfile, resume, and assets are in portfolio/.

```sh
cd portfolio
npm ci
npm run dev
```

Build with npm run build. See CODEX_HANDOFF.md for publication instructions.
Live portfolio: https://inshafrazmi.github.io/

GitHub Pages publishes the root of the `main` branch. After editing the source,
run `npm run build` in `portfolio/`, copy the contents of `portfolio/dist/` to
the repository root (including `.nojekyll`), then commit and push the updated files.

## Credits

Customized from [Mahdi Mortazavi's portfolio](https://github.com/Mahdi-mortazavi/Mahdi-mortazavi.github.io),
built on [Reza Abdollahi's original portfolio](https://github.com/Rezaabdollahi7/portfolio).
Their window manager, dock, terminal, and mobile architecture are retained.
Project artwork is illustrative.

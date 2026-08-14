# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable design direction

- Treat the product as a minimal operational tool, not a metrics dashboard.
- Match shansdance.ru through the orange brand bar, restrained actions, system typography, simple white surfaces, and the original logo.
- Avoid card mosaics, excessive counts, decorative charts, colored status soup, shadows, nested panels, pills, colored dots, project markers, priority stripes, large radii, trendy microcopy, and anything that looks like generic AI-generated SaaS UI.
- Keep the current flat 3–4 px component radius and Arial/Segoe UI stack unless the user explicitly asks to change them.
- Default screen priority: actionable tasks and deadlines. Reveal projects, audit history, comments, and uncommon actions progressively.

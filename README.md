# CEDAR Bridging

[![CI](https://github.com/metadatacenter/cedar-bridging/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/metadatacenter/cedar-bridging/actions/workflows/ci.yml)

CEDAR Bridging is the Angular frontend application for requesting Digital Object Identifiers (DOIs)
for CEDAR templates and metadata instances. It embeds the
[CEDAR Embeddable Editor](https://github.com/metadatacenter/cedar-embeddable-editor) (CEE) to render
CEDAR DataCite templates, supports resuming saved DOI drafts, and runs on port 4340 in local
development. General CEDAR documentation is at
[metadatacenter.org](https://metadatacenter.org/) and
[CEDAR Documentation](https://metadatacenter.readthedocs.io/en/latest/).

## Repository Layout

- `cedar-bridging-src/` — Angular application source (edit and build here)
- `cedar-bridging-dist/` — Built distribution package populated by releases
- `browser/` — Playwright browser, accessibility, and layout-resilience tests

## Development

Use the Node version pinned in CEDAR's toolchain manifest (currently Node 26.15.1). From a
configured CEDAR workspace, build, check, and run the frontend stack with `cedarcli`:

```bash
cedarcli build frontends
cedarcli test frontends
```

To work on this application directly, navigate to `cedar-bridging-src`:

```bash
cd cedar-bridging-src
npm ci
ng serve            # http://localhost:4340/
ng build            # outputs to dist/
ng test             # Vitest unit tests in headless Chromium
```

Setup, toolchain, and reactor instructions are maintained in the
[CEDAR frontend runbook](https://github.com/metadatacenter/cedar-development/blob/develop/ops/FRONTEND-RUNBOOK.md).

### Running Browser Tests

The browser tests in `browser/` drive the built application in Chromium, Firefox, and WebKit with
Playwright. Run `ng build` in `cedar-bridging-src/`, then `npm ci` and `npm test` in `browser/`.

One of them, `accessibility.spec.mjs`, runs axe-core over every state the others reach: each
registered surface at both widths, the DOI form after each answer the bridge can give, and one
control of each kind hovered and focused. It applies every rule axe-core tags for WCAG 2.0, 2.1 and
2.2 at levels A and AA, and Label in Name. A result axe cannot decide passes only when the spec
settles it with a measurement it repeats on every run. A failure that only a visible change can fix
is listed in the spec's `EXCEPTIONS` with the change it needs, and an entry that no longer matches
fails. The embedded editor, CEE, is left out, because its own suite assesses it.

`layout-resilience.spec.mjs` runs the design tokens' shared layout checks over the same states:
reflow at 320 CSS px, a window zoomed to 200%, WCAG text spacing, and the contrast of placeholders,
field boundaries, icons, focus indicators and selection marks. Its `EXCEPTIONS` work the same way.

## Questions

If you have questions about this repository, please subscribe to the
[CEDAR Developer Support mailing list](https://mailman.stanford.edu/mailman/listinfo/cedar-developers).
After subscribing, send messages to cedar-developers at lists.stanford.edu.

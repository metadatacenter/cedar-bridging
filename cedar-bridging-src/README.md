# cedar-bridging-src

Angular application source for [CEDAR Bridging](../README.md). Use the Node version pinned in the
[CEDAR frontend runbook](https://github.com/metadatacenter/cedar-development/blob/develop/ops/FRONTEND-RUNBOOK.md).

## Install Dependencies

```bash
npm ci
```

## Development Server

Run `ng serve` for a dev server. Navigate to `http://localhost:4340/`. The application automatically
reloads when source files change.

## Build

Run `ng build` to build the project. Build artifacts are stored in `dist/`.

## Running Unit Tests

Run `ng test` to execute the unit tests with Vitest in headless Chromium.

## Running Browser Tests

The browser tests in `../browser` drive the built application with Playwright. Run `ng build` here,
then `npm ci` and `npm test` in `../browser`. See the [repository README](../README.md#running-browser-tests)
for details.

## Further Help

For Angular CLI reference, run `ng help` or see the
[Angular CLI documentation](https://angular.dev/tools/cli).

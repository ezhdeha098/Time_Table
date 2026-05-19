# Playwright E2E Tests

This folder contains browser E2E smoke tests for the React frontend.

## Location

- Config: `Tests/playwright.config.ts`
- Tests: `Tests/e2e/app-smoke.spec.ts`
- API mocks: `Tests/e2e/helpers/mockApi.ts`

## Run

From the `Tests` folder:

1. Install dependencies:

```powershell
npm install
npx playwright install
```

2. Execute tests:

```powershell
npm run test:e2e
```

Other modes:

```powershell
npm run test:e2e:headed
npm run test:e2e:ui
npm run test:e2e:report
```

## Notes

- The config auto-starts the Vite frontend on `http://127.0.0.1:4173`.
- Backend APIs are mocked in tests to keep smoke tests stable and fast.
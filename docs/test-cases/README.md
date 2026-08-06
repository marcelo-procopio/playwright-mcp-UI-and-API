# Test case repository

Lightweight markdown catalog for Conduit UI/API coverage when no tool like TestRail is available.

Use this folder to:

- Review **what** is covered without opening Playwright specs
- Trace a case to its **automation** (`spec` file + test title)
- Add new cases with the shared [TEMPLATE](./TEMPLATE.md) before or after automation

## Conventions

| Field | Meaning |
|-------|---------|
| **ID** | Stable id: `TC-UI-xxx` or `TC-API-xxx` |
| **Type** | `positive` · `negative` · `edge` · `e2e` · `intercept` · `performance` |
| **Priority** | `P0` smoke · `P1` core · `P2` extended |
| **Status** | `Automated` (implemented in Playwright) |
| **Spec** | Path under `specs/` plus exact `test('...')` title |

Tags in automation (`@ui`, `@api`, `@positive`, …) match the **Type** / surface columns below.

## Index

### UI

| ID range | Area | Doc |
|----------|------|-----|
| TC-UI-001 … | Home | [ui/home.md](./ui/home.md) |
| TC-UI-010 … | Login | [ui/login.md](./ui/login.md) |
| TC-UI-020 … | Register | [ui/register.md](./ui/register.md) |
| TC-UI-030 … | Article / editor | [ui/article.md](./ui/article.md) |
| TC-UI-040 … | Performance | [ui/performance.md](./ui/performance.md) |
| TC-UI-100 … | E2E journeys | [ui/e2e.md](./ui/e2e.md) |
| TC-UI-200 … | Route intercepts | [ui/intercepts.md](./ui/intercepts.md) |

### API

| ID range | Area | Doc |
|----------|------|-----|
| TC-API-001 … | Auth | [api/auth.md](./api/auth.md) |
| TC-API-020 … | Articles | [api/articles.md](./api/articles.md) |
| TC-API-040 … | Profiles | [api/profiles.md](./api/profiles.md) |
| TC-API-050 … | Tags | [api/tags.md](./api/tags.md) |
| TC-API-060 … | Performance | [api/performance.md](./api/performance.md) |

## How to add a case

1. Copy [TEMPLATE.md](./TEMPLATE.md) into the right area file (or a new area file).
2. Assign the next free ID in that range.
3. Fill preconditions, steps, and expected results in plain language.
4. After automation, set **Status** to `Automated` and link the **Spec**.
5. Optionally update this index if you create a new area file.

## Running linked automation

```bash
npm test
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:intercept
```

Application under test: [https://demo.realworld.show/](https://demo.realworld.show/) · API: [https://api.realworld.show/api](https://api.realworld.show/api)

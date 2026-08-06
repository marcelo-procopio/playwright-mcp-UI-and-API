# Playwright MCP UI & API Test Framework

End-to-end **UI** and **API** automation for the [RealWorld Conduit demo](https://demo.realworld.show/), built with **Playwright**, **TypeScript**, the **Page Object Model (POM)**, and **Playwright MCP** for AI-assisted exploration.

| Surface | URL |
|--------|-----|
| UI under test | https://demo.realworld.show/ |
| API under test | https://api.realworld.show/api |

Official API docs: [RealWorld endpoints](https://docs.realworld.show/specifications/backend/endpoints/)

---

## What this project covers

| Category | Tag | Examples |
|----------|-----|----------|
| Positive | `@positive` | Login, register, create article, list feed |
| Negative | `@negative` | Bad credentials, missing auth, empty fields |
| Edge | `@edge` | Long titles, empty feeds, pagination, mocks |
| Performance | `@performance` | Home load & API latency budgets |
| UI | `@ui` | Browser flows via POM |
| API | `@api` | REST checks via `APIRequestContext` |

Mock data lives in `data/mocks/` and is used for:

- Route interception (`page.route`) UI isolation tests
- Negative / edge payloads for API requests

---

## Project structure

```text
.
├── .cursor/mcp.json          # Playwright MCP server config for Cursor
├── .env                      # Demo credentials (committed on purpose — see below)
├── .env.example              # Template for local/CI setup
├── api/
│   ├── clients/ApiClient.ts  # Typed RealWorld API client
│   └── types.ts
├── data/mocks/               # Shared mock payloads & performance budgets
├── fixtures/testFixtures.ts  # Playwright fixtures (pages + API)
├── helpers/                  # env + utilities
├── pages/                    # Page Object Model (one folder per page)
│   ├── article/
│   ├── base/
│   ├── editor/
│   ├── home/
│   ├── login/
│   ├── profile/
│   ├── register/
│   └── settings/
├── specs/                    # Tests (separated by UI vs API)
│   ├── api/
│   │   ├── articles/
│   │   ├── auth/
│   │   ├── performance/
│   │   ├── profiles/
│   │   └── tags/
│   └── ui/
│       ├── article/
│       ├── home/
│       ├── login/
│       ├── performance/
│       └── register/
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

### POM convention

Each UI page has its own folder under `pages/<pageName>/` with a `*Page.ts` class.
Specs under `specs/ui/<pageName>/` consume those objects through fixtures — they never embed raw selectors.

### Specs convention

- `specs/ui/**` → Chromium UI project (`ui-chromium`)
- `specs/api/**` → API project (`api`, no browser)

---

## Prerequisites

- Node.js 18+ (tested with Node 24)
- npm
- (Optional) Cursor IDE with MCP enabled

---

## Setup

```bash
npm install
npx playwright install chromium
```

### Environment variables (`.env`)

This repo includes a committed `.env` so you can see how dotenv is wired end-to-end.
**`.env` is intentionally not listed in `.gitignore`.**

For a real product, move secrets to CI vaults / local-only files and ignore `.env`.

| Variable | Purpose |
|----------|---------|
| `BASE_URL` | Conduit UI |
| `API_BASE_URL` | Conduit API root (`…/api`) |
| `TEST_USER_USERNAME` | Demo user username |
| `TEST_USER_EMAIL` | Demo user email |
| `TEST_USER_PASSWORD` | Demo user password |

Create your own user anytime:

```bash
curl -X POST https://api.realworld.show/api/users \
  -H "Content-Type: application/json" \
  -d "{\"user\":{\"username\":\"myuser\",\"email\":\"myuser@example.com\",\"password\":\"MyPass123!\"}}"
```

Then update `.env` (or copy from `.env.example`).

`playwright.config.ts` loads `.env` via `dotenv` on startup. Helpers in `helpers/env.ts` read the same values inside tests.

---

## Running tests

```bash
# Everything
npm test

# UI only / API only
npm run test:ui
npm run test:api

# By tag
npm run test:positive
npm run test:negative
npm run test:edge
npm run test:performance

# Debug / headed / report
npm run test:headed
npm run test:debug
npm run test:report
```

HTML report is written to `playwright-report/`.

---

## Playwright MCP

[Playwright MCP](https://github.com/microsoft/playwright-mcp) lets an AI agent drive a real browser (navigate, snapshot, click, assert) while you design or triage tests.

This repo ships Cursor MCP config at `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Suggested workflow:

1. Use **Playwright MCP** in Cursor to explore https://demo.realworld.show/ and capture selectors / flows.
2. Encode stable flows into **POM pages** under `pages/`.
3. Add regression coverage under `specs/ui` and `specs/api`.
4. Use mocks in `data/mocks` when you need deterministic UI without live backend data.

You can also launch MCP manually:

```bash
npm run mcp:inspect
```

---

## Design notes

### API client

`api/clients/ApiClient.ts` wraps RealWorld endpoints (`/users`, `/articles`, `/tags`, `/profiles`, …) with typed helpers and auth headers (`Authorization: Token <jwt>`).

### Fixtures

`fixtures/testFixtures.ts` injects page objects, an `ApiClient`, and an `authToken` obtained by logging in with `.env` credentials — so authenticated API/UI tests stay concise.

### Performance budgets

Budgets are defined in `data/mocks/index.ts` (`performanceBudgets`) and asserted in:

- `specs/ui/performance/performance.spec.ts`
- `specs/api/performance/performance.spec.ts`

Adjust thresholds if the public demo is slow from your network.

### Demo API limitations

The public RealWorld API isolates sessions: logged-out users mostly see demo accounts; logged-in users see their own content plus demo content. See [API limitations](https://docs.realworld.show/specifications/frontend/api/).

---

## Scripts reference

| Script | Description |
|--------|-------------|
| `npm test` | Run all specs |
| `npm run test:ui` | UI specs only |
| `npm run test:api` | API specs only |
| `npm run test:positive` | `@positive` |
| `npm run test:negative` | `@negative` |
| `npm run test:edge` | `@edge` |
| `npm run test:performance` | `@performance` |
| `npm run test:headed` | Headed browser |
| `npm run test:debug` | Playwright Inspector |
| `npm run test:report` | Open last HTML report |
| `npm run mcp:inspect` | Start Playwright MCP |
| `npm run lint:types` | TypeScript check |

---

## License

MIT

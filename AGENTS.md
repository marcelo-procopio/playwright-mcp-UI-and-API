# Agent instructions — Playwright MCP UI & API

Shared project brief for **any** coding agent (Cursor, Claude Code, Codex, etc.).
Prefer this file as the source of truth for repo context.

## Project

Playwright + TypeScript test framework for the RealWorld Conduit demo.

| Surface | URL |
|---------|-----|
| UI | https://demo.realworld.show/ |
| API | https://api.realworld.show/api |

Demo credentials live in `.env` (`TEST_USER_*`). The file is committed on purpose and is **not** in `.gitignore`.

## Layout

- `pages/` — Page Object Model (flat: `HomePage.ts`, `LoginPage.ts`, …)
- `specs/ui/` · `specs/api/` — specs (flat; no nested page folders)
- `api/ApiClient.ts` · `api/types.ts`
- `fixtures/testFixtures.ts` — pages, `api`, `authUser` / `authToken`
- `helpers/` — `env.ts`, `utils.ts`, `routeMocks.ts`
- `data/mocks/` — mock payloads + performance budgets
- `docs/test-cases/` — markdown test-case catalog (`TC-UI-*` / `TC-API-*`)
- `.cursor/mcp.json` — Playwright MCP for Cursor
- `.cursor/rules/` — Cursor-specific always-on rules (mirrors this brief)

## Conventions

- Use fixtures from `fixtures/testFixtures`; prefer page objects over raw selectors in specs
- Tags: `@ui` `@api` `@positive` `@negative` `@edge` `@e2e` `@intercept` `@performance`
- Intercepts: use `helpers/routeMocks.ts` + `data/mocks`
- Authenticated flows: prefer ephemeral `authUser` — the public demo API can invalidate shared-user tokens under parallel workers
- Home loading UI text: `Loading articles...`
- Do **not** commit or push unless the user explicitly asks
- When adding/changing specs, update `docs/test-cases/` in the matching area (or use `TEMPLATE.md`)

## Commands

```bash
npm test
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:intercept
npm run test:positive
npm run test:negative
npm run test:edge
npm run test:performance
```

## Docs entrypoints

- Framework overview: `README.md`
- Test cases index: `docs/test-cases/README.md`

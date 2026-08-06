# UI — Route intercepts

Forced API responses via `page.route` / `helpers/routeMocks.ts`. Spec: `specs/ui/intercepts.spec.ts`

These cases document **UI behavior under controlled backend conditions** (no live dependency for the stubbed calls).

### TC-UI-200 — Delayed articles response shows loading state

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `shows loading state while articles response is delayed` |

**Preconditions**

- `GET /api/articles` delayed (~2.5s) then fulfilled with mock feed.

**Steps**

1. Register the delayed stub and open home.
2. Observe loading copy, then wait for fulfillment.

**Expected results**

- `Loading articles...` appears while waiting.
- Loading disappears and mocked article title is shown.

---

### TC-UI-201 — Login 401 shows auth errors

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 401 on login and shows auth errors` |

**Preconditions**

- `POST /api/users/login` stubbed with `401` + invalid credentials body.

**Steps**

1. Open login and submit any credentials.

**Expected results**

- Error messages are visible (email/password invalid).
- URL stays on `/login`.

---

### TC-UI-202 — Login 500 keeps user on the form

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 500 on login and keeps the user on the form` |

**Preconditions**

- Login endpoint stubbed with `500`.

**Steps**

1. Submit login.

**Expected results**

- Still on `/login` with Sign in heading visible.

---

### TC-UI-203 — Article detail 404 keeps empty shell

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 404 for a single article and keeps an empty article shell` |

**Preconditions**

- `GET /api/articles/:slug` stubbed with `404`.

**Steps**

1. Open a missing article slug.

**Expected results**

- URL remains on that article path.
- Nav still works; no real article banner title is rendered.

---

### TC-UI-204 — Articles list 500 never renders feed cards

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 500 on articles list and never renders feed cards` |

**Preconditions**

- Articles list stubbed with `500`.

**Steps**

1. Open home.

**Expected results**

- Loading state remains / mocked success title is not shown.

---

### TC-UI-205 — Articles list 401 does not expose mocked private content

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 401 on articles list and does not expose private mocked content` |

**Preconditions**

- Articles list stubbed with `401`.

**Steps**

1. Open home.

**Expected results**

- Sign in remains available.
- Mocked success article is not shown.

---

### TC-UI-206 — Aborted articles request (network failure)

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `aborts articles request to simulate network failure` |

**Preconditions**

- Articles requests aborted via `route.abort`.

**Steps**

1. Open home.

**Expected results**

- Shell (Global Feed) still loads.
- No mocked article title appears.

---

### TC-UI-207 — Empty tags list

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `renders empty tags sidebar when tags API returns an empty list` |

**Preconditions**

- Tags stubbed to `{ tags: [] }`; articles stubbed successfully.

**Steps**

1. Open home.

**Expected results**

- Mocked article is visible.
- Popular Tags heading is visible with zero tag pills.

---

### TC-UI-208 — Tags 500 does not break articles feed

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 500 on tags without breaking the articles feed` |

**Preconditions**

- Tags `500`; articles mock `200`.

**Steps**

1. Open home.

**Expected results**

- Mocked article still renders.

---

### TC-UI-209 — Mocked successful login token

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `fulfills login with mocked token and lands on home as that user` |

**Preconditions**

- Login stubbed with `200` + `mockLoginSuccess` user.

**Steps**

1. Sign in with any password against the stub.

**Expected results**

- Leaves login.
- Nav shows mocked username (`intercepted_user`).

---

### TC-UI-210 — Publish article 500 stays on editor

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `simulates 500 when publishing an article and stays on the editor` |

**Preconditions**

- Authenticated user.
- `POST /api/articles` stubbed with `500`.

**Steps**

1. Fill and publish an article.

**Expected results**

- URL remains `/editor`.
- Publish control still visible.

---

### TC-UI-211 — Mocked article detail body

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `serves a mocked article detail page via intercept` |

**Preconditions**

- Single-article and comments endpoints stubbed for a known slug.

**Steps**

1. Open `/article/<mocked-slug>`.

**Expected results**

- Title and mocked body content are visible.

---

### TC-UI-212 — Malformed JSON on articles keeps shell stable

| Field | Value |
|-------|-------|
| Type | intercept |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/intercepts.spec.ts` → `returns malformed JSON for articles and keeps the feed from crashing the shell` |

**Preconditions**

- Articles list returns invalid JSON with HTTP 200.

**Steps**

1. Open home.

**Expected results**

- Home/nav shell remains usable (Home + Global Feed visible).

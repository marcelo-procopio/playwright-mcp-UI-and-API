# UI — Article & editor

Surfaces: `/article/:slug`, `/editor` · Specs: `specs/ui/article.*.spec.ts`

### TC-UI-030 — Authenticated user creates and views an article

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/article.positive.spec.ts` → `authenticated user can create and view an article` |

**Preconditions**

- Fresh user registered through the UI in the same test.

**Steps**

1. Register and land authenticated.
2. Open editor.
3. Publish title, description, body, and tags.

**Expected results**

- URL matches `/article/...`.
- Article title matches the published title.

---

### TC-UI-031 — Unauthenticated user cannot open the editor

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/article.negative.spec.ts` → `unauthenticated user cannot open the editor` |

**Preconditions**

- Logged-out session.

**Steps**

1. Navigate to `/editor`.

**Expected results**

- User is redirected away from a usable editor (login/register/home).

---

### TC-UI-032 — Unknown article slug empty / not-found state

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/article.negative.spec.ts` → `unknown article slug shows not found or empty state` |

**Preconditions**

- None.

**Steps**

1. Open `/article/this-slug-definitely-does-not-exist-999999`.

**Expected results**

- App does not show a real published demo article for that slug.
- Shell (nav) remains usable.

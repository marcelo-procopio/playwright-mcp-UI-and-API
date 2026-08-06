# UI — E2E journeys

Multi-step flows spanning several pages. Spec: `specs/ui/e2e.spec.ts`

### TC-UI-100 — Register → publish → open from profile

| Field | Value |
|-------|-------|
| Type | e2e |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/e2e.spec.ts` → `register → publish article → open it from profile` |

**Preconditions**

- Unique user generated at runtime.

**Steps**

1. Register a new user.
2. Open editor and publish an article with tags.
3. Confirm article detail page.
4. Open `/profile/<username>`.

**Expected results**

- Article is visible on the profile “My Articles” list with the published title.

---

### TC-UI-101 — Register → logout → login → settings

| Field | Value |
|-------|-------|
| Type | e2e |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/e2e.spec.ts` → `register → logout → login → open settings` |

**Preconditions**

- Unique user generated at runtime.

**Steps**

1. Register.
2. Open Settings and click logout.
3. Sign in again with the same credentials.
4. Open Settings.

**Expected results**

- After logout, Sign in is visible.
- After login, username is in the nav.
- Settings page loads with logout action available.

---

### TC-UI-102 — Feed → article → author profile

| Field | Value |
|-------|-------|
| Type | e2e |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/e2e.spec.ts` → `browse global feed → open article → open author profile` |

**Preconditions**

- Global feed has articles.

**Steps**

1. Open home and pick the first preview’s author name and title.
2. Open the article.
3. Click the author link on the article page.

**Expected results**

- Article title matches.
- Profile URL and heading match the author username.

---

### TC-UI-103 — Tag filter → open matching article

| Field | Value |
|-------|-------|
| Type | e2e |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/e2e.spec.ts` → `filter by tag → open matching article` |

**Preconditions**

- Popular tags are available.

**Steps**

1. Click a popular tag.
2. Open the first article in the filtered list.

**Expected results**

- URL uses `/tag/<name>`.
- Article detail opens with the selected title.

---

### TC-UI-104 — Favorite article from the feed while authenticated

| Field | Value |
|-------|-------|
| Type | e2e |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/e2e.spec.ts` → `authenticated user can favorite an article from the feed` |

**Preconditions**

- Fresh registered user.
- Global feed has at least one article.

**Steps**

1. Register and return to home.
2. Click the favorite control on the first preview.
3. Observe the favorite count text.

**Expected results**

- Favorite count changes after the click.

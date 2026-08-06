# UI — Home

Surface: `/` · Specs: `specs/ui/home.*.spec.ts`

### TC-UI-001 — Home loads with global feed and popular tags

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/ui/home.positive.spec.ts` → `loads Conduit home with global feed and popular tags` |

**Preconditions**

- Demo site is reachable.

**Steps**

1. Open the home page.
2. Observe the Global Feed tab, article previews, and Popular Tags.

**Expected results**

- Page title is Conduit.
- Global Feed is visible.
- At least one article preview is shown.
- Popular Tags section lists tag links.

---

### TC-UI-002 — Open an article from the global feed

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/home.positive.spec.ts` → `opens an article from the global feed` |

**Preconditions**

- Home feed has at least one article.

**Steps**

1. Open home.
2. Click the first article title in the feed.

**Expected results**

- URL matches `/article/...`.
- Article page heading matches the clicked title.

---

### TC-UI-003 — Filter articles by popular tag

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/home.positive.spec.ts` → `filters articles by clicking a popular tag` |

**Preconditions**

- Popular Tags sidebar is populated.

**Steps**

1. Open home.
2. Click the first popular tag.

**Expected results**

- URL matches `/tag/<tagName>`.

---

### TC-UI-004 — Render mocked feed via route interception

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/home.edge.spec.ts` → `renders mocked feed data via route interception` |

**Preconditions**

- Test can intercept `/api/articles` and `/api/tags`.

**Steps**

1. Stub articles and tags with mock payloads.
2. Open home.

**Expected results**

- Mocked article title is visible.
- Mock tag pills (e.g. `mock`) are visible.

---

### TC-UI-005 — Empty articles feed

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/home.edge.spec.ts` → `handles empty articles feed gracefully` |

**Preconditions**

- `/api/articles` is stubbed to return `{ articles: [], articlesCount: 0 }`.

**Steps**

1. Open home with the empty feed stub.

**Expected results**

- Global Feed tab remains visible.
- No article previews are shown (or an empty-state message is shown).

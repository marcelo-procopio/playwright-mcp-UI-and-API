# API — Articles

Specs: `specs/api/articles.*.spec.ts`

### TC-API-020 — List global articles

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/articles.positive.spec.ts` → `lists global articles` |

**Steps**

1. `GET /articles?limit=10`.

**Expected results**

- OK; `articles` non-empty; items include `slug` and `title`.

---

### TC-API-021 — Article CRUD

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/articles.positive.spec.ts` → `creates, reads, updates, and deletes an article` |

**Preconditions**

- Valid auth token (fixture).

**Steps**

1. Create article.
2. Get by slug.
3. Update title.
4. Delete.

**Expected results**

- Each step succeeds; updated title returned; delete `200`/`204`.

---

### TC-API-022 — Favorite / unfavorite own article

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/articles.positive.spec.ts` → `favorites and unfavorites own article` |

**Steps**

1. Create article.
2. `POST .../favorite` then `DELETE .../favorite`.
3. Cleanup delete.

**Expected results**

- `favorited` flips `true` then `false`.

---

### TC-API-023 — Add and list comments

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/articles.positive.spec.ts` → `adds and lists comments on an article` |

**Steps**

1. Create article.
2. Post a comment.
3. List comments.
4. Delete article.

**Expected results**

- Created comment body appears in the list.

---

### TC-API-024 — Create without auth

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P0 |
| Status | Automated |
| Spec | `specs/api/articles.negative.spec.ts` → `rejects article creation without auth` |

**Expected results**

- `401`/`403`/`422`.

---

### TC-API-025 — Create with empty required fields

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/articles.negative.spec.ts` → `rejects article creation with empty required fields` |

**Expected results**

- `400`/`422`.

---

### TC-API-026 — Unknown article slug

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/articles.negative.spec.ts` → `returns not found for unknown article slug` |

**Expected results**

- `404`/`422`.

---

### TC-API-027 — Delete without auth

| Field | Value |
|-------|-------|
| Type | negative |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/articles.negative.spec.ts` → `rejects deleting an article without auth` |

**Expected results**

- `401`/`403`/`422`.

---

### TC-API-028 — Filter articles by tag

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/articles.edge.spec.ts` → `filters articles by tag` |

**Steps**

1. Read tags; pick first tag.
2. `GET /articles?tag=...`.

**Expected results**

- Each returned article includes that tag (case-insensitive).

---

### TC-API-029 — Pagination limit/offset

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/articles.edge.spec.ts` → `supports pagination with limit and offset` |

**Steps**

1. Fetch `limit=1&offset=0` and `limit=1&offset=1`.

**Expected results**

- Two different article slugs.

---

### TC-API-030 — Very long article title

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/articles.edge.spec.ts` → `handles very long article title without server error` |

**Expected results**

- Status `< 500`; cleanup delete if created.

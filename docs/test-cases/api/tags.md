# API — Tags

Spec: `specs/api/tags.spec.ts`

### TC-API-050 — List popular tags

| Field | Value |
|-------|-------|
| Type | positive |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/tags.spec.ts` → `returns a list of popular tags` |

**Steps**

1. `GET /tags`.

**Expected results**

- OK; `tags` is a non-empty array.

---

### TC-API-051 — Tags are non-empty strings

| Field | Value |
|-------|-------|
| Type | edge |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/tags.spec.ts` → `tags payload contains only non-empty strings` |

**Steps**

1. `GET /tags` and inspect each entry.

**Expected results**

- Every tag is a non-empty trimmed string.

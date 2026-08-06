# API — Performance

Spec: `specs/api/performance.spec.ts` · Budgets: `data/mocks` → `performanceBudgets`

### TC-API-060 — List articles within budget

| Field | Value |
|-------|-------|
| Type | performance |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/api/performance.spec.ts` → `list articles responds within budget` |

**Steps**

1. Time `GET /articles?limit=20`.

**Expected results**

- OK and duration `< articlesApiMs`.

---

### TC-API-061 — Tags within budget

| Field | Value |
|-------|-------|
| Type | performance |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/performance.spec.ts` → `tags endpoint responds within budget` |

**Expected results**

- OK and duration `< tagsApiMs`.

---

### TC-API-062 — Login within budget

| Field | Value |
|-------|-------|
| Type | performance |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/api/performance.spec.ts` → `login endpoint responds within budget` |

**Preconditions**

- Ephemeral user registered in the test.

**Expected results**

- Login OK and duration `< loginApiMs`.

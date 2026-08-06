# UI — Performance

Specs: `specs/ui/performance.spec.ts`

### TC-UI-040 — Home becomes interactive within budget

| Field | Value |
|-------|-------|
| Type | performance |
| Priority | P1 |
| Status | Automated |
| Spec | `specs/ui/performance.spec.ts` → `home page becomes interactive within budget` |

**Preconditions**

- Budget from `data/mocks` (`performanceBudgets.homePageLoadMs`).

**Steps**

1. Open home and wait until article previews are visible.
2. Measure elapsed time.

**Expected results**

- Duration is under the configured home-page budget.

---

### TC-UI-041 — Home articles XHR within budget

| Field | Value |
|-------|-------|
| Type | performance |
| Priority | P2 |
| Status | Automated |
| Spec | `specs/ui/performance.spec.ts` → `articles API response for home feed is within budget` |

**Preconditions**

- Budget from `performanceBudgets.articlesApiMs`.

**Steps**

1. Navigate to home while waiting for `GET /api/articles`.
2. Read request timing `responseEnd`.

**Expected results**

- Response is OK and timing is under the articles API budget.

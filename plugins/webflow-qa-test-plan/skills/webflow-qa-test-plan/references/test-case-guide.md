# QA Test Case Guide

A QA Test Plan is only as good as its test cases. The goal: someone who did **not** build the feature
can pick up the plan, follow each case, and reach a clear pass/fail verdict. Follow these rules.

## 1. Case-ID scheme

- Test cases: `TC-01`, `TC-02`, … numbered continuously across the whole document, globally unique.
- Each functional case records the **acceptance-criteria ID(s)** it verifies (`AC-01`, …) in its
  `traces` field. That powers the coverage matrix and gives requirement → criterion → test traceability.
- Edge/negative/regression/exploratory cases may have no `AC-ID` — that's fine; they appear as
  "untraced" in the coverage matrix, which is the signal that QA is testing beyond the literal spec.

## 2. Anatomy of a good test case

Each `testcase` block carries:
- **id** — `TC-NN`.
- **title** — a short, action-oriented statement of what's being verified (not "test search" but
  "Instant search returns results without a page reload").
- **priority** — `High` / `Medium` / `Low`. High = core acceptance behavior; lower = polish/edge.
- **type_label** — `Functional` / `Edge` / `Regression` / `NFR` / `Exploratory`.
- **traces** — the `AC-ID`(s) this verifies (omit for pure exploratory cases).
- **environment** — where to run it: published site vs. Designer, custom domain vs. `.webflow.io`
  staging, and the browser/device if it matters.
- **preconditions** — the state required before steps begin (published, logged in, test data present).
- **steps** — concrete, ordered actions. One action per step. Use real data ("type \"diabetes\"",
  not "type a query").
- **expected** — the single observable outcome that defines pass. Binary, measurable, no vague verbs.
- **notes** — optional: what to watch for, a known fragile spot, or how to tell a near-miss from a pass.

## 3. Turning an acceptance criterion into a test case

The RACD's criteria are written Given/When/Then. Map them directly:
- **Given** → `preconditions` (and part of `environment`).
- **When** → `steps`.
- **Then** → `expected`.
- The criterion's `AC-ID` → `traces`.

**Example**
```
AC-01  Given a visitor on the published Resource Hub page
       When they type a query into the search box
       Then matching results update on screen without a page reload
```
becomes
```
TC-01  Instant search returns results without a page reload   [High • Functional]
  Verifies: AC-01
  Environment: Published site (custom domain), latest Chrome
  Preconditions: Resource Hub is published; at least 5 resources exist
  Steps:
    1. Open the published Resource Hub page
    2. Type "diabetes" into the search box
  Expected result: Matching results render on screen within ~1s with no full-page reload
  Notes: A full-page refresh indicates the search form isn't being intercepted — fail the case
```

## 4. Don't stop at the happy path

For each feature, add cases the literal criteria may not spell out but the build has to handle:
- **Empty / no-result states** — query matches nothing; collection is empty.
- **Error / failure paths** — third-party service down or slow, network error, timeout → fallback.
- **Invalid / boundary input** — very long query, special characters, rapid repeated input.
- **Regression** — existing pages/behaviors that share code or the same template still work.
- **Cross-browser / device** — the feature behaves on the agreed browser/breakpoint matrix.
These are usually `Edge`, `Regression`, or `Exploratory` type and may be untraced.

## 5. Quality checklist (per case)

- [ ] A non-author can execute it from the steps alone.
- [ ] Uses concrete, real test data.
- [ ] Expected result is observable and binary — no "works", "fast", "correctly".
- [ ] Names the environment when it matters (published vs. Designer; which browser).
- [ ] Functional cases cite their `AC-ID`.
- [ ] One verdict per case — if it checks two unrelated things, split it.

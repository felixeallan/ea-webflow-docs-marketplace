# Acceptance Criteria & Requirement ID Guide

This document is the **anchor** that QA test cases and client UAT derive from. Get the criteria right
and the downstream docs almost write themselves. Follow these rules.

## 1. The ID scheme (the contract)

- **Functional requirements**: `FR-01`, `FR-02`, … (two digits, zero-padded).
- **Non-functional requirements**: `NFR-01`, `NFR-02`, …
- **Acceptance criteria**: `AC-01`, `AC-02`, … numbered continuously across the whole document so
  each ID is globally unique (not restarted per requirement). Each AC belongs to exactly one FR/NFR.

Rules:
- IDs are **stable and permanent**. Once issued and shared with the client, never renumber or reuse
  an ID — if a requirement is dropped, retire its IDs rather than reassigning them. Downstream QA/UAT
  rows point at these IDs; renumbering silently breaks traceability.
- Every FR/NFR has **at least one** AC. Every AC maps back to **exactly one** FR/NFR. The traceability
  matrix (auto-generated) makes orphans visible — there should be none.

## 2. Phrasing: Given / When / Then

Write each acceptance criterion in three parts so it is unambiguous and directly executable as a test:

- **Given** — the starting context / precondition.
- **When** — the action or trigger.
- **Then** — the single observable, binary outcome.

**Example**
```
FR-02  Category filtering
  AC-04
    Given a visitor viewing the Resource Hub with results showing
    When they select the "Guides" category filter
    Then only items tagged "Guides" remain visible, and the result count updates to match
```

Keep one outcome per criterion. If a "Then" contains "and also…" describing a *separate* behavior,
split it into two criteria with their own IDs — each must be independently pass/fail.

## 3. Testability checklist

Before finalizing each criterion, confirm:
- [ ] A tester can mark it **pass or fail** with no subjective judgment.
- [ ] It describes **observable behavior** (something you can see, click, measure), not implementation.
- [ ] It avoids vague terms — no "works", "fast", "user-friendly", "properly". Replace with a concrete
      condition ("loads in under 1 second", "shows an inline error message").
- [ ] It is **environment-specific where it matters** — on Webflow, state whether behavior is verified
      on the **published site** (custom site-wide/embed code only runs when published) vs. the Designer.
- [ ] It names **concrete data** where relevant (a real category, a sample query, a field value).
- [ ] Negative / edge paths are covered when they matter (empty state, no results, service down,
      invalid input), each as its own AC.

## 4. Priorities (optional, MoSCoW)

If the client wants prioritization, tag each functional requirement `Must`, `Should`, `Could`, or
`Won't`. `Must` items define the minimum acceptable release; `Won't` items are explicitly out of this
phase (record them in section 7 to prevent scope creep). Priorities are on the requirement, not the
individual criterion.

## 5. Non-functional criteria

Non-functional requirements (performance, accessibility, browser/device support, SEO) still get
testable ACs wherever possible:
- Performance → "Then the results panel is interactive within 1.5s on a published page over a typical
  broadband connection."
- Accessibility → "Then every interactive control is reachable and operable by keyboard alone."
- Browser support → "Then the feature behaves identically on the latest Chrome, Safari, Firefox, and Edge."

Where a true numeric target isn't yet agreed, insert `[TODO: confirm target]` rather than inventing one.

## 6. How downstream docs consume this

- **QA testing guide**: one test case per AC-ID; the Given/When/Then becomes the test steps and
  expected result verbatim. The QA guide should cite the AC-ID in each case.
- **Client UAT checklist**: a subset of ACs the client verifies, each row referencing its AC-ID and a
  simple pass/fail + notes column.

Because both reference the AC-IDs, keep the IDs and wording clean here — every edit ripples downstream.

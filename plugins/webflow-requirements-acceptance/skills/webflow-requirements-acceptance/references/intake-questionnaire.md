# RACD Intake Questionnaire

Present this as a structured, numbered, grouped fillable form. Pull any answers already in the
conversation (brief, SOW, or an existing SDD for the same implementation) BEFORE asking. The SDD's
functional requirements map directly onto Section D here. Then ask only for missing **critical**
fields (★) and generate.

Tell the user: *"Fill in what you can. Non-critical blanks become clearly-marked assumptions in the
doc so they're easy to spot and confirm. For the starred (★) items I'll need an answer first, since
this document is what the client formally approves."*

---

## A. Project identity
1. ★ **Implementation / solution name** (e.g., "Resource Hub Search & Filtering")
2. ★ **Client name**
3. **Author / your name**
4. **Version** (default `0.1`) and **Date** (default today)
5. **Status** — Draft / For Approval / Approved (default Draft)
6. **Approvers** (optional) — names + roles of who signs off (populates the approval-status table)

## B. Purpose & background
7. **Why does this implementation exist?** The business reason, in plain terms.
8. **Who are the users / stakeholders** it serves?

## C. Scope
9. **In scope** — what this implementation includes (bullet list).
10. **Out of scope** — what it explicitly does NOT include (protects the sign-off).
11. **Deferred / future** (optional) — things intentionally pushed to a later phase.

## D. Functional requirements (the core)
For each distinct feature/function, capture:
12. ★ **A short title** (e.g., "Instant search", "Category filtering", "Form submission to CRM").
13. ★ **What it must do** — the expected behavior in plain language.
14. **Priority** (optional, MoSCoW) — Must / Should / Could / Won't.
15. **Acceptance conditions** — how you'd know it's working. If you give rough conditions, the skill
    will phrase them as Given/When/Then criteria and assign IDs. Include edge cases you care about
    (empty results, no matches, service unavailable, invalid input).

> List as many features as the implementation has. Each becomes a numbered requirement (FR-01, …)
> with its own ID'd acceptance criteria (AC-01, …).

## E. Non-functional requirements
16. **Performance** expectations (load/response targets) — or leave blank to mark TODO.
17. **Accessibility** requirements (e.g., keyboard operable, WCAG target).
18. **Browser / device support** — which browsers and breakpoints must work.
19. **SEO / other** constraints (e.g., must not block indexing, must preserve existing URLs).

## F. Webflow specifics (shape the criteria)
20. **Is behavior verified on the published site, the Designer, or both?** (Custom site-wide/embed
    code only runs on publish — criteria should say where they're tested.)
21. **CMS-driven content?** Which collections feed the feature, and does new/edited content need a
    publish to appear?
22. **Custom code placement** (site-wide / page-level / embed) if known — informs realistic criteria.
23. **Webflow plan / platform limits** relevant to the feature (CMS item limits, form handling, etc.).

## G. Third-party / data (if applicable)
24. **External services** involved (e.g., Algolia, a CRM, a map provider) and what the user-visible
    behavior should be, including the **fallback** if the service is unavailable.
25. **Data handled**, especially any personal data, and any criteria around it (e.g., "no PII stored").

---

### Critical-field rule
The ★ fields (1, 2, and at least one feature with its title + expected behavior in §D) must be
answered before generating. Everything else may be filled with `[ASSUMPTION: …]` / `[TODO: …]`
placeholders if the user can't supply them.

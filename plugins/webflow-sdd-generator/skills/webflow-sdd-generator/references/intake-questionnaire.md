# SDD Intake Questionnaire

Present this to the user as a structured, fillable form. Group the fields, number them, and let the
user fill in what they know. Pull any answers already present in the conversation (notes, SOW,
brief) BEFORE asking. Then ask only for the missing **critical** fields (marked ★) and generate.

Tell the user: *"Fill in what you can. Anything you leave blank that's non-critical, I'll mark as an
explicit assumption in the doc so it's easy to spot and confirm later. For the starred (★) items I'll
need an answer before I can write a solid SDD."*

---

## A. Project identity
1. ★ **Solution / project name** (e.g., "Resource Hub Algolia Search")
2. ★ **Client name**
3. **Author / your name**
4. **Version** (default `0.1`) and **Date** (default today)
5. **Status** — Draft / For Review / Approved (default Draft)

## B. The problem
6. ★ **What problem is this solving?** In business terms — what's broken, slow, or impossible today, and for whom.
7. **Who are the affected users / stakeholders?** (site visitors, content editors, client marketing team, etc.)
8. **What does success look like?** (the business outcome, not the implementation)

## C. The approach
9. ★ **Chosen technical approach, in a sentence or two.** What are you actually building? (e.g., "Algolia InstantSearch wired to a synced CMS index, embedded on the Resources page.")
10. **Native vs. custom** — what's being done with native Webflow features vs. custom code, and why custom was chosen where it was.
11. **Alternatives considered / rejected** (optional but valuable for the appendix).

## D. Scope
12. **In scope** — bullet list of what this solution includes.
13. **Out of scope** — bullet list of what it explicitly does NOT include (prevents scope creep and protects sign-off).

## E. Functional requirements
14. **What must the solution do?** List discrete, testable capabilities ("Visitors can filter results by category"; "Editors can add a location via a CMS item"). These become the acceptance criteria.

## F. Webflow specifics
15. **Where does custom code live?** Site-wide (`</head>` / `</body>` in site settings), page-level settings, or element Embed(s)? Note any that apply.
16. **CMS collections involved** — which collections, key fields, reference/multi-reference fields, and rough item counts.
17. **Webflow plan / hosting tier** (Site plan: Basic / CMS / Business / Enterprise; account considerations). If unknown, say so — it affects CMS limits and code export.
18. **Publishing considerations** — custom domain, staging vs. production, anything about the publish flow that matters.

## G. Third-party dependencies
19. **External services / libraries** (e.g., Algolia, a CRM, a forms backend, a map provider). For each: what it does, **who owns the account / pays**, and the **plan tier**.
20. **API keys / credentials** — what keys are needed, their scope (public/search-only vs. admin), and where they'll be stored. (Do NOT paste secret values into the SDD.)

## H. Data flow
21. **What data moves, from where to where?** (e.g., "Form submission → serverless endpoint → CRM.") Describe the path.
22. **Does it handle personal data (PII)?** If so, what fields, and any retention or compliance notes.
23. **Failure handling** — what should happen if a third-party call fails (retry, user message, fallback)?

## I. Assumptions, constraints, risks
24. **Known constraints** — Webflow platform limits, timeline, budget, client environment, browser/device support.
25. **Assumptions** you're making (e.g., "Client provides the Algolia account").
26. **Known risks** — anything that could go wrong (service downtime, hitting CMS limits, key rotation, SEO/redirect risk for proxies).

## J. Acceptance criteria (optional — can be derived)
27. **How will the client confirm it's done and correct?** If left blank, derive these from the functional requirements (§E) as testable pass/fail statements.

---

### Critical-field rule
The ★ fields (1, 2, 6, 9 — and the existence/identity of any third-party service in §G if the
solution clearly involves one) must be answered before generating. Everything else may be filled
with `[ASSUMPTION: …]` / `[TODO: …]` placeholders if the user can't supply them.

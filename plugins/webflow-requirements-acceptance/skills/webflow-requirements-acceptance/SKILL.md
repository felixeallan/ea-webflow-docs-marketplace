---
name: webflow-requirements-acceptance
description: >
  Generate a client-ready Requirements & Acceptance Criteria Document (RACD) for a custom Webflow
  implementation, output as a brand-styled .docx. Use this skill whenever the user wants to define,
  document, or get client sign-off on what a Webflow build must do BEFORE development starts —
  requirements docs, acceptance criteria, "definition of done", a scope-and-requirements doc, a
  features-and-functions spec for approval, or the parent/anchor document that downstream QA test
  guides and client UAT derive from. Trigger on phrases like "requirements doc", "acceptance
  criteria", "definition of done", "what the client is signing off on", or "scope document for
  approval", for any custom Webflow feature (reverse proxy, interactive component, integration like
  Algolia, custom form/data integration). This is the approval anchor: its acceptance criteria are
  discrete, testable, and individually ID'd so QA and UAT can reference them. Use it for any
  approval-oriented requirements deliverable for a Webflow project.
---

# Webflow Requirements & Acceptance Criteria Document (RACD) Generator

Produce one client-ready **Requirements & Acceptance Criteria Document** per custom Webflow
implementation, delivered as a brand-styled **.docx**. This is the **anchor/parent document**: it
defines *what the client is approving* and *what "done" means*. Downstream artifacts — the QA testing
guide and the client UAT checklist — derive directly from the acceptance criteria here, so those
criteria must be written as **discrete, individually testable, ID'd statements**.

## What makes this document correct

- **Every acceptance criterion has a unique stable ID** (e.g., `AC-03`) and is phrased in
  **Given / When / Then** form. The ID is the contract: QA test cases and UAT sign-off rows reference
  it, giving end-to-end traceability. IDs must never be reused or renumbered once issued.
- **Every acceptance criterion belongs to a numbered functional requirement** (e.g., `FR-02`), and
  every functional requirement has at least one acceptance criterion. No orphans in either direction.
- **Criteria are testable and binary** — a tester can mark each pass or fail without judgment calls.
  Avoid vague verbs ("works well", "is fast"); state the observable condition ("results render in
  under 1 second on a published page").
- **It's an approval instrument**, written so a non-technical client stakeholder can read and approve
  it. Deep technical detail belongs in the SDD, not here; this document stays at the level of
  observable behavior and outcomes.

## Workflow

1. **Gather inputs** with the structured intake form in `references/intake-questionnaire.md`.
2. **Ask clarifying questions for critical gaps first, then generate.** Critical gaps are never
   invented (see Step 2). Non-critical gaps become visible `[ASSUMPTION: …]` / `[TODO: …]` placeholders.
3. **Write the content** following the mandated section structure below, applying Webflow-specific
   framing from `references/webflow-considerations.md` and the criteria-writing rules in
   `references/acceptance-criteria-guide.md`.
4. **Build the .docx** with the bundled builder.
5. **Present** the file.

## Step 1 — Gather inputs

Read `references/intake-questionnaire.md` and present it as a numbered, grouped fillable form. If the
user already supplied a brief, SOW, or an SDD for the same implementation, **extract answers from
that first** (the SDD's functional requirements map directly onto this document's requirements) and
ask only for what's missing.

## Step 2 — Handle missing inputs (ask first, then generate)

- **Critical fields** — implementation/solution name, client name, and at least one concrete
  functional requirement with its expected behavior. Never invent these; ask the user in one
  consolidated batch before generating.
- **Non-critical fields** — priority levels, edge-case criteria, target metrics. If the user can't
  supply them, generate with explicit inline `[ASSUMPTION: …]` or `[TODO: confirm …]` markers so gaps
  are visible for review. Never present an assumption as a settled fact — the client signs off on this.

## Step 3 — Write the content

ALWAYS use this section structure:

```
Title block: <Implementation name> — Requirements & Acceptance Criteria
             Client • Project • Version • Date • Author • Status (Draft / For Approval / Approved)

Approval status            (table: name • role • status • date — this is the approval anchor,
                            NOT a signature block)
1. Purpose & Background     (why this implementation exists, in plain business terms; who it's for)
2. Scope                    (In Scope / Out of Scope — explicit bullet lists; protects the sign-off)
3. Assumptions & Constraints(what's taken as given; Webflow plan/platform limits that bound the build)
4. Functional Requirements & Acceptance Criteria
                            (the core: each requirement = FR-ID + title + plain description + its
                            Given/When/Then acceptance criteria, each with an AC-ID)
5. Non-Functional Requirements
                            (performance, accessibility, browser/device support, SEO — each with
                            testable acceptance criteria where it makes sense)
6. Traceability Matrix      (auto-built table mapping every FR-ID → its AC-IDs; proves no orphans)
7. Out-of-Scope / Future Considerations  (optional; deferred items, to prevent scope creep)
```

Writing rules:
- Use Edgar Allan's voice: confident, direct, short sentences, active voice, accessible.
- Functional requirements use the `requirement` block type (see builder schema) so each renders with
  its ID, title, optional MoSCoW priority, description, and an ID-keyed Given/When/Then criteria table.
- Read `references/acceptance-criteria-guide.md` and follow its ID scheme and phrasing rules. This is
  the most important reference — the testability of every downstream doc depends on it.
- Read `references/webflow-considerations.md` so requirements and criteria reflect Webflow realities
  (publish vs. Designer behavior, CMS-driven content, custom-code placement, third-party/plan limits).
- The **Traceability Matrix** (section 6) uses the `traceability` block, which auto-compiles from all
  `requirement` blocks defined earlier — place it after all requirements.

## Step 4 — Build the .docx

Do not hand-roll docx XML. Use the bundled builder, which encodes the Edgar Allan brand style system
(fonts, colors, cover, header logo, tables, criteria styling) exactly.

```bash
cd /path/to/this/skill
npm install docx --prefix scripts 2>/dev/null || npm install -g docx
node scripts/build_racd_docx.js <content.json> <output.docx>
```

Prepare `content.json` per the schema at the top of `scripts/build_racd_docx.js` (title-block fields,
optional `approvals` rows, and an ordered `sections` array using the block types — especially
`requirement` and `traceability`). The builder applies all brand rules; see `references/ea-style.md`
to verify or extend styling. Do not invent other colors or fonts — the brand system is fixed.

Then validate:
```bash
python /mnt/skills/public/docx/scripts/office/validate.py <output.docx>
```
If validation fails, fix the content JSON (not the brand styling) and rebuild.

## Step 5 — Present

Save the `.docx` to the outputs directory and present it. Keep the closing message short.

---

## Reference files

- `references/intake-questionnaire.md` — structured intake form. Read in Step 1.
- `references/acceptance-criteria-guide.md` — ID scheme, Given/When/Then rules, testability checklist.
  Read before writing any criteria. **Most important reference.**
- `references/webflow-considerations.md` — Webflow realities that shape requirements and criteria.
- `references/ea-style.md` — exact EA brand tokens baked into the builder.
- `scripts/build_racd_docx.js` — Node builder: content.json → brand-styled docx.
- `assets/ea-logo-white.png` / `ea-logo-blue.png` — EA wordmark (white for cover, blue for header).
- `assets/ea-logo.svg` — vector source (docx uses the PNGs).

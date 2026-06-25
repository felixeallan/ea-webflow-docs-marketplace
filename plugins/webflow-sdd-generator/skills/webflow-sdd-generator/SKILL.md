---
name: webflow-sdd-generator
description: >
  Generate a complete, client-ready Solution Design Document (SDD) for a Webflow implementation,
  output as BOTH a .docx (Edgar Allan brand-styled) and a .md file. Use this skill whenever the
  user wants to document a Webflow solution, build an SDD, write up a technical approach or design
  doc for a Webflow project, or produce a client-facing design/approval document for a custom
  Webflow build — including reverse proxies, custom components (maps, calculators), third-party
  library integrations (Algolia, search/filtering), or custom form/data integrations. Trigger on
  phrases like "SDD", "solution design doc", "design document", "write up the solution", "document
  this Webflow build", "technical approach doc", or any request to produce a deliverable describing
  what a Webflow solution does and how it works, even if "SDD" is not said explicitly. The skill
  knows Webflow-specific concerns (custom code placement, CMS collections, plan limits, hosting) and
  separates a non-technical client summary from a technical appendix.
---

# Webflow Solution Design Document (SDD) Generator

Produce one polished SDD per Webflow implementation, delivered as two files with identical content:
a brand-styled **.docx** (for client delivery and sign-off) and a **.md** (for repos, Notion, and
internal editing). The document is written so a **non-technical client stakeholder can read and
approve it**, with all deep technical detail pushed into a clearly labeled **Technical Appendix**.

## Workflow at a glance

1. **Gather inputs** using the intake questionnaire (see `references/intake-questionnaire.md`).
2. **Ask clarifying questions** for any *critical* gaps before generating (do not silently invent
   core facts). Reasonable non-critical gaps may be filled with clearly marked `[ASSUMPTION: …]`.
3. **Write the SDD content** following the mandated section structure below, applying the
   Webflow-specific guidance in `references/webflow-considerations.md`.
4. **Generate both files**: build the `.md` first (it is the source of truth for content), then
   produce the brand-styled `.docx` by running the build script.
5. **Present both files** to the user.

---

## Step 1 — Gather inputs

The skill is driven by a **structured intake questionnaire**. Read
`references/intake-questionnaire.md` and present it to the user as a fillable form (grouped, numbered
fields). The questionnaire collects: project/client identity, the problem being solved, the chosen
approach, scope, functional requirements, Webflow specifics (custom code placement, CMS collections,
plan tier), third-party dependencies, data flow, assumptions/constraints, risks, and acceptance
criteria.

If the user has already supplied notes, an SOW, or a brief earlier in the conversation, **extract
answers from that first** and only ask for what is genuinely missing.

## Step 2 — Handle missing inputs

Behavior when inputs are incomplete: **ask clarifying questions first, then generate.** Specifically:

- **Critical fields** (project name, client name, the problem being solved, the chosen technical
  approach, and any third-party services involved) — never invent these. If missing, ask the user
  before generating. A single consolidated batch of questions is preferable to many round-trips.
- **Non-critical fields** (e.g., a specific plan tier, exact retention window, a minor edge case) —
  if the user can't or won't supply them, generate the doc with an explicit inline placeholder in
  the format `[ASSUMPTION: <stated assumption>]` or `[TODO: confirm <thing>]` so gaps are visible
  and reviewable rather than hidden.

Never present an assumption as an established fact. The client is signing off on this document.

## Step 3 — Write the SDD content

ALWAYS use this exact top-level section structure. Sections 1–9 are the **client-facing** body
(plain language, minimal jargon). Section 10 is the **Technical Appendix** where implementation
detail lives. Any time a client-facing section would otherwise require deep technical detail,
summarize it in plain language in the body and move the detail into the matching appendix subsection,
adding a pointer like *"See Appendix A.2 for the technical detail."*

```
Title block: <Solution name> — Solution Design Document
             Client • Project • Version • Date • Author • Status (Draft / For Review / Approved)

1. Solution Overview & Purpose      (what problem this solves, in business terms; who benefits)
2. Scope                            (In Scope / Out of Scope — explicit bullet lists)
3. Functional Requirements          (numbered, testable "the solution will…" statements)
4. Technical Approach               (plain-language summary of HOW; native vs. custom trade-offs;
                                     where it lives in Webflow — flag detail → Appendix)
5. Third-Party Dependencies         (services, accounts, who owns/pays, plan tiers, key handling)
6. Data Flow                        (plain-language narrative of where data goes; diagram description;
                                     PII note — flag detail → Appendix)
7. Assumptions & Constraints        (including Webflow plan/platform limitations)
8. Risks & Mitigations              (table: risk • likelihood • impact • mitigation)
9. Acceptance Criteria              (numbered, testable pass/fail statements derived from §3)
10. Technical Appendix              (clearly labeled; safe to omit from a client exec summary)
    A. Implementation Detail        (custom code placement: site-wide / page / embed; CMS schema)
    B. Integration Detail           (endpoints, auth model, sync mechanism, rate limits, fallback)
    C. Data Flow Detail             (field mapping, payload shapes, retention/PII handling)
    D. Environment & Config         (publishing/hosting implications, custom domain, env values)
Sign-off block                      (Client name, signature, date — for the For Review/Approved flow)
```

Writing rules:

- **Client-appropriate framing.** Body sections (1–9) avoid jargon; when a technical term is
  unavoidable, gloss it in one phrase. Use Edgar Allan's voice: confident, direct, short sentences,
  active voice, technical-but-accessible.
- **Flag the split.** Every section that has corresponding appendix detail must say so explicitly
  with a pointer. The appendix carries a one-line note at its top: *"This appendix is intended for
  technical reviewers and maintainers and may be omitted from a client executive summary."*
- **Derive acceptance criteria from functional requirements.** §9 must trace back to §3 — each
  acceptance criterion should map to one or more functional requirements. Keep them objectively
  testable (pass/fail), not aspirational.
- **Webflow awareness is mandatory.** Read `references/webflow-considerations.md` and ensure the
  Technical Approach, Assumptions/Constraints, and Appendix actively address: where custom code
  lives (site-wide `</head>`/`</body>` vs. page-level vs. element Embed, 10k-char embed limit),
  CMS collections and dynamic content (item/collection limits, reference fields), native vs. custom
  trade-offs, hosting/publishing implications (staging vs. publish, custom domain, SSL, export), and
  Webflow plan/platform limitations relevant to the chosen approach.
- **Risks** are a real table, not platitudes — surface the genuine failure modes for the solution
  type (e.g., third-party service downtime, API key ownership, CMS limit ceilings, proxy/SSL).

## Step 4 — Generate both files

1. **Write the Markdown** to `sdd.md` following the structure above. This is the content source of
   truth. Use proper Markdown headings (`#`, `##`, `###`), tables, and lists. Put assumptions inline
   as `[ASSUMPTION: …]`.

2. **Build the styled `.docx`.** Do not hand-roll docx XML. Use the bundled builder, which encodes
   the Edgar Allan brand style system (fonts, colors, spacing, table styling, cover page, headers)
   exactly. The builder reads a JSON content file and emits the `.docx`.

   ```bash
   cd /path/to/this/skill
   npm install docx --prefix scripts 2>/dev/null || npm install -g docx
   node scripts/build_sdd_docx.js <content.json> <output.docx>
   ```

   Prepare `content.json` per the schema documented at the top of `scripts/build_sdd_docx.js`
   (title block fields + an ordered array of section objects). The builder applies all EA brand
   rules; see `references/ea-style.md` for the exact token values it uses if you need to verify or
   extend styling. **Do not invent different colors or fonts** — the brand system is fixed.

3. **Validate** the docx:
   ```bash
   python /mnt/skills/public/docx/scripts/office/validate.py <output.docx>
   ```
   If validation fails, report the error and fix the content JSON (not the brand styling).

## Step 5 — Present

Save both files to the outputs directory and present them together, `.docx` first (it's the primary
deliverable), then the `.md`. Keep the closing message short.

---

## Reference files

- `references/intake-questionnaire.md` — the structured form to collect inputs. Read in Step 1.
- `references/webflow-considerations.md` — Webflow-specific concerns to weave into the SDD. Read
  before writing the Technical Approach and Appendix.
- `references/ea-style.md` — the exact Edgar Allan brand tokens (colors, fonts, type scale, table
  and layout rules) baked into the docx builder. Read only if verifying or extending styling.
- `scripts/build_sdd_docx.js` — Node builder that turns `content.json` into the brand-styled docx.
- `assets/ea-logo-white.png` / `assets/ea-logo-blue.png` — official EA wordmark (white for the blue
  cover panel, blue for the light page header). Rendered onto the docx by the builder.
- `assets/ea-logo.svg` — vector source of the wordmark (not embedded directly; docx uses the PNGs).

---
name: webflow-qa-test-plan
description: >
  Generate a QA Test Plan document for a custom Webflow implementation, output as a brand-styled
  .docx. Use this skill whenever the QA team needs to know how to test an implementation — test
  plans, test cases, QA testing guides, "how do we test this", test scripts, a test checklist, or
  what to look out for when verifying a build. Trigger on phrases like "QA test plan", "test cases",
  "testing guide", "how should QA test this", "write up the testing", or any request to produce a
  document that tells QA how to verify a Webflow feature (reverse proxy, interactive component,
  integration like Algolia, custom form/data integration). This skill most often runs inside the same
  agent that just built the implementation, so it should derive test cases from the available context
  — the Requirements & Acceptance Criteria (RACD) and the implementation itself — rather than
  interrogating the user. Use it for any QA/testing deliverable for a Webflow project, even if "test
  plan" is not said explicitly.
---

# Webflow QA Test Plan Generator

Produce one QA Test Plan per custom Webflow implementation, delivered as a brand-styled **.docx**.
The document tells the QA team **how to test the implementation, what to verify, and what to watch
out for** — clear enough that someone who didn't build the feature can execute it.

## How this skill is used (read first)

This skill **usually runs inside the same agent that just built the implementation**, so it already
has the context: the Requirements & Acceptance Criteria Document (RACD), the code/configuration that
was written, the integration points, and the edge cases handled during the build. **Use that context
— don't interrogate the user from scratch.** Pull what you need from the conversation and the
artifacts already in scope; ask the user only if something *critical* is missing (see Step 1).

## Where test cases come from (the method)

Use the **RACD acceptance criteria as the spine, and implementation context to fill the edges** —
this is what makes the plan both complete and realistic:

1. **One test case per acceptance criterion.** For every acceptance criterion in the RACD (each has
   an `AC-ID`), write a functional test case that verifies it and records the `AC-ID` in the test
   case's "Verifies" field. This gives end-to-end traceability: requirement → criterion → test, and
   feeds the coverage matrix at the end. Convert the criterion's Given/When/Then directly into
   preconditions, steps, and expected result.
2. **Edge, negative, and regression cases from the implementation.** The building agent knows where
   things can break — empty states, error/timeout handling, invalid input, rate limits, fallbacks,
   things that interact with existing site behavior. Add these as extra test cases (type `Edge`,
   `Regression`, or `Exploratory`). They typically have no single `AC-ID` and appear as untraced
   cases in the coverage matrix — that's expected and good.
3. **Non-functional cases** (performance, accessibility, browser/device) from the RACD's
   non-functional criteria and from what the build actually touches.

If there is **no RACD** in context, derive the plan from the implementation context directly and note
in the Overview that no formal acceptance criteria were available, so coverage is behavior-based.

## Step 1 — Assemble inputs from context

Gather, in order of preference, from what's already available to the agent:
- The **RACD** (functional + non-functional requirements and their `AC-ID` acceptance criteria).
- The **implementation**: what was built, where custom code lives, integrations, data flow, and the
  edge cases handled.
- The **project metadata**: implementation name, client, project, version, author, date.

**Ask the user only if a critical input is missing** — specifically the implementation/solution name
and at least enough understanding of the feature to write meaningful tests. For non-critical gaps
(exact environment string, a target metric, a browser list), generate with explicit inline
`[ASSUMPTION: …]` / `[TODO: …]` markers rather than stalling. See `references/intake-checklist.md` for
the short list of what to confirm vs. assume.

## Step 2 — Write the content

ALWAYS use this section structure:

```
Title block: <Implementation name> — QA Test Plan
             Client • Project • Version • Date • Author • Status (Draft / Ready for QA / In Progress / Complete)

1. Overview & Scope         (what's being tested, what isn't; which RACD/version it derives from)
2. Test Environment & Setup (where to test — published site vs. Designer, custom domain vs. staging,
                            browsers/devices, test data, accounts/credentials needed, how to reset state)
3. Test Approach            (types of testing included: functional, edge/negative, regression,
                            non-functional; how cases are organized; entry/exit criteria if useful)
4. Test Cases               (grouped into suites; each case = ID, title, priority, type, Verifies
                            (AC-ID), environment, preconditions, numbered steps, expected result, notes)
5. Watch-Outs / Known Risks (Webflow-specific gotchas and fragile areas the builder flags for QA)
6. Coverage Matrix          (auto-built: every AC-ID → the test case(s) covering it; untraced
                            exploratory cases listed separately)
7. Defect Reporting         (optional: what to capture when logging a bug — steps, env, expected vs.
                            actual, screenshot; where to file)
```

Writing rules:
- Test cases use the `testcase` block (see builder schema). **No results/status column** — execution
  results are tracked elsewhere (the doc gives steps + expected result only).
- Steps are concrete and ordered; expected results are observable and binary (pass/fail), never vague.
- Record the `AC-ID`(s) each functional case verifies in `traces` so the coverage matrix compiles.
- Group cases into `suite` bands by feature area (e.g., "Search", "Filtering", "Resilience").
- Read `references/test-case-guide.md` for the house style of a good test case and the case-ID scheme.
- Read `references/webflow-considerations.md` so environment, steps, and watch-outs reflect Webflow
  realities (publish vs. Designer, CMS publish-to-appear, custom-code placement, third-party limits).
- Put the `coverage` block in section 6, after all test cases — it auto-compiles from them.

## Step 3 — Build the .docx

Do not hand-roll docx XML. Use the bundled builder, which encodes the Edgar Allan brand style system
(fonts, colors, cover, header logo, tables, test-case styling) exactly.

```bash
cd /path/to/this/skill
npm install docx --prefix scripts 2>/dev/null || npm install -g docx
node scripts/build_qatp_docx.js <content.json> <output.docx>
```

Prepare `content.json` per the schema at the top of `scripts/build_qatp_docx.js` (title-block fields
+ ordered `sections` using the block types — especially `testcase`, `suite`, and `coverage`). The
builder applies all brand rules; see `references/ea-style.md` to verify or extend styling. Do not
invent other colors or fonts — the brand system is fixed.

Validate:
```bash
python /mnt/skills/public/docx/scripts/office/validate.py <output.docx>
```
If validation fails, fix the content JSON (not the brand styling) and rebuild.

## Step 4 — Present

Save the `.docx` to the outputs directory and present it. Keep the closing message short.

---

## Reference files

- `references/test-case-guide.md` — what a good QA test case looks like, the TC-ID scheme, how to
  turn a Given/When/Then acceptance criterion into a test case. Read before writing cases.
- `references/intake-checklist.md` — the short list of what to confirm with the user vs. safely assume,
  given the skill usually has implementation context.
- `references/webflow-considerations.md` — Webflow realities that shape environment, steps, watch-outs.
- `references/ea-style.md` — exact EA brand tokens baked into the builder.
- `scripts/build_qatp_docx.js` — Node builder: content.json → brand-styled docx.
- `assets/ea-logo-white.png` / `ea-logo-blue.png` — EA wordmark (white for cover, blue for header).
- `assets/ea-logo.svg` — vector source (docx uses the PNGs).

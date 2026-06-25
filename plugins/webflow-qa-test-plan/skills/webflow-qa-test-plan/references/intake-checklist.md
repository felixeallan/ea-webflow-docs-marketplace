# Intake Checklist (context-first)

This skill usually runs inside the agent that built the implementation, so most inputs are already
available. Do NOT run a full questionnaire. Instead, assemble from context, then confirm/assume the
short list below.

## Pull from context first
- **RACD** — functional + non-functional requirements and their `AC-ID` acceptance criteria. This is
  the spine; one test case per acceptance criterion.
- **Implementation** — what was built, where custom code lives (site-wide / page / embed), CMS
  collections involved, third-party integrations, data flow, and the edge cases handled during build.
- **Project metadata** — implementation name, client, project, version, author, date.

## Confirm with the user ONLY if critical and missing
- **Implementation / solution name** (needed for the title). If genuinely unknown, ask.
- **Enough understanding of the feature to write meaningful tests.** If the context doesn't actually
  describe the behavior, ask a targeted question rather than guessing.

## Safe to assume (mark inline, don't block)
For anything non-critical that's missing, generate with a visible marker rather than stalling:
- Test environment string (browsers, domain) → `[ASSUMPTION: tested on the published custom domain in
  latest Chrome/Safari/Firefox/Edge]`, adjust if the build implies otherwise.
- Performance / numeric targets not in the RACD → `[TODO: confirm target]`.
- Exact test data → choose a sensible realistic example and state it.
- Client/project/author/version → reasonable defaults or `[TODO]`, never invent a real client name.

## Principle
Bias toward producing a complete, useful plan from context. Every assumption must be visible and
reviewable — never present an assumed environment or target as a confirmed fact. Ask the user at most
one consolidated question, and only when the plan can't be written without it.

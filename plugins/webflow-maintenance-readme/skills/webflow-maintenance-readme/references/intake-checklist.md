# Intake Checklist (context-first)

This skill usually runs inside the agent that built the implementation, so most inputs are already
available. Do NOT run a full questionnaire. Assemble from context, then confirm/assume the short list
below.

## Pull from context first
- **Implementation** — what was built; where custom code lives (site-wide / page-level / Embed); CMS
  collections and fields; third-party integrations; data flow; environment values and where secrets
  live; decisions and gotchas from the build.
- **SDD** (if present) — technical approach, dependencies, environment/config map onto this README.
- **Project metadata** — implementation name, client, Webflow site/project, repo or code location.

## Confirm with the user ONLY if critical and missing
- **Implementation / solution name** (for the title). If genuinely unknown, ask.
- **Where the code lives / how to change it** — if the context doesn't actually reveal the locations
  and the likely edits, ask a targeted question. Without this, the README can't do its job.

## Safe to assume (mark inline, don't block)
For non-critical gaps, generate with a visible marker rather than stalling:
- Webflow plan tier not stated → `[TODO: confirm plan]`.
- Contact names / account owners not in context → `[TODO: confirm owner]`. **Never invent a real
  name, email, URL, or credential.**
- Last-updated date → use today's date.
- Repo location unknown → state "custom code lives in Webflow only" if that's the case, else `[TODO]`.

## Hard rules
- **Never output a secret value** (API key, token, password). Reference where it's stored instead.
- **Never guess account ownership or contacts.** Use `[TODO: confirm]`.
- Bias toward producing a complete, usable README from context; keep every assumption visible.
- Ask at most one consolidated question, and only when the README can't be written without it.

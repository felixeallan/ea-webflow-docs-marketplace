---
name: webflow-maintenance-readme
description: >
  Generate a Handoff / Maintenance README (single .md file) for a custom Webflow implementation. Use
  this skill whenever someone needs documentation that lets a future developer maintain, update, or
  troubleshoot a build without reverse-engineering it — handoff docs, maintenance guides, a runbook, a
  "how do I edit/update this" doc, a README for a custom feature, or notes for whoever inherits the
  project. Trigger on phrases like "handoff doc", "maintenance README", "how to maintain this", "write
  the README", "handoff notes", "runbook", or "how does someone update this later", for any custom
  Webflow feature (reverse proxy, interactive component, integration like Algolia, custom form/data
  integration). This skill most often runs inside the agent that just built the implementation, so it
  derives content from available context (the implementation, the SDD, project metadata) rather than
  interrogating the user. Output is a single Markdown file aimed at future maintainers.
---

# Webflow Handoff / Maintenance README Generator

Produce a single **Markdown** file that lets a future developer maintain the implementation without
reverse-engineering it. This is the document the client most often keeps long-term, so it must stand
on its own.

**Primary audience: future maintainers** — your developers, the client's developers, or you in six
months. The body is technical. A short plain-language **"What this is"** header sits up top so a
non-technical client who keeps the file can orient themselves, but the document does not water down
the technical detail maintainers need.

**Output: one `.md` file only.** No `.docx`, no styling, no assets — Markdown that reads well in a
repo, Notion, or a Webflow project doc.

## How this skill is used (read first)

This skill **usually runs inside the same agent that just built the implementation**, so it already
has the context: the code/configuration written, where custom code lives, the integrations and keys,
the data flow, and the decisions made during the build. **Use that context — don't interrogate the
user.** Pull from the conversation and the artifacts already in scope (especially an SDD if one
exists); ask the user only if something *critical* is missing.

## Step 1 — Assemble inputs from context

Gather, in order of preference, from what's already available:
- The **implementation**: what was built; where custom code lives (site-wide `</head>`/`</body>`,
  page-level, or Embed); CMS collections and fields involved; third-party integrations; data flow;
  environment values and where secrets live; and any decisions/gotchas surfaced while building.
- The **SDD** (if present): its technical approach, dependencies, and environment/config sections map
  directly onto this README's sections.
- **Project metadata**: implementation name, client, Webflow site/project, repo or code location.

**Ask the user only if a critical input is missing** — see `references/intake-checklist.md` for the
short confirm-vs-assume list. The critical items are the implementation name and enough of the
"where the code lives / how to change it" detail to make the README actually usable. For non-critical
gaps (a contact name, an exact plan tier), generate with visible `[ASSUMPTION: …]` / `[TODO: …]`
markers rather than stalling. **Never invent a real credential, URL, account owner, or contact** —
mark those as `[TODO: confirm]`.

## Step 2 — Write the README

Read `references/readme-structure.md` for the full section-by-section guidance and
`references/webflow-considerations.md` for the Webflow-specific maintenance realities to capture.
Follow this structure:

```
# <Implementation name> — Maintenance & Handoff README

What this is            (2–4 plain-language sentences a non-technical client can read: what the
                        feature does and who to contact. The only non-technical section.)
At a glance             (quick-reference table: Webflow site, plan, where code lives, integrations,
                        repo/code location, last updated)
1. Overview             (what was built and how it works, briefly, for a developer)
2. Where the code lives (EXACT locations: site-wide vs. page-level vs. Embed; file/repo paths;
                        which Webflow page(s); CMS collections touched)
3. How to make common edits   (the most-likely future changes, each as concrete steps — e.g. add a
                        CMS item, change a label, adjust styling, update copy)
4. Configuration & credentials (env values, API keys and their SCOPE, where secrets live — never the
                        secret values themselves; who owns each account)
5. Dependencies         (third-party services/libraries, versions, plan tiers, account ownership)
6. Build, deploy & publish    (how changes go live: Webflow publish flow, any external build/deploy
                        step, staging vs. production, cache/CDN notes)
7. Troubleshooting & gotchas  (symptom → cause → fix table; the false-defects and fragile spots)
8. Maintenance tasks    (recurring upkeep: key rotation, dependency updates, quota monitoring)
9. Contacts & handoff   (who built it, who owns which account, where to escalate)
```

Writing rules:
- Lead the "What this is" header with plain language; everything after section 1 is for developers.
- **Be concrete in section 2 and 3** — a maintainer should be able to act from the steps alone. Name
  the exact Webflow location ("Page Settings → Custom Code on the /resources page"), repo path, or
  collection. Vague locations defeat the document's purpose.
- **Security**: list what credentials exist, their scope, and where they're stored — but never the
  secret values. Use `[TODO: confirm owner]` rather than guessing account ownership.
- Address the Webflow realities from `references/webflow-considerations.md` (publish-to-go-live, code
  not running in the Designer, CMS limits, custom-domain/SSL, export caveats, CDN cache).
- Keep it skimmable: short sections, tables for at-a-glance and troubleshooting, real paths and names.

## Step 3 — Output the file

Write the document to a single `.md` file named after the implementation (e.g.
`resource-hub-search-MAINTENANCE.md`) in the outputs directory, then present it. No build step is
required — it's plain Markdown. Keep the closing message short.

---

## Reference files

- `references/readme-structure.md` — section-by-section guidance on what to put in each part and the
  level of concreteness required. Read before writing.
- `references/intake-checklist.md` — the short list of what to confirm with the user vs. safely
  assume, given the skill usually has implementation context.
- `references/webflow-considerations.md` — Webflow-specific maintenance realities to capture.

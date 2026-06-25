# Maintenance README — Structure Guide

The test of this document: a developer who did **not** build the feature can open it and maintain,
update, or troubleshoot the implementation without reverse-engineering it. Be concrete. Vague
locations and hand-wavy steps defeat the purpose.

## Title & "What this is"

- Title: `# <Implementation name> — Maintenance & Handoff README`.
- **What this is** — 2–4 plain-language sentences for a non-technical client who keeps the file:
  what the feature does, where it appears on the site, and who to contact. This is the ONLY
  non-technical section; keep it short and jargon-free.

## At a glance (quick-reference table)

A small table a maintainer can scan in five seconds:

| Item | Value |
|------|-------|
| Webflow site | (site name / `.webflow.io` + custom domain) |
| Webflow plan | (Basic / CMS / Business / Enterprise) |
| Where custom code lives | (site-wide / page-level on which page / Embed) |
| Integrations | (Algolia, CRM, etc.) |
| Code / repo location | (repo URL or "in Webflow custom code only") |
| Last updated | (date + by whom) |

## 1. Overview

A short developer-level description of what was built and how it works end to end — enough to form a
mental model. A few sentences or a short list. Link to the SDD if one exists for the full design.

## 2. Where the code lives (be exact)

The single most important section. For each piece of custom code, state the **exact** location:
- Site-wide code → "Project Settings → Custom Code, before `</head>`" (or `</body>`).
- Page-level code → "Page Settings → Custom Code on the `/resources` page".
- Embed → "Embed element inside the `Search` section on the `/resources` page".
- External code → repo URL + file path (e.g. `src/search/instantsearch.js`), and how it's loaded
  (CDN, build step, script tag).
- CMS → which collection(s) and the key fields the feature reads/writes.
List every location; a maintainer should never have to hunt.

## 3. How to make common edits

Anticipate the changes a client or future dev will most likely need, and give concrete steps for
each. Typical entries:
- Add / edit / remove a content item (which CMS collection, which fields, publish to go live).
- Change a label, heading, or piece of copy (exact location).
- Adjust styling (where the CSS lives; class names or variables to touch).
- Change a configuration value (which line / setting).
Each edit = a short numbered procedure ending with how to make it live (usually "publish the site").

## 4. Configuration & credentials

- List every config value and environment variable the feature needs, what it's for, and **where it
  lives** (Webflow custom code, a serverless env, a `.env`, the third-party dashboard).
- For API keys, state the **scope** (public/search-only vs. admin/write) and where each is stored.
- **Never write the secret values themselves.** Reference the vault/dashboard where they live.
- Note **account ownership** for each credential. If unknown, `[TODO: confirm owner]` — never guess.

## 5. Dependencies

Table of third-party services and libraries: name, what it does, version (if pinned), plan tier, and
who owns/pays for the account. Flag anything that will eventually need attention (a trial tier, a key
that expires, a library that needs updates).

## 6. Build, deploy & publish

How a change actually goes live:
- Webflow publish flow (Designer → Publish → which domain).
- Any external build/deploy step (serverless function, sync job) and how to run it.
- Staging (`.webflow.io`) vs. production custom domain.
- CDN/cache note: a hard refresh may be needed after publish to see changes.

## 7. Troubleshooting & gotchas

A symptom → cause → fix table covering the real failure modes and false-defects:

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Feature works in Designer preview but not live | custom code only runs on publish | test on the published site |
| New content not showing | site not republished | publish the site |
| Change not visible after publish | CDN cache | hard refresh / wait for cache |
| Third-party feature intermittently failing | rate limit / quota | check the service dashboard |

Add the gotchas specific to THIS build that the agent encountered while building it.

## 8. Maintenance tasks

Recurring upkeep so nothing rots silently: API key rotation cadence, dependency/library updates,
quota or usage monitoring, and anything time-bound (cert, trial, plan limit approaching).

## 9. Contacts & handoff

Who built it, who owns each third-party account, and where to escalate. Use `[TODO: confirm]` for any
contact not known from context — do not invent names or emails.

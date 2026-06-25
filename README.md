# Edgar Allan — Webflow Documentation Toolkit (Claude Code marketplace)

Three Claude Code skills that generate client-ready documentation for custom Webflow
implementations, all output as Edgar Allan brand-styled `.docx`:

| Plugin | What it produces | Role in the lifecycle |
|--------|------------------|------------------------|
| `webflow-sdd-generator` | Solution Design Document (`.docx` + `.md`) | Design — how the solution works |
| `webflow-requirements-acceptance` | Requirements & Acceptance Criteria (`.docx`) | Approval anchor — defines "done", ID'd testable criteria |
| `webflow-qa-test-plan` | QA Test Plan (`.docx`) | Verification — test cases derived from the RACD's acceptance criteria |
| `webflow-maintenance-readme` | Handoff / Maintenance README (`.md`) | Handoff — how to maintain & troubleshoot the build |

The three chain together: the RACD's acceptance-criteria IDs (`AC-01`, …) flow into the QA Test
Plan's coverage matrix, and an SDD's functional requirements map onto the RACD's requirements.

## Install

In Claude Code, add this marketplace, then install the plugins you want.

```
# add the marketplace (replace with your repo once pushed to GitHub)
/plugin marketplace add your-org/ea-webflow-docs-marketplace

# install all four
/plugin install webflow-sdd-generator@ea-webflow-docs
/plugin install webflow-requirements-acceptance@ea-webflow-docs
/plugin install webflow-qa-test-plan@ea-webflow-docs
/plugin install webflow-maintenance-readme@ea-webflow-docs
```

After installing, run `/reload-plugins` (or restart Claude Code) so the skills become available in
the current session. You can also browse and install interactively by typing `/plugin` and going to
the Discover tab once the marketplace is added.

During local development you can add the marketplace from a local path instead of GitHub:

```
/plugin marketplace add /absolute/path/to/ea-webflow-docs-marketplace
```

## Requirements

Each skill builds its `.docx` with a bundled Node script that depends on the `docx` npm package.
The skills install it on demand (`npm install docx --prefix scripts`) the first time they run, so
**Node.js must be available** in the environment where Claude Code executes. The `.docx` validation
step uses the Claude Code `docx` skill's validator if present; it's optional.

## How the skills trigger

These are auto-triggering skills — you don't have to call them by name. Ask naturally inside a
project, e.g.:

- "Write up the solution design for this reverse-proxy implementation."
- "Generate the requirements and acceptance criteria for client sign-off."
- "Create a QA test plan for what we just built."

Each skill will pull from available context (an existing RACD, the implementation, project metadata)
and ask only for genuinely missing critical inputs.

## Repository layout

```
ea-webflow-docs-marketplace/
├── .claude-plugin/
│   └── marketplace.json          # marketplace catalog
└── plugins/
    ├── webflow-sdd-generator/
    │   ├── .claude-plugin/plugin.json
    │   └── skills/webflow-sdd-generator/   (SKILL.md, references/, scripts/, assets/)
    ├── webflow-requirements-acceptance/
    │   ├── .claude-plugin/plugin.json
    │   └── skills/webflow-requirements-acceptance/
    ├── webflow-qa-test-plan/
    │   ├── .claude-plugin/plugin.json
    │   └── skills/webflow-qa-test-plan/
    └── webflow-maintenance-readme/
        ├── .claude-plugin/plugin.json
        └── skills/webflow-maintenance-readme/   (SKILL.md, references/)
```

## Validate before pushing

If you have the Claude Code CLI:

```
claude plugin validate ./plugins/webflow-sdd-generator
claude plugin validate ./plugins/webflow-requirements-acceptance
claude plugin validate ./plugins/webflow-qa-test-plan
```

## Versioning

Bump the `version` field in each plugin's `.claude-plugin/plugin.json` when you change a skill —
Claude Code uses it to detect updates. Then run `/plugin marketplace update ea-webflow-docs` on
client machines to pull changes.

# Webflow Considerations for Requirements & Acceptance Criteria

This is an approval/requirements document, not a technical design — keep it at the level of
**observable behavior**. But the behavior you promise must be realistic on Webflow, and the criteria
must say **where** they're verified. Weave these in.

## 1. Published site vs. Designer (critical for testability)

Custom code placed site-wide (before `</head>`/`</body>`) or in an Embed runs on the **published
site** (and the `.webflow.io` staging domain) — **not** inside the Designer canvas. So acceptance
criteria for anything custom must specify they're verified **on the published site**, e.g.:
*"…Then, on the published site, results render without a page reload."* Writing a criterion that
implies it's testable in the Designer when it isn't will fail QA for the wrong reason.

## 2. CMS-driven content

If a feature is powered by a CMS collection, criteria should reflect that:
- New or edited CMS items typically appear only **after a site publish** (or an API-driven update).
  A criterion like "a newly added resource appears in results" should say "…after the site is
  published."
- Be explicit about which collection and field drives the behavior so the test uses real data.
- CMS item/collection limits are plan-bound; if a feature depends on volume (e.g., indexing all
  items), note the ceiling as a constraint in Section 3, not as a vague risk.

## 3. Native vs. custom behavior

If a requirement is met with **native** Webflow features (interactions, native forms, conditional
visibility, CMS filtering), criteria can be straightforward. If it relies on **custom code**, criteria
should anchor to the published-site behavior and any third-party dependency. The client doesn't need
the implementation detail here — but the *behavior* promised must match what the chosen approach can
actually deliver.

## 4. Forms & submissions

If the feature is a form:
- State where submissions go (Webflow form storage, email, or a custom endpoint / external service).
- Cover the success path AND the failure path as separate criteria (network error, validation error,
  spam/honeypot). Each is its own AC.
- Note any native Webflow form submission limits (plan-bound) as a constraint if relevant.

## 5. Hosting / publishing & SEO

- Behavior may differ between the staging `.webflow.io` domain and the production custom domain;
  criteria should name the environment when it matters.
- If SEO is in scope, add non-functional criteria such as preserving existing URLs / redirects, not
  blocking indexing, and correct canonical/meta behavior on the published site.

## 6. Third-party services

For Algolia / CRMs / maps / form backends, the client-facing criteria are about **user-visible
behavior and resilience**, not keys or sync mechanics (those live in the SDD):
- Success: the feature returns/sends the expected result.
- Resilience: define what the user sees if the service is down or rate-limited (e.g., a graceful
  fallback list or message) — as its own AC.

## 7. Plan / platform limits to record as constraints

CMS item and collection limits, native form submission limits, no native server-side environment
(server logic needs an external service), and any third-party quotas. Put the ones that bound this
build in Section 3 (Assumptions & Constraints) so the client approves them explicitly.

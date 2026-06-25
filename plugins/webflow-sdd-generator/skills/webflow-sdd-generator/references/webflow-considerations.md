# Webflow-Specific Considerations for the SDD

Weave these concerns into the **Technical Approach (§4)**, **Assumptions & Constraints (§7)**,
**Risks (§8)**, and the **Technical Appendix (§10)**. Don't bolt them on — address the ones that
actually apply to the chosen approach. Keep the body plain-language; put mechanics in the appendix.

## 1. Where custom code lives

Webflow has three placement options, and the SDD should state explicitly which one(s) the solution uses and why:

- **Site-wide** — Project Settings → Custom Code, injected before `</head>` or before `</body>` on
  every page. Best for global libraries, analytics, shared scripts. Note: site-wide code only runs
  on the **published** site (and on the `.webflow.io` staging domain), not in the Designer canvas.
- **Page-level** — individual Page Settings → Custom Code. Scopes code to one page; preferred when a
  library (e.g., a map or search widget) is only needed on a single page for performance.
- **Element Embed** — an Embed component placed in the canvas. Renders inline where placed. **Hard
  limit ~10,000 characters per embed**; large scripts must be loaded from an external/CDN source or
  split. Embeds DO render a preview in the Designer.

Flag the trade-off: more site-wide code = heavier global load; page-level/embed = scoped but must be
re-added if the page is rebuilt.

## 2. CMS collections & dynamic content

- State which **collections** the solution reads from or writes to, the key **fields**, and
  **reference / multi-reference** relationships.
- Note **CMS limits** by plan: item counts per collection and total CMS items are plan-bound
  (Basic has no CMS; CMS/Business/Enterprise differ). If the solution depends on item volume
  (e.g., indexing all items into Algolia), call out the ceiling as a constraint and risk.
- **Dynamic embeds**: Embeds inside a Collection List can inject CMS field values into scripts — useful
  for passing item data to custom code, but the field must be available on that page/collection.
- **Publishing**: CMS changes and content edits require a site publish to go live (or use the API).

## 3. Native vs. custom trade-offs

For each capability, note whether it's built with **native Webflow** (interactions, native forms,
CMS filtering, conditional visibility) or **custom code**, and justify custom where used. Native is
easier for the client to maintain and survives redesigns; custom is more powerful but becomes a
maintenance dependency. The SDD should make this trade-off visible so the client understands what
they're signing up to maintain.

## 4. Hosting / publishing implications

- **Webflow hosting** vs. **export**: Site plans host on Webflow's infra (Fastly CDN, SSL managed).
  Code **export** is available on some plans but **excludes CMS/forms hosting** and breaks dynamic
  content — relevant if a reverse proxy or self-hosting is involved.
- **Custom domain & SSL** — managed by Webflow; note if the approach (e.g., reverse proxy) changes
  how the domain or SSL is handled.
- **Staging vs. production** — `.webflow.io` staging domain reflects the last publish; the production
  custom domain may differ. QA should specify which environment.
- **Reverse proxy specifics** — if proxying Webflow behind another origin/CDN for path-based routing
  or SEO, document routing rules, cache behavior, SSL/cert handling at the proxy, and rollback.

## 5. Webflow plan / platform limitations

Common limits to check against the chosen approach and record in Assumptions & Constraints:
- CMS item limits and collection limits (plan-dependent).
- Native form submission limits and where submissions go (Webflow, email, or a custom endpoint).
- No native server-side environment — custom server logic needs an external service
  (serverless function, Cloud, or third-party backend); secrets cannot be safely hidden in
  client-side custom code.
- Designer code does not execute site-wide custom code; some behavior is only testable on publish.
- Rate limits and quotas of any third-party service the solution leans on.

## 6. Third-party integration concerns (Algolia, CRMs, maps, form backends)

- **Account ownership & billing** — who owns the third-party account and pays for it. This is the
  #1 long-term maintenance failure ("the key expired and nobody knew whose account it was").
- **Key scope** — use search-only / public keys client-side; never expose admin/write keys in
  Webflow custom code (it's all public). Admin operations belong in a server/serverless layer.
- **Sync mechanism** — how data gets from Webflow CMS into the third party (manual, scheduled job,
  webhook on publish, build step) and how often.
- **Fallback** — what the user sees if the service is down or rate-limited.

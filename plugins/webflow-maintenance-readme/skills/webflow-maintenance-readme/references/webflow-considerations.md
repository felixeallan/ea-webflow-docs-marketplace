# Webflow Considerations for Maintenance

Capture the Webflow realities that a future maintainer needs to know. Weave these into the relevant
sections (especially "Where the code lives", "Build/deploy/publish", and "Troubleshooting").

## 1. Where custom code lives (and the limits)

- **Site-wide** — Project Settings → Custom Code, before `</head>` or `</body>`. Runs on every
  published page. Only executes on the **published** site (and `.webflow.io`), not in the Designer.
- **Page-level** — Page Settings → Custom Code. Scoped to one page.
- **Embed** — an Embed element in the canvas. **~10,000-character limit** per embed; large scripts
  load from a CDN/external source. Embeds DO render in the Designer.
State which is used and where, exactly, so the maintainer can find it.

## 2. Publishing is how changes go live

- Custom code, CMS content, and design changes only go live on **publish**. Note this everywhere a
  "make it live" step appears.
- The Designer/preview does not run site-wide or embed custom code — a feature "not working" in the
  Designer is usually expected, not a bug.

## 3. CMS

- Note the collection(s) and key fields the feature depends on.
- CMS edits appear after a **publish** (or via the API). "Missing" content is usually a missing publish.
- CMS item/collection limits are plan-bound; if the feature depends on volume, record the ceiling and
  the upgrade path.

## 4. Hosting, domain & export

- Webflow hosts on Fastly CDN with managed SSL. After publishing, a **hard refresh** may be needed to
  clear cached assets — call this out in troubleshooting.
- Staging `.webflow.io` reflects the last publish; production is the custom domain. Behavior can
  differ (DNS, reverse proxy, redirects) — note which domain matters.
- **Code export** excludes CMS/forms hosting and breaks dynamic content; flag this if anyone might
  consider exporting.

## 5. Third-party integrations

- Record account ownership and billing for each service — the #1 long-term failure is "the key
  expired and nobody knew whose account it was."
- Note key scope: public/search-only keys may live in client-side custom code; admin/write keys must
  live only in a server/serverless layer, never in Webflow custom code (it's all public).
- Record the sync mechanism (manual, scheduled, publish webhook) and how to re-run it.
- Note rate limits/quotas so repeated testing or traffic spikes don't look like outages.

## 6. Forms

- Note where submissions go (Webflow storage, email, or a custom endpoint) and any native submission
  limits (plan-bound).

## 7. Common false-defects to list in Troubleshooting

- Works in Designer preview but not live → custom code only runs on publish.
- New/edited CMS content not visible → needs a publish.
- Change not visible after publish → CDN cache; hard refresh.
- Third-party feature intermittently failing → possible rate limit/quota, not necessarily a bug.

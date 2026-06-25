# Webflow Considerations for QA Testing

These realities shape the **Test Environment**, the **steps**, and the **watch-outs**. Bake them into
the relevant cases so QA tests the right thing in the right place.

## 1. Published site vs. Designer (the #1 QA gotcha)

Custom code placed site-wide (before `</head>`/`</body>`) or in an Embed runs only on the **published
site** (and the `.webflow.io` staging domain) — **not** in the Designer canvas or preview. So:
- Functional cases for anything custom must run on the **published site**. State this in `environment`.
- A feature "not working" in the Designer is not a defect if it's custom-code-driven — note this in
  watch-outs so QA doesn't log false bugs.

## 2. Staging vs. production domain

The `.webflow.io` staging domain reflects the last publish; the production custom domain may differ
(DNS, reverse proxy, redirects, SSL). When behavior could differ between them (especially for reverse
proxies, redirects, or anything domain-dependent), specify which domain the case runs on, and add a
case to verify production specifically.

## 3. CMS content requires publishing

CMS edits typically appear only **after a site publish** (or via the API). Test cases involving CMS
content should include a "publish the site" precondition or step, and the expected result should be
checked **after** publish. Watch-out: editing a CMS item and not seeing it in search/listing is
usually a missing publish, not a defect.

## 4. Forms

- Verify where submissions land (Webflow form storage, email notification, or a custom endpoint /
  external service) — test the actual destination, not just the on-screen success state.
- Test the success path AND failure paths separately: validation errors, network failure, and
  spam/honeypot handling. Each is its own case.
- Native Webflow form submission limits are plan-bound; note if relevant.

## 5. Third-party integrations (Algolia, CRMs, maps, backends)

- Test the success path (expected results/data returned or sent).
- Test resilience: simulate the service being unavailable or slow and verify the defined fallback
  (graceful list/message, no error screen). This is often a separate edge case.
- Be aware of rate limits/quotas when running repeated tests — hitting a quota can look like a defect.

## 6. Responsive & interactions

- Test the agreed breakpoint matrix (desktop / tablet / mobile) on the published site.
- Webflow interactions can behave differently on first load vs. after navigation; test both where it
  matters.

## 7. Caching / CDN

Webflow serves through a CDN (Fastly). After a publish, a hard refresh may be needed to see changes;
note this so QA doesn't chase a stale-cache "failure." For reverse-proxy setups, cache behavior at the
proxy is its own thing to verify.

## 8. Common false-defect watch-outs (put these in section 5)

- Custom feature "broken" in the Designer → expected; test on publish.
- CMS change not visible → needs a publish.
- Change not visible after publish → CDN cache; hard refresh.
- Third-party feature failing intermittently → possible rate limit/quota, not necessarily a bug.

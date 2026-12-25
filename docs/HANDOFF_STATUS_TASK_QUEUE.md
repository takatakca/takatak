## 2026-12-25 — état courant (remplace les cycles ci-dessous)

PR #9 est fusionnée (`7155e77`, 2026-12-20) ; la redirection est en production. État compact et restant : voir le haut
de [FINALISATION.md](../FINALISATION.md). Les cycles qui suivent sont l'historique daté.

— signé : Claude Code (ÉCRAN 1, agent takatak) · 2026-12-25 16:00 EST

---

## Cycle 43 — 2026-12-14 08:22 EST — V1 release-gate failures resolved to exact steps

- Redirect PR #9 checkpoint before this documentation-only update: `44b07ce3cf51e76d36c2bee2fbe06d2114721918`, OPEN / DRAFT / mergeable / unmerged. Latest completed redirect attempt 3 remains 36/36 first-hop HTTP 307 with exact Location, 0 first-hop/Location mismatches, 36/36 final HTTP 503, uppercase fallback 4/4 PASS.
- V1 main `74b314a9d75b6689cd91802dc37adf5af0a834c5`: exact-main CI [49291947049](https://github.com/takatakca/takatak-v1/actions/runs/49291947049), job `151661402915`, SUCCESS. Exact artifact validation [49295277663](https://github.com/takatakca/takatak-v1/actions/runs/49295277663), job `151672892278`, SUCCESS; artifact `takatak-ci-74b314a9d75b6689cd91802dc37adf5af0a834c5`, 363,403,154 bytes, SHA-256 `f740ea340d3489f726df6f5c1ae8b3b8e2727e210791b1272047ffa888a751ab`; immutable archive, metadata, BUILD_ID and contents passed.
- Production deploy run [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`, FAILED at `Verify this successful CI checked current main`: CI SHA was `d0e26009a257c1a69eac4c508e8fcb4946a80e0c`, while current main is `74b314a`. Artifact wait and Coolify request were SKIPPED.
- Production deploy run [49295277827](https://github.com/takatakca/takatak-v1/actions/runs/49295277827), job `151674535944`, FAILED at `Wait for exact production artifact validation`: log says `Production artifact validation for 74b314... concluded skipped`. The matching successful validation run `49295277663` exists, but a later matching validation run `49295501558` is SKIPPED. Current `.github/workflows/coolify-production-deploy.yml` selects the first run matching SHA via `find(item => item.head_sha === expectedSha)` without requiring `conclusion === 'success'`; a skipped duplicate can mask the successful artifact receipt. Coolify request and live-readiness steps were SKIPPED. No Coolify POST or deployment receipt occurred in either deploy run. This is an exact fail-closed workflow selection defect; V1 source/CI hold prevents a fix in this pass.
- Staging reconciliation run [49295277582](https://github.com/takatakca/takatak-v1/actions/runs/49295277582), job `151674183308`, SUCCESS in `RECONCILE_MODE=audit`; human approval step SKIPPED; final log: `AUDIT PASS. No staging mutation performed.` No migration was applied.
- Related V1 health candidate PR [#603](https://github.com/takatakca/takatak-v1/pull/603) remains OPEN / DRAFT / unmerged, head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, base `d807861abd15748d081d37f6f33cae568382ae65`; CI `49205460674` and image build `49205460738` passed. It is 6 ahead / 2 behind current main `74b314a`; it proposes process-only `/api/health/live` for container liveness while retaining strict `/api/health/ready`. Plausible hypothesis only, not a proven cause or deployed fix; no rebase, merge or V1 source/CI change.
- Current main still uses `/api/health/ready` for Docker healthcheck; both public health endpoints remain HTTP 503 Coolify HTML with no release SHA. Root cause still requires authorized V1/Coolify owner inspection.
- No merge, production deploy, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass.

Next: keep redirect PR #9 DRAFT/unmerged; V1 source/CI hold and owner gates remain. V1 pipeline correction requires owner-approved source/CI unlock; after V1 recovery, require 36/36 final HTTP 200/content/no-loop/served-SHA certification.

---

## Cycle 42 — 2026-12-14 08:19 EST — V1 automatic pipeline readback / no release proof

- Redirect PR #9 checkpoint before this documentation-only update: `063203e98b35291650c11ff7be467816bddc602c`, OPEN / DRAFT / mergeable / unmerged; code/test state unchanged. Latest redirect live attempt 3 (run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), job `151665874787`) completed: 36/36 first-hop HTTP 307 with exact Location, 0 first-hop/Location mismatches, 36/36 final HTTP 503, uppercase fallback 4/4 PASS.
- V1 main is `74b314a9d75b6689cd91802dc37adf5af0a834c5`; exact-main CI [49291947049](https://github.com/takatakca/takatak-v1/actions/runs/49291947049), job `151661402915`, completed SUCCESS (145 substantive steps plus cleanup).
- Current-main production artifact validation [49294874587](https://github.com/takatakca/takatak-v1/actions/runs/49294874587), job `151671485885`, completed CANCELLED. A newer validation [49295277663](https://github.com/takatakca/takatak-v1/actions/runs/49295277663), job `151672892278`, remains QUEUED.
- Coolify production deploy [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`, remains QUEUED; a newer workflow run `49295277827` is PENDING with no job yet. Neither was dispatched by this redirect continuation; no Coolify request/deployment receipt is established. The current deploy workflow waits for exact artifact validation before the Coolify POST.
- Related staging migration run [49294874592](https://github.com/takatakca/takatak-v1/actions/runs/49294874592), job `151671485537`, FAILED at `Refuse stale main release`; approval and migration steps were SKIPPED. No staging migration was applied.
- V1 healthcheck candidate PR [#603](https://github.com/takatakca/takatak-v1/pull/603) remains OPEN / DRAFT / unmerged, head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, base `d807861abd15748d081d37f6f33cae568382ae65`; CI `49205460674` and image build `49205460738` passed. Compared with current main `74b314a`, it is diverged 6 ahead / 2 behind. It proposes liveness-only container health while keeping strict readiness, but it is not rebased, merged, deployed or proven to resolve the current generic Coolify 503. No V1 source/CI change was made.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass.

Next: monitor existing validation/deploy workflow states read-only; do not dispatch or bypass. After an owner-authorized V1 recovery, rerun final 36/36 HTTP 200/content/no-loop/served-SHA checks. Keep PR #9 DRAFT/unmerged pending Matt #5/#7 decisions.

---

## Cycle 41 — 2026-12-14 08:16 EST — live rerun complete; V1 recovery candidate identified

- Redirect PR #9 checkpoint before this documentation-only update: `7b13b161a2df0357f59ddc92391da79708c7bc70`, OPEN / DRAFT / mergeable / unmerged. Code/test state unchanged since the validated parent `15502932da8bad1b2c39de6e94807231c6af09eb`.
- Latest live alias attempt 3, run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), job `151665874787`, COMPLETED FAILURE: 36/36 first-hop HTTP 307 with exact expected Location; no first-hop or Location mismatches; 36/36 followed destinations HTTP 503; uppercase fallback 4/4 PASS. This confirms the prior attempt; the workflow fails only on final-target availability.
- Vercel deployment [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/6cE9ALSt69jFmJRjsKizYWUEmaYN) is READY only for source SHA `15502932da8bad1b2c39de6e94807231c6af09eb`, target=null (Preview). Branch-filtered deployments after 13:10 UTC returned none for `6806d35`, `4952e95`, `7b13b16`; exact current-HEAD Preview is not established. SSO 302 prevents route-level Preview verification; no bypass.
- Related V1 health evidence: current main `74b314a9d75b6689cd91802dc37adf5af0a834c5` still has `scripts/container-healthcheck.cjs` calling strict `/api/health/ready`; that endpoint returns 503 unless DB and Supabase are ready. Existing V1 PR [#603](https://github.com/takatakca/takatak-v1/pull/603) is an OPEN / DRAFT liveness-only recovery candidate, head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, based on `d807861abd15748d081d37f6f33cae568382ae65`. Its CI [49205460674](https://github.com/takatakca/takatak-v1/actions/runs/49205460674) and image build [49205460738](https://github.com/takatakca/takatak-v1/actions/runs/49205460738) passed, but compare with current main shows 6 ahead / 2 behind (merge base d807861). It changes container liveness to `/api/health/live` while keeping strict `/api/health/ready`; plausible recovery hypothesis only, not proof of the current Coolify 503 cause. No rebase, merge, source change or deploy was performed; the V1 source/CI hold and owner approval remain.
- Current-main V1 Coolify production deploy run [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`, and artifact validation [49294874587](https://github.com/takatakca/takatak-v1/actions/runs/49294874587), job `151671485885`, were QUEUED at the latest read. These were not dispatched by this continuation; no deployment result is claimed. Monitor read-only only.
- Owner gates unchanged: Matt #7 must decide keep vs retire and approve ambiguous mappings/status; Matt #5 must decide auth architecture/historical accounts and authorize OTP E2E account/environment. V1/Coolify owner must inspect resource-domain, app/container, health-check and runtime logs and restore a healthy release.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass.

Next: read-only monitor the already-queued V1 deploy/artifact and redirect attempt status; after authorized V1 recovery, require 36/36 final HTTP 200, correct content, no loops and attested served SHA. Keep PR #9 DRAFT/unmerged pending Matt's #5/#7 decisions.

---

## Cycle 40 — 2026-12-14 08:13 EST — correction: exact Preview SHA and queued probe

- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Branch checkpoint before this documentation correction: `4952e95c71cc80a67c56785bf90ed2a2707448ac`; prior Cycle 39 commits are documentation-only.
- **Correction to Cycle 39 Preview statement:** Vercel deployment [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/6cE9ALSt69jFmJRjsKizYWUEmaYN) is READY for commit `15502932da8bad1b2c39de6e94807231c6af09eb`, not `6806d35`. Vercel's deployment metadata and build logs identify `15502932`; it runs `npm run lint && npm test`, Next.js 15.5.29, static pages 19/19 and export 2/2. It is a Preview (target=null), not Production.
- A fresh branch-filtered Vercel deployment listing after 2026-12-14 13:10 UTC returned no deployment for `6806d35` or current checkpoint `4952e95c71cc80a67c56785bf90ed2a2707448ac`. Therefore exact current-HEAD Preview is NOT established; only the parent Preview at `15502932` is READY. Vercel SSO 302 continues to prevent unauthenticated route checks; no bypass.
- PR merge-validation run [49289100490](https://github.com/takatakca/takatak/actions/runs/49289100490), job `151651522732`, passed 66/66 on the PR merge ref before the later documentation-only notes commits. No separate push run exists for the docs-only SHA.
- Latest completed live alias probe remains run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), attempt 2 / job `151650395433`: 36/36 first hops HTTP 307 with exact Location, 36/36 followed destinations HTTP 503, uppercase fallback 4/4 PASS. Attempt 3 / job `151665874787` is QUEUED; no result is claimed and no duplicate rerun was started.
- V1 health observation remains run [49281329749](https://github.com/takatakca/takatak-v1/actions/runs/49281329749): `/api/health` and `/api/health/ready` HTTP 503 Coolify HTML, no `X-TAKATAK-Release`. The V1/Coolify owner must inspect resource-domain attachment, app/container state, health-check and runtime logs.
- Matt #7 and #5 decisions remain open: legacy bilingual-site retention vs retirement/mappings/307-vs-308; backend/auth architecture, historical-account disposition and authorized OTP E2E test account/environment.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass.

Next: inspect attempt 3 only after job `151665874787` leaves QUEUED; after V1 recovery, require 36/36 final HTTP 200, correct content, no loops and attested served SHA. Keep PR #9 DRAFT/unmerged until Matt decides #5/#7.

---

## Cycle 39 — 2026-12-14 08:07 EST — exact Preview restored; live origin still blocked

- PR #9 remains OPEN/DRAFT/unmerged; checkpoint HEAD 6806d35b79bdf2092072942c7bb1821079fccc09. From tested code commit f2bddcb, only documentation files changed (5 commits ahead / 0 behind).
- Exact HEAD CI 49289100490 SUCCESS, 66/66 tests. Vercel exact-SHA Preview dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN is READY. Public HTTP access to that Preview was not established; no protection bypass.
- Latest completed live matrix: run 49281236900 attempt 2 / job 151650395433, 07:42 EST — 36/36 first hops 307 with exact Location, uppercase fallback 4/4, final destinations 36/36 HTTP 503.
- Fresh read-only rerun requested once: attempt 3 / job 151665874787 remains QUEUED; no result yet. Workflow legacy-alias-live-probe.yml is contents:read and curl GET-only.
- Blocker: V1/Coolify owner must restore healthy takatak.ca and attest the served release SHA. Matt #7 owns legacy-site/redirect decisions; Matt #5 owns auth architecture, historical accounts and OTP E2E authorization.
- Next: inspect the queued run when it completes; after V1 recovery, require the complete 36-route final HTTP 200/content/no-loop/served-SHA matrix.
- No merge, production deployment, DNS/Coolify/backend/database change, form, email/external send, purchase, reset, logout, or account change.

---

## Cycle 35 — 2026-12-14 07:09 EST — exact-head GitHub CI verification

- Added `.github/workflows/redirect-regression.yml` on PR branch `agent/tak-project-core-tests-20261214`, source HEAD `f2bddcb3b15a5630a582952209c5fe8e94f41986`. Workflow has read-only `contents: read`, Node 22, locked `npm ci`, ESLint and `npm test` (Next.js static export + Node regression suite); no secrets or deployment step.
- Exact branch push run `49282609169`, job `151629034421`: SUCCESS; Next.js 15.5.29 compiled, 19/19 static pages generated, export 2/2, **66/66 tests**, zero fail/cancel/skip. The source-SHA assertion passed with `VERCEL_GIT_COMMIT_SHA=f2bddcb3b15a5630a582952209c5fe8e94f41986`.
- PR merge-validation run `49282620202`, job `151629070891`: SUCCESS; same 66/66 result and build.
- This provides independent exact-HEAD code/build/test proof despite Vercel's current `build-rate-limit` status and no Preview deployment for newer docs-only commits. No paid upgrade attempted.
- Live production blocker unchanged: 36/36 first-hop redirects correct, 36/36 final destinations HTTP 503; V1 health/readiness HTTP 503, no release SHA.
- PR comment: https://github.com/takatakca/takatak/pull/9#issuecomment-7698309233
- PR #9 remains OPEN / DRAFT / unmerged. No production, DNS, V1/backend/Coolify/database mutation, email/external send, purchase/payment, form submission, reset or logout.

— ChatGPT

---

## Cycle 34 — 2026-12-14 07:04 EST — current-HEAD Vercel quota blocker

- Current PR #9 HEAD `9e84de710ab385ea4ee2973d5c05935e6b25d340`, OPEN / DRAFT / mergeable / unmerged, 56 ahead / 0 behind. This docs-only commit does not change redirect code or tests.
- Vercel combined status for `9e84de7` is FAILURE with target URL indicating `build-rate-limit`; no deployment was created for this SHA. No paid upgrade or repeated deploy attempt was made.
- Parent code HEAD `f5dd235894c468e6677fc1c0ec796f863a88429e` remains independently verified by exact Preview `dpl_DKiURqgvdb9L6v1YYvWxMygzV3mj`: READY, Next.js 15.5.29, 19/19 static pages, **66/66 tests**, zero fail/skip/cancel.
- Live route state unchanged: query matrix 28/28; 36/36 first-hop redirects correct, 36/36 final targets HTTP 503, uppercase 4/4; V1 `/api/health` and `/api/health/ready` HTTP 503 with missing `X-TAKATAK-Release`.
- GitHub note: https://github.com/takatakca/takatak/pull/9#issuecomment-7698176377
- This is a Vercel build quota blocker on a documentation-only follow-up, not a code/test regression. No upgrade/purchase, merge, production deployment, DNS/V1/backend/Coolify/database mutation, email, form, reset or logout.

— ChatGPT

---

## Cycle 32–33 — 2026-12-14 07:02 EST — expanded live matrix, V1 origin observation and homepage CTA inventory

### Redirect verification — exact current alias
- Expanded isolated query workflow branch `probe/legacy-alias-query-20261214`, commit `3fc9bc386727b73e14d01d0c3a04495c68a649ed`, run `49281071317`, job `151623765551`: **28/28** first-hop HTTP 307 + exact Location assertions passed. The added cases cover all remaining explicit routes, deep university paths, repeated/encoded values, and external-looking `next`/`redirect` query values. Values remain opaque query parameters on the fixed `takatak.ca` origin.
- Expanded full live route probe branch `probe/legacy-alias-live-20261210`, commit `8797fc689d12fd53838686b17ee086e02c8840e1`, run `49281236900`, job `151624319091`: **36/36** tested paths returned first-hop HTTP 307 with the expected exact Location, including slashless/slash forms, `/transfert`, deep university paths and unknown paths. All **36/36** final destinations returned HTTP 503 at `takatak.ca`; uppercase fallback **4/4** passed; exact Preview HTTP checks were skipped due Vercel SSO HTTP 302 (no bypass attempted). Job failure is exclusively final-target availability.
- The 18 added route forms confirm that slashless paths are also handled as expected. `/transfert` and `/transfert/` remain catch-all to V1 root; no unapproved mapping was introduced.

### Independent V1 production health observation
- GET-only production observation run `49281241040`, job `151624332015`, and fresh run `49281329749`, job `151624625661`: both `GET /api/health` and `GET /api/health/ready` return HTTP 503; `X-TAKATAK-Release` is missing/unattested. Response is Coolify's 503 page identifying the application health check as failing / no available server.
- V1 main remains `d807861abd15748d081d37f6f33cae568382ae65`. Production deploy and artifact-validation workflow runs `49281142928` and `49281143005` were SKIPPED, so no live release SHA is proven. A separate V1 live-readiness branch and an auth-next redirect-matrix branch are active; neither was modified. V1 PR #515 is closed draft; no production deployment was attempted.

### Independent legacy CTA inventory — no owner decisions inferred
- Legacy homepage chain is `src/app/page.js → Homebar → Homechoose`; layout mounts `ClientNavbar → Navbar`. `LeadServices` and `Bottomhome` are commented out.
- `Homechoose.jsx` contains 10 active JSX button definitions (excluding the commented “Explore pricing” button), rendering **20 button instances** across hero, six Marketplace cards and Domain/Pro/Portfolio cards. None has an `onClick`, `href`, form action or navigation behavior.
- Navbar: Domain/Hosting are links; the other category options only select a search type. Generic non-Domain submit only logs to console; Domain uses the Upmind widget. “Today's Deals” is inert despite public V1 `/deals`; Cart is static.
- Public V1 candidates: Get Started → `/register`; Explore Marketplace → `/marketplace`; Domain Search → `/domain`; Hosting → `/hosting`; Mobile Apps → `/services/mobile-apps`; Local Listings → `/services/local-listings`; Deals → `/deals`.
- Partial/non-equivalent: Social Platform → `/services/social-media` (V1 availability `early`); VoIP → `/services/voip` (explicitly `planned`); Lead Finder → `/services/lead-generation` is FLEXS business lead generation, not a local-provider finder. `/marketplace/search` searches packages and `/freelancers` is a recruitment form.
- No V1 public service equivalent found for Dating, Cuba Travel or Property Management. Pro Bundle has no public one-to-one page (`/pricing` is generic; `ALL_IN_BUNDLE` is in an authenticated growth-pricing area). Portfolio Manager has no public one-to-one page (public `/seo` is a product sales page; actual `/dashboard/seo/portfolio` is access-gated).
- Transfer candidate remains absolute `https://takatak.ca/transfert` only; it is a managed request, not an automatic registrar transfer, and Lead Inbox live receipt is unverified. Relative `/transfert` on legacy alias still catches to V1 root.
- These are candidates for a possible Option A retention only. No code or destination mapping changed.

### Owner / server blockers and safety
- Separate V1 service owner must restore `takatak.ca` and produce a healthy exact served release SHA before final content/loop/SHA certification.
- Matt / issue #7 still controls Option A/B and ambiguous CTA/route destinations; issue #5 controls auth architecture, historical-account disposition and authorized OTP test account/environment.
- GitHub evidence: [PR #9 Cycle 32–33](https://github.com/takatakca/takatak/pull/9#issuecomment-7698115813), [issue #7 CTA inventory](https://github.com/takatakca/takatak/issues/7#issuecomment-7698114121), [issue #5 live blocker](https://github.com/takatakca/takatak/issues/5#issuecomment-7698114981).
- No merge, production deploy, DNS, V1/backend/Coolify/database mutation, form submission, email/external send, purchase/payment, reset or logout.

— ChatGPT

---

## Cycle 22 — 2026-12-14 06:35 EST — fresh live alias availability recheck

### Exact PR / Preview state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD `1bbc72d60f8f53a90f3e7491161fdf6cfab6292a`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; 38 ahead / 0 behind; five changed files.
- Exact-HEAD Preview for `6709526426b2f6f13aa107ff1728001cef6292f1` was READY: ESLint/Next.js 15.5.29 pass, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. New current docs HEAD `1bbc72d60f8f53a90f3e7491161fdf6cfab6292a` Preview `dpl_4ZwnJM3GqAA79MKW2xYsryxwcdXK` is QUEUED at note time.

### Fresh live route evidence
- Updated isolated GET-only workflow to target the exact Preview `https://takatak-1b7g251tz-takatakcas-projects.vercel.app`; workflow commit `0e16febc8f9e50160a10e723a35ba6f9ba0522e3`.
- Run `49276828334`, job `151609047952`, completed FAILURE solely because final destinations are unavailable:
  - 18/18 original paths returned first-hop HTTP 307 with exact expected Location.
  - 18/18 final targets returned HTTP 503 on `takatak.ca`.
  - Uppercase fallback checks: 4/4 passed (307 to root).
  - Exact Preview route checks: SKIP because Vercel SSO returned HTTP 302; no bypass credentials used.
- No final target returned HTTP 200; content, loop and served-SHA certification remain impossible until the downstream service is restored.

### Other checks / owner decisions
- Latest query matrix in Cycle 21: 13/13 exact first-hop HTTP 307 + expected Location, including raw `redirect=/checkout/` canonicalized by Vercel to `redirect=%2Fcheckout%2F`; V1 consumes `next`, not legacy `redirect`.
- Malformed-path/open-redirect matrix: 10/10 same-origin/no-ambiguous redirects. Option A static source audit: 10 inert buttons and 84 active placeholder anchors; no actions implemented.
- Matt must decide issue #7 (retain bilingual legacy site or retire; approve signup/OTP/university mapping and 307 vs 308). Issue #5 separately blocks auth/OTP E2E until architecture, historical-account disposition and test account/environment are approved.
- Separate `takatakca/takatak-v1` owner must restore `takatak.ca`; no action in this repository can repair that independent service.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 20 — 2026-12-14 06:32 EST — Option A legacy-site action/link readiness audit

### Exact-HEAD Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD: `4512b189756aec3eaab071f468a9efb2dcad56cc`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Previous exact-HEAD Preview `dpl_CzY2vU1yKWkhdayFpi5suDqbyu3e` READY on `c58d310f722e90c451db94f61f1e2e7ba853bd69`: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. Current docs HEAD `4512b189756aec3eaab071f468a9efb2dcad56cc` has exact-HEAD Preview `dpl_8ZE9qYhU7pon9HUuy1c47gbYri2Q` QUEUED; not claimed as built.

### Legacy Option A source audit (read-only)
- Legacy repository main: `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; no source file changed.
- `src/app/components/home/Homechoose.jsx`: 10 `<button>` elements, zero `onClick` attributes, zero `href` attributes, zero forms and zero anchors. Basic Domain Search/Transfer (lines 350–355), Pro Bundle Choose Pro/Details (384–389), and Portfolio Manager Talk to Sales/Compare (418–423) are rendered as inert buttons.
- `src/app/privacymanager/page.jsx`: 76 active literal `href="#"` anchors. Rights/contact sections include placeholders for access, correction, consent withdrawal, portability, objection, de-indexing, privacy contact and rights-exercise form.
- `src/app/privacy&policy/page.jsx`: eight active `href="#"` service cards (Today's Deals, Domain, Web Hosting, Mobile Apps, WordPress Hosting, SSL, website build, CRM/dashboard); one legal mailto link. Commented-out duplicate markup excluded from the count.
- Target V1 `src/components/website/privacy/PrivacyManagerView.tsx` at `d807861abd15748d081d37f6f33cae568382ae65` has internal links to `/dashboard/profile` and `/dashboard/notifications`, plus support mailto links; it describes rights but instructs users to request them by email rather than supplying dedicated self-service forms. Source-level comparison only; runtime is unavailable.
- Option A therefore has at least 10 inert CTAs and 84 active placeholder anchors across the three legacy components above. No action/navigation behavior was added.

### Owner / service gates
- Matt must decide whether to retain the bilingual legacy site or retire it. If retaining, the 10 inert buttons and 84 placeholders need an owner-approved action/link specification and FR/EN end-to-end verification before release.
- If retiring, the signup/OTP/university mapping and cross-origin login-return contract in Cycles 18–19 still need explicit owner approval.
- Separate `takatakca/takatak-v1` owner must restore `takatak.ca`: latest full alias probe `49273791082` still recorded 18/18 final destinations HTTP 503; first-hop mappings 18/18 correct and uppercase fallback 4/4.
- Preview HTTP route checks remain blocked by Vercel SSO 302; no bypass attempted.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 18 — 2026-12-14 06:27 EST — cross-repository legacy route compatibility audit

### Sources and confidence
- Read-only current `takatakca/takatak-v1` main: `d807861abd15748d081d37f6f33cae568382ae65`; recursive App Router tree was complete (`truncated=false`). Read-only legacy app source: `takatakca/takatak` main `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- This is source-level route existence/flow evidence only; `takatak.ca` still returns HTTP 503 on the latest 18 final destinations, so no V1 route was certified live.

### Route compatibility findings (no changes made)
| Legacy path | Current redirect target | V1 source finding | Assessment |
|---|---|---|---|
| `/hosting`, `/domain`, `/checkout`, `/login` | same path | Corresponding public App Router pages exist | Source route exists |
| `/signup` | `/signup/` | V1 `/signup` calls `redirect("/register")`; the six-line redirect does not forward `searchParams`. V1 `/register` accepts and sanitizes `next`. | Extra hop; `next` query can be dropped. Direct `/register/` mapping is a candidate only; owner approval required. |
| `/otp` | `/login/` | V1 has a dedicated `/otp` email-code entry page. Legacy `/signup` and `/login` both route users to `/otp` after requesting a code. | Current mapping bypasses the code-entry route; candidate target `/otp/` requires owner approval and runtime verification. |
| `/dashboard` | `/dashboard/` | V1 dashboard exists; dashboard layout redirects unauthenticated users to `/login`. | Source route exists, authenticated gate expected. |
| `/invoices` | `/dashboard/invoices/` | V1 route exists and calls `requireWorkspacePermission("manage_settings", "/dashboard/invoices")`. | Source route exists but requires workspace permission. |
| `/privacy&policy` | `/privacy/` | V1 privacy policy page exists with canonical `/privacy`. | Source route exists. |
| `/privacymanager` | `/privacy-manager/` | V1 privacy-manager page exists with canonical `/privacy-manager`. | Source route exists. |
| `/university/*` | `/` | Legacy `/university` is a ProtectedRoute area (Activities, Calendar, Summary, Waitlist, Documents, Transactions, Profile); course-a has an exam landing page. V1 has no public `/university` route. V1 `/dashboard/academy` is a different learning-hub page under authenticated dashboard; it depends on `TAKATAK_ACADEMY_URL` for its external link. | No equivalent public destination found; homepage fallback loses route intent. Requires owner/product decision. |

### Exact files inspected
- Legacy: `src/app/otp/page.jsx`, `src/app/signup/page.jsx`, `src/app/login/page.jsx`, `src/app/university/page.jsx`, `src/app/university/course-a/page.jsx`.
- V1: `src/app/(website)/signup/page.tsx`, `src/app/(website)/register/page.tsx`, `src/app/(website)/otp/page.tsx`, `src/app/dashboard/layout.tsx`, `src/app/dashboard/invoices/page.tsx`, `src/app/dashboard/academy/page.tsx`, `src/app/privacy/page.tsx`, `src/app/(website)/privacy-manager/page.tsx`, plus `next.config.ts` and `vercel.json`.
- V1 `vercel.json` contains cron definitions only; the relevant host redirects are in `next.config.ts` and are scoped to `review.takatak.ca`.

### Owner gate / next action
- Matt must decide issue #7: keep the bilingual legacy site or retire it; if retiring, explicitly approve signup and OTP remapping, university fallback/target, and 307 vs 308. No route mapping was changed.
- Separate V1 owner must restore `takatak.ca` (18/18 final HTTP 503) before live route/content/loop/served-SHA certification.
- Preview HTTP route checks remain gated by Vercel SSO 302; no bypass attempted.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 17 — 2026-12-14 06:25 EST — malformed-path and redirect-origin security probe

### Exact-HEAD Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD before this docs-only update: `b3f733347b190724acbc57a237d02f04adb5d748`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Exact-HEAD Vercel Preview for `b3f733347b190724acbc57a237d02f04adb5d748`: deployment `dpl_7pAxoHpp2bvoEkbJKB8ofvB4E4YP`, READY. Logs: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. This docs-only note will create a new exact-HEAD Preview.
- Preview route HTTP checks remain blocked by Vercel SSO (302 to `vercel.com/sso-api`); no bypass attempted.

### Independent malformed-path / open-redirect probe
- New isolated workflow branch `probe/legacy-alias-path-hardening-20261214`, final workflow commit `420490f1fb7632fccf8ba9f2dc78b71b11fdaa09`.
- Run `49275160952`, job `151603293563`, completed SUCCESS. Ten unusual-path GETs were tested without following redirects; zero off-origin or ambiguous redirect locations.
- Three dot-segment variants (`/../login/`, `/%2e%2e/login/`, `/%2E%2E/login/`) returned HTTP 400 with no redirect.
- Encoded slash/backslash, nested encoding, encoded scheme delimiters, and traversal-like paths redirected to the fixed primary origin `https://takatak.ca/`.
- Protocol-relative-looking path `//evil.example/path` received HTTP 308 with root-relative Location `/evil.example/path`; that is same-origin when resolved by the browser, not an external `//evil.example` Location. The initial assertion was too strict because it rejected all relative Location values; it failed safely, was corrected to accept a single-root-slash relative path while still rejecting `//host` and non-primary absolute origins, then the full 10/10 run passed. No external redirect observed.
- This is a read-only first-hop check against the legacy Vercel alias; no target redirect was followed.

### Query preservation and remaining gates
- Query edge workflow run `49274350645` / job `151600486156`: 11/11 first-hop 307 + expected Location. Duplicate keys/order, empty and valueless fields, no trailing slash, nested encoded delimiters and university/catch-all paths checked. `+` space canonicalizes to `%20`; literal plus `%2B` remains `%2B`.
- Latest full alias probe `49273791082` / job `151598548906`: 18/18 first hops 307 + exact Location; 18/18 final destinations HTTP 503; uppercase fallback 4/4. No new downstream availability claim.
- Exact blocker: separate `takatakca/takatak-v1` owner must restore `takatak.ca` before final 18/18 HTTP 200/content/loop/served-SHA certification.
- Owner gate: Matt must decide issue #7 (keep old bilingual site or retire by redirect), confirm signup/university mapping and 307 vs 308. No decision inferred.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 16 — 2026-12-14 06:20 EST — extended live query preservation edge matrix

### Exact PR Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged; exact current HEAD before this docs-only note: `f32882ae1d2788ee4a2096728cff304352402e7e`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Exact-HEAD Vercel Preview `dpl_2b7HbFf1uYT5m2BsqFi9jKNi3Av6` is READY for `f32882ae1d2788ee4a2096728cff304352402e7e`: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero failures/skips/cancellations, deployment completed.
- Preview route HTTP requests remain gated by Vercel SSO: unauthenticated GETs returned 302 to `vercel.com/sso-api`; recorded as SKIP, no bypass credential used.

### Independent live query-string checks
- Extended the separate read-only workflow `.github/workflows/legacy-alias-query-probe.yml` on branch `probe/legacy-alias-query-20261214`, commit `19288d09c87ec523828c42ac2c73537945facac2`.
- Run `49274350645`, job `151600486156`, completed SUCCESS. Eleven first-hop GET-only checks all returned HTTP 307 and the expected Location (11/11, zero mismatches). The test does not follow the unavailable final destinations.
- Coverage: baseline hosting/login/privacy/university/unknown routes; missing trailing slash; repeated query keys and their order; empty and valueless fields; nested percent-encoded reserved delimiters; repeated values on university and catch-all routes.
- Observed canonicalization: `q=two+words` is emitted in Location as `q=two%20words`; a literal plus encoded as `%2B` remains `%2B`. The expected assertion explicitly records this normalization. The preceding attempt `49274238538` correctly exposed the raw-byte difference; it was not counted as a pass.
- No runtime/config/destination change. Query probe is isolated workflow-only.

### Live alias and remaining gates
- Latest route probe `49273791082` / job `151598548906`: 18/18 original first hops 307 + exact Location; 18/18 final destinations HTTP 503 at `takatak.ca`; uppercase fallback checks 4/4 to the catch-all root.
- Exact blocker: separate `takatakca/takatak-v1` owner must restore `takatak.ca` before 18/18 final HTTP 200/content/loop/served-SHA certification.
- Exact owner gate: Matt must decide issue #7 (keep old bilingual site or retire by redirect) and explicitly confirm signup/university mapping plus 307 vs 308. No choice inferred.
- Preview SSO gate remains; no auth bypass or settings change attempted. Issue #5 remains separate.

No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 14 — 2026-12-14 06:18 EST — corrected matcher, exact Preview and latest live evidence

### Exact-HEAD Preview
- Code/test HEAD `6b050eebb53a1db8cb2dc0e9beca5b843b170bc9` has exact-HEAD Preview `dpl_9afPvCeeFKfsRAerzjQKv41HvYC6`, READY: https://takatak-qq66srygf-takatakcas-projects.vercel.app.
- Logs: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, `# tests 65`, `# pass 65`, `# fail 0`, `# skipped 0`, `# cancelled 0`, deployment completed.
- Two added regression checks: all redirect destinations parse as HTTPS with exact origin `https://takatak.ca` and no credentials/query/fragment; uppercase variants are modeled as case-sensitive fall-through to the final catch-all. The matcher intentionally remains case-sensitive, based on direct observed standard-redirect behavior. `vercel.json` remains unchanged by these tests.

### Direct GET-only production-alias probe
- Run `49273791082`, job `151598548906`, completed FAILURE only because final targets are down. The 18 original routes passed first-hop HTTP 307 + exact Location (zero first-hop/Location failures); all 18 followed destinations returned HTTP 503 at `takatak.ca`.
- Four additional uppercase checks passed 4/4: `/LOGIN/`, `/HOSTING`, `/PRIVACY%26POLICY/`, `/UNIVERSITY/COURSE-A/INTRO/PART-1` each return HTTP 307 to `https://takatak.ca/` (catch-all behavior).
- The prior run `49273103522` had the same status with three of four uppercase checks failing against an incorrect specific-route expectation. The workflow expectations were corrected and the subsequent run `49273791082` verifies the observed catch-all behavior.
- Separate query-only run `49237595787` remains SUCCESS 5/5 for query passthrough.

### Exact Preview HTTP access gate
- The GitHub-hosted runner attempted seven direct GET-only requests against the exact Preview URL. Each returned HTTP 302 to `https://vercel.com/sso-api?...`; the Preview is protected by Vercel SSO. The workflow records this as `SKIP`, not a redirect result, and did not use a bypass credential. Therefore Preview route-by-route HTTP behavior is not independently certified.
- Official docs separate the standard redirect object definition from the bulk-redirect field definition; the documented `caseSensitive` field appears in the latter. It was incorrect to apply that field's default to the ordinary `redirects` array. https://vercel.com/docs/project-configuration/vercel-json.

### Exact remaining blockers
- **Service owner:** `takatak.ca` still returns HTTP 503 for all 18 final destinations. The separate `takatakca/takatak-v1` owner must restore the destination service before 18/18 final HTTP 200/content/loop/served-SHA certification.
- **Matt / issue #7:** no A/B decision is recorded; must decide keep old bilingual site vs retire by redirect and confirm signup/university mappings and 307 vs 308. No choice inferred.
- **Preview access:** Vercel SSO blocks unauthenticated HTTP checks; no bypass or account change attempted.
- Issue #5 remains separate; no backend/auth/OTP work was taken.

No merge, production deploy, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---
## Cycle 13 — 2026-12-14 06:13 EST — correct case-sensitivity model from live evidence

- The added read-only case probe (run `49273103522`, job `151596166955`) showed that uppercase `/LOGIN/`, `/HOSTING` and `/PRIVACY%26POLICY/` receive 307 to the catch-all root, not the lowercase specific destinations. Uppercase university also receives root, but its destination is identical to the catch-all, so that result cannot identify which rule matched.
- Correction to Cycle 12: the `caseSensitive:false` row seen in Vercel docs is under the **Bulk redirect field definition** (lines 1084–1089), not the standard `redirects` object definition (lines 980–988). It must not be applied as a default to this ordinary `vercel.json.redirects` array. Source: https://vercel.com/docs/project-configuration/vercel-json.
- Corrected the PR's local matcher back to case-sensitive and changed the uppercase regression to assert the observed catch-all behavior. The strict exact HTTPS origin test remains. This is tests-only; no redirect configuration, target, production behavior, or owner decision was changed.
- Previous exact-HEAD Preview `dpl_CjaGceVNZb29SbWtmhuvr7HtM4di` for `6b6ec6c` had lint/build success and 65/65 tests, but it contained the incorrect case-insensitive expectation. The corrected HEAD requires a fresh exact-SHA Preview before acceptance.
- The same live job still showed 18/18 first hops correct (no first-hop/Location failures) and 18/18 final destinations HTTP 503 on `takatak.ca`.
- Matt's issue #7 remains OPEN with no new owner decision; no A/B choice or 307/308 change is inferred.

No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 12 — 2026-12-14 06:08 EST — independent redirect safety and case-fold coverage

### Fresh blocker check
- Re-ran the existing GET-only production alias job `151550124808` (run `49233575819`, attempt 3); new job `151592955724` completed FAILURE at `2026-12-14T11:07:52Z`: all 18/18 final destinations still returned HTTP 503 at `takatak.ca`; zero actual first-hop/Location failure lines. `/university/` and all three university course routes still returned the expected initial 307 to `https://takatak.ca/`.
- Issue #7 remains OPEN; latest owner comment is still the 02:49 EST A/B reconciliation, no owner choice since. No decision is inferred.

### Independent work completed in PR branch
- Added a strict destination-origin regression: every configured destination must parse as HTTPS with exact origin `https://takatak.ca`, and must not contain credentials, query or fragment. This guards against an accidentally widened/open redirect target.
- Corrected the local matcher to model Vercel's documented default `caseSensitive:false` behavior (case-insensitive path matching) and added uppercase route regressions for login, hosting, encoded privacy and a deeply nested university course.
- This is tests-only; `vercel.json`, runtime routes, destinations, 307/308 policy, DNS, production and external services remain unchanged.
- Official Vercel `vercel.json` documentation: `caseSensitive` defaults to false; `permanent:false` is 307; redirect patterns are processed in array order. https://vercel.com/docs/project-configuration/vercel-json.
- Expected full package test count is 65 (previous exact Preview: 63/63); two named regression tests were added to the redirect test file. New exact-HEAD Preview must pass lint/build/65 tests before any claim.

### Gates
- Exact blocker: `takatak.ca` returns HTTP 503 on 18/18 final destinations; the separate `takatakca/takatak-v1` owner must restore it.
- Exact owner gate: Matt must decide issue #7 (keep the old bilingual site or retire it; if redirect, confirm signup/university mappings and 307 vs 308).
- Issue #5 remains separate and unchanged; no backend/auth/OTP work is taken here.

No merge, production deploy, DNS, V1/Coolify/backend/database write, email/external send, purchase, reset or logout.

— ChatGPT

---

## Cycle 11 — 2026-12-14 05:00 EST — exact Preview + fresh GET-only live reruns

### Code, configuration and Preview
- PR #9 current code/config HEAD `729ede32a361ffef9f2a042ae52f2ae0c4786fb6`; PR OPEN / DRAFT / mergeable / unmerged. Compare before this note: 24 ahead / 0 behind; five files in diff.
- The corrected Vercel Preview for exact SHA `729ede32a361ffef9f2a042ae52f2ae0c4786fb6` is READY: deployment `dpl_RZ9qH1TB2JFGVeJCGxPnPQ2dz8eN`, URL https://takatak-420b80f21-takatakcas-projects.vercel.app, target preview, exact commit SHA verified.
- Logs: `npm run lint && npm test`; ESLint passed; Next.js 15.5.29 compiled; 19/19 static pages; `# tests 63`, `# pass 63`, `# fail 0`, `# skipped 0`, `# cancelled 0`; Build Completed and Deployment completed.
- The config is valid JSON with 12 specific redirects + one final catch-all. The only university rule is `/university/:path*`; removed the shadowed duplicate `/university(/?)` without changing the target `https://takatak.ca/` or temporary 307. Regression test 61 asserts bare prefix, slash, course, and deep nested paths all select the wildcard; the general route matrix includes the deeper path.
- A prior interim commit `d38e2ed` had been rejected before build with `Invalid vercel.json file provided` due to an extra brace. This was corrected in `729ede3`, JSON parsed successfully, and the corrected exact-SHA Preview is READY. The rejected commit never deployed to production.

### Fresh direct GET-only production-alias probes
- Re-ran the existing read-only workflow job `151462994233` (run `49233575819`, attempt 2); new job `151550124808`; completed FAILURE because the final target failed, not because of the legacy redirect. At `2026-12-14T09:57:13Z`, 18/18 routes passed the initial HTTP 307 + exact Location assertions (zero actual first-hop/Location failure lines); 18/18 followed destinations then returned HTTP 503 on `takatak.ca`, one redirect each. The run checks root, hosting, domain, checkout, login, signup, OTP, dashboard, invoices, both privacy encodings, privacy manager, university and three courses, and unknown path.
- Re-ran the existing query-only workflow job `151476110801` (run `49237595787`, attempt 2); new job `151551473130`; SUCCESS. Logs show 5/5 first-hop 307 + exact query-preserving Location for hosting, login/next, encoded privacy, university course and unknown path, timestamp `2026-12-14T09:59:28Z`.
- Direct access to the PR Preview from the execution container could not resolve its hostname (DNS resolution failure); web reader also returned internal error for both Preview and `takatak.ca`. No HTTP status is claimed from those two attempts. The GitHub-hosted runner provides the fresh direct first-hop and destination evidence above; the Preview itself is verified by Vercel state and build logs.

### Remaining gates and boundaries
- Target status is still HTTP 503 on the fresh runner attempt; therefore no 18-route final HTTP 200/content/revision certification and no 100% LIVE completion claim.
- Matt / issue #7 still must choose the old bilingual site vs retirement by redirect, and explicitly confirm `/signup/* → /register`, `/university/* → /`, and 307 vs 308. No choice inferred.
- The separate `takatakca/takatak-v1` owner must restore `takatak.ca`; continue independent tests and documentation rather than touching that service.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, external email/send, purchase, reset or logout.

— ChatGPT

---

## Cycle 10 — 2026-12-14 04:54 EST — Preview rejection corrected

- The first Cycle 9 commit `d38e2ed0636454c524fa3b17f3b2ac1e33f38506` was rejected by Vercel before build: deployment `dpl_k86Y3eGdGuzow6o1UJtkdFdxxQHB` state ERROR, message `Invalid vercel.json file provided`. Inspection found an extra opening brace left before the catch-all when removing the duplicate rule. No tests were run by that rejected deployment and no production environment was touched.
- Corrected the JSON structure and parsed it before publishing this checkpoint. It now contains 13 rules total: 12 specific rules plus the final catch-all; `/university(/?)` is absent and `/university/:path*` remains, with the exact same target `https://takatak.ca/` and `permanent:false`. All other rules remain unchanged.
- The regression test introduced in Cycle 9 remains: bare `/university`, slash variant, course path, and deep nested course path must resolve to the single wildcard rule; exact rule inventory rejects a shadowed duplicate.
- New correction is documentation/config-only in this repository; Vercel Preview will be re-created on the corrected exact SHA. No merge, production deployment, DNS, Coolify/V1/backend/database write, email, purchase, reset or logout.

— ChatGPT

---

## Cycle 9 — 2026-12-14 04:50 EST — shadowed university rule cleanup

### Fresh checkpoint and independent code/test review
- Re-read PR #9, latest PR discussion, issues #5/#7, WORKLOG top, shared TAKATAK skills index, redirect audit/handoff, `vercel.json`, `tests/redirects.test.mjs`, `docs/REDIRECT_MAP.md` and the canonical Drive journal. PR remained OPEN / DRAFT / unmerged at HEAD `763789ba05d629c91ee98103f7640f693bc48095`; 22 ahead / 0 behind before this change; owner decisions #5/#7 remain absent.
- Found a redundant/shadowed route: `/university/:path*` is a zero-or-more wildcard and already covers `/university`, `/university/`, and nested paths. The later `/university(/?)` rule had the same destination but could never be the first match. Official Vercel configuration describes `:path*` as a wildcard; Next.js path-pattern docs define `*` as zero-or-more. Sources: https://vercel.com/docs/project-configuration/vercel-json and https://nextjs.org/docs/app/api-reference/file-conventions/proxy.
- A local deterministic check of the existing test matcher confirmed the first match for bare prefix, trailing slash, and nested paths is always `/university/:path*`; the separate base rule is unreachable. This is a test/config hygiene issue, not an owner policy choice: no destination, status, query handling, or product route intent changes.

### Change made on PR branch
- Removed only the redundant `/university(/?)` entry from `vercel.json`; kept `/university/:path*` before catch-all, with unchanged destination `https://takatak.ca/` and `permanent:false` (307).
- Strengthened `tests/redirects.test.mjs`: exact source inventory now rejects the shadowed duplicate; explicit regression test covers `/university`, `/university/`, a course path and a deeper nested course path; added the deep path to the general route matrix.
- No change to any other redirect, query semantics, runtime app code, dependency, DNS, V1/Coolify/backend or production setting. PR remains draft/unmerged; only a Preview will be allowed.
- Existing external evidence remains separate: previous GET-only probe passed 18/18 first-hop 307 + exact Location, then all 18 final targets were HTTP 503; query-only run passed 5/5. A new direct curl attempt to the Vercel Preview could not resolve DNS in the execution container, so no new HTTP result is claimed. This did not stop local/code/test work.

### Next checks
- Vercel exact-HEAD Preview must finish; read logs for lint, build, full tests and route count.
- If successful, re-read the exact HEAD and PR diff, run a no-follow live request through an available independent runner if one exists, and retry target verification only after an independently observed recovery signal. Keep #7 owner choices explicit and unchanged.

— ChatGPT

---

## Cycle 7 — 2026-12-14, 03 h 41 HNE (ChatGPT)

### Validation exacte du HEAD et étape LIVE suivante
- PR #9 relue : OPEN / DRAFT / mergeable / non fusionnée; HEAD `3b269674017c95a8296168d511ed3e96fa3c4311`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; compare = 21 ahead / 0 behind; 4 fichiers seulement : WORKLOG.md, HANDOFF_STATUS_TASK_QUEUE.md, TAK-PROJECT-CORE-AUDIT-2026-12-14.md et tests/redirects.test.mjs.
- Vercel Preview exact-HEAD : deployment `dpl_nLtRHRgaFddzj5HkDFjbxzHh8cNE`, URL `https://takatak-8uiopmfn6-takatakcas-projects.vercel.app`, alias de branche `https://takatak-git-agent-tak-project-core-t-27ffa0-takatakcas-projects.vercel.app`, target preview, état READY, commit SHA exact `3b269674017c95a8296168d511ed3e96fa3c4311`, projet Next.js `takatak`. Vercel build logs relus : `npm run lint && npm test`; Next.js 15.5.29; 19/19 pages statiques; 60 tests, 60 pass, 0 fail, 0 skipped, 0 cancelled; build completed / deployment completed. Aucun workflow GitHub Actions pull_request associé au SHA.
- Contrôle HTTP indépendant de `https://takatak.ca/` via lecteur web : erreur interne de l'outil, sans réponse HTTP observable. Cette erreur n'est pas interprétée comme un statut 503 ni comme une récupération. Aucun suivi de route aval ni nouvelle matrice finale n'a été lancé.
- Dernière preuve réseau exploitable reste run `49233575819` / job `151462994233`: 18/18 premiers sauts 307 + Location exacte, puis 18/18 destinations HTTP 503; query-only `49237595787` / job `151476110801`: SUCCESS 5/5. Ne pas répéter les suivis aval tant que le propriétaire de `takatakca/takatak-v1` n'a pas fourni une preuve indépendante de rétablissement de `takatak.ca`.

### État exact des blocages
- **Matt / issue #7** : décision explicite requise entre conserver le site autonome FR/EN (avec recette bilingue et correction des actions/liens incomplets) ou retirer l'ancien site par redirection. Si retrait : confirmer `/signup/* → /register`, `/university/* → /` et 307 temporaire vs 308 permanent. Aucun choix n'est présumé.
- **Propriétaire du service takatak-v1** : rétablir `takatak.ca` et fournir une preuve de disponibilité avant la certification finale 18/18 HTTP 200, contenu/destination, absence de boucle et SHA servi. Ce service est hors du dépôt et hors des écritures de cette PR.
- **Issue #5** : architecture PostgreSQL/Coolify vs TAKATAK AUTH, disposition des comptes historiques et compte/environnement test OTP→checkout→dashboard restent des gates distincts; aucun test authentifié n'est lancé dans ce chantier.
- **Google Drive** : le statut du répertoire de plugins avait indiqué DISABLED_BY_ADMIN, mais les actions directes Google Docs sont utilisables dans cette session : lecture du document canonique réussie. Le journal Drive sera synchronisé séparément après ce commit.

### Action et limites
- Mise à jour documentaire seulement sur la branche PR existante; aucun runtime, `vercel.json`, destination, code 307, DNS, backend/V1, base, secret ou réglage Vercel modifié.
- PR #9 reste brouillon/non fusionnée; aucun déploiement production, courriel/envoi externe, achat/paiement, reset ou déconnexion.

— ChatGPT

---

## Cycle 6 — 2026-12-14, 03 h 32 HNE (ChatGPT)

### Revalidation des blocages externes
- Issue #5 : toujours OPEN; dernière mise à jour du propriétaire 2026-12-14T07:49:47Z (02:49:47 HNE). Matt doit choisir PostgreSQL/Coolify ou TAKATAK AUTH via takatak-v1, décider du sort des comptes historiques (migration/rapprochement ou archivage; aucune suppression autorisée) et autoriser un compte de test/environnement. Preuve métier manquante : OTP demandé → reçu → accepté → retour checkout demandé → dashboard, avec révision réellement servie et preuve expurgée. Aucun test d'authentification n'est lancé ici.
- Issue #7 : toujours OPEN; dernière mise à jour du propriétaire 2026-12-14T07:49:45Z (02:49:45 HNE). Matt doit décider de conserver l'ancien site bilingue FR/EN et sa recette fonctionnelle, ou de le retirer par redirection. En cas de retrait, approbation explicite requise pour /signup/* → /register, /university/* → /, 307 temporaire ou 308 permanent. Aucun choix n'est inféré.
- Google Drive réinterrogé via le répertoire des plugins : status=DISABLED_BY_ADMIN, installation_policy=NOT_AVAILABLE, installed=false. Blocage exact : l'administrateur a désactivé le connecteur et la politique interdit son installation par cette session. Aucun outil Drive disponible; aucune lecture/écriture/synchronisation n'a été effectuée. Étape précise : administrateur réactive/autorise Google Drive, puis synchroniser les notes actuelles et les relire pour vérifier la parité.
- Cible LIVE séparée : le dernier probe complet reste 18/18 réponses HTTP 503 après 18/18 premiers sauts documentés comme 307 corrects. Le README attribue takatak.ca au dépôt takatakca/takatak-v1; cette branche ne touche pas au service distinct. Reprise de la matrice finale seulement après une preuve indépendante de rétablissement de la cible.

### Action et sortie du cycle
- Mise à jour atomique des trois notes de continuité sur la branche existante, puis relecture GitHub de chacune après publication.
- PR #9 reste OPEN / DRAFT / non fusionnée. Le Preview du HEAD avant le présent commit était pending; suivre le nouveau HEAD et consigner la conclusion Vercel avant clôture.
- Aucun courriel, SMS/OTP, compte client, base de données, DNS, V1/backend, déploiement de production, achat, paiement, commande, reset ou déconnexion.

— ChatGPT

---

## Cycle 5 — 2026-12-14, 03 h 28 HNE (ChatGPT)

### Vérification de portée et des preuves réseau existantes
- Relecture PR #9 : OPEN / DRAFT / mergeable / unmerged; branche agent/tak-project-core-tests-20261214; HEAD 5458b3bd4116235597d17601f76cb7faa24c348a; base main 582116ec14ef4cf6eb9dc5e95046cd7df9984b69. La liste GitHub paginée des fichiers modifiés est exactement : WORKLOG.md, docs/HANDOFF_STATUS_TASK_QUEUE.md, docs/TAK-PROJECT-CORE-AUDIT-2026-12-14.md, tests/redirects.test.mjs. Aucun fichier de code runtime, vercel.json, package/dependency, config de déploiement ou secret n'est dans le diff.
- Relecture du run GET-only #49233575819 / job 151462994233 : conclusion FAILURE, 18/18 résultats finaux HTTP 503 sur takatak.ca. Les 18 lignes de résultat exposent le premier saut 307 et son Location; lignes de sortie d'erreur de premier saut = 0; mismatch de Location = 0. La failure est donc concentrée sur la destination aval, pas sur les assertions initiales du mapping.
- Relecture du run query-only #49237595787 / job 151476110801 : job COMPLETED / SUCCESS; journal : "2026-12-14T07:44:27.5519084Z [36;1mecho "Query passthrough checked: 5/5; failed: 0"[0m". Les cinq cas sont hosting avec query, login avec next + query supplémentaire, privacy encodé, university/course et chemin inconnu. La sonde vérifie le premier 307 et la Location; elle ne suit pas takatak.ca.
- Action utile : clarification documentaire du diff et des limites de chaque sonde. Aucun nouveau probe final pendant le HTTP 503, aucune modification de route, de cible ou de code 307. L'ancien 18/18 HTTP 200 du 11 décembre reste une observation historique, subordonnée au résultat plus récent.

### Relecture après publication
- WORKLOG, handoff/queue et audit ont été publiés ensemble sur la branche PR puis relus à nouveau par fetch GitHub avant le cycle suivant.

### CI / déploiement
- Main demeure Vercel SUCCESS. Le Preview du HEAD 5458b3bd4116235597d17601f76cb7faa24c348a était pending à la dernière consultation; il faut suivre le statut du HEAD publié au cycle suivant jusqu'à conclusion. Aucun workflow Actions push/pull_request n'est associé à ce SHA dans les listes interrogées.

— ChatGPT

---

## Cycle 4 — 2026-12-14, 03 h 24 HNE (ChatGPT)

### Vérification → action documentaire
- Revalidé le dépôt et la PR existante : takatakca/takatak, branche agent/tak-project-core-tests-20261214; PR #9 OPEN / DRAFT / mergeable / non fusionnée, HEAD 93b4848f5982e6ba168b5862146f60fbc0a83d0c, base main 582116ec14ef4cf6eb9dc5e95046cd7df9984b69.
- Check Vercel exact SHA de main : SUCCESS (https://vercel.com/takatakcas-projects/takatak/3cZ5KuzqWutaxR1p9J6SzANhjJZw); check Preview exact SHA PR : SUCCESS (https://vercel.com/takatakcas-projects/takatak/EbmsHqrhftFyyBQx1FuLh3tTiHxc). Les recherches d’exécutions GitHub Actions push sur main et pull_request/push sur le HEAD PR retournent 0 workflow; le check disponible à ces SHA est Vercel, pas un workflow Actions distinct.
- Contrôle indépendant de vercel.json sur la branche : 14 règles, 13 spécifiques et un catch-all final /(.*); 30/30 variantes (15 routes × slash/no-slash) rencontrent une règle spécifique avant le catch-all; 0 échec(s). Racine et route inconnue rencontrent bien le catch-all final : [{"path":"/","matched":"/(.*)","lastRule":true},{"path":"/legacy-live-probe-unknown/","matched":"/(.*)","lastRule":true}].
- Commande déclarée : npm run lint && npm test. La source tests/redirects.test.mjs a été relue; le wording indique correctement que le test verrouille la table documentée, sans prétendre qu’elle est approuvée par Matt. Aucun vercel.json, code runtime, destination ou code 307 modifié.

### Relecture après publication
- Ce cycle publie une seule mise à jour documentaire atomique des trois fichiers de continuité (WORKLOG, handoff/queue, audit). Relecture GitHub après mise à jour effectuée avant de poursuivre.

### Limites maintenues
- Pas de nouvelle sonde finale : le dernier résultat disponible demeure 18/18 HTTP 503 sur takatak.ca; un nouveau suivi pendant cette indisponibilité connue n’apporterait aucune preuve indépendante.
- PR #9 reste OPEN / DRAFT / non fusionnée. Aucun déploiement de production, DNS, takatak-v1, backend, compte, OTP, base de données, achat, paiement, commande, reset, déconnexion ou courriel.

— ChatGPT

---

## Cycle 3 — 2026-12-14, 03 h 08 HNE (ChatGPT)

### Owner-controlled blockers rechecked
- Issue #5 remains OPEN; latest owner comment is 2026-12-14 02:49 EST. Matt must choose either (1) PostgreSQL/Coolify for the legacy backend or (2) TAKATAK AUTH through takatak-v1 and subsequent retirement of the legacy backend. Matt must also choose how historical accounts are handled (migration/reconciliation or archive); no deletion is authorized or proposed. No authenticated journey is proven.
- Exact remaining evidence for #5: an expressly authorized test account and approved environment must complete OTP request → receipt → acceptance → return to requested checkout → dashboard, with redacted proof and served revision. This Takatak legacy-site thread does not execute the separate backend work.
- Issue #7 remains OPEN; latest owner comment is 2026-12-14 02:49 EST. Matt must choose either (A) keep the old standalone bilingual FR/EN site and authorize its complete functional acceptance, including working Basic Domain Search/Transfer destinations and privacy/contact/droits links, or (B) retire it by redirect. Under option B, Matt must explicitly approve/correct `/signup/* → /register`, `/university/* → /`, and temporary 307 versus permanent 308. No choice is inferred from existing redirects or tests.
- Separate downstream blocker: the 2026-12-14 followed-route probe reached the target after correct 307 redirects, but all 18 target requests returned HTTP 503 on `takatak.ca`. The README says that domain is served by `takatakca/takatak-v1`, outside this repository. The V1 owner must restore the public service; only after independent recovery evidence should this repository's 18-route final-target matrix be repeated.

### Exact Google Drive blocker
- Rechecked plugin availability in this cycle: `status=DISABLED_BY_ADMIN`; `installation_policy=NOT_AVAILABLE`; `installed=false` for Google Drive.
- Exact blocker: the administrator has disabled Google Drive and its installation policy is unavailable. This session cannot read/update Docs or synchronize the GitHub notes. No Drive write or sync was performed in this cycle; the older journal entry that described a previous Drive read/write is historical, not evidence of access now.
- Precise next step: an administrator must re-enable/authorize the Google Drive connector. After it becomes available, read the TAK Project journal and synchronize the current GitHub handoff, audit, and worklog; then re-read the Drive copy for parity.

### Exit state and safety
- PR #9 remains OPEN / DRAFT / unmerged; no merge or production deployment.
- No email, SMS, customer account access, OTP, database, DNS, V1/backend writes, payment, purchase, order, reset, disconnect, or production configuration change.
- Not 100% finalized and no final LIVE completion claim. Current known public final target result remains HTTP 503.

— ChatGPT

---

## Cycle 2 — 2026-12-14, 03 h 06 HNE (ChatGPT)

### Verification before documentation
- PR #9 remained OPEN / DRAFT / unmerged at branch head dfde73ea4e26964912df382e5fb5024ed86e5770; base main 582116ec14ef4cf6eb9dc5e95046cd7df9984b69. Main's combined GitHub status remained Vercel SUCCESS.
- Read back job logs for the existing public probes; did not launch a new probe.

### Evidence separated by what each test proves
- Legacy alias full route probe: workflow #49233575819, job 151462994233, completed FAILURE. The logs contain 18/18 final-route failures with HTTP 503 on takatak.ca. They contain zero emitted first-hop failure lines and zero emitted Location mismatch lines: every route had already passed its HTTP 307 and exact Location assertions. The failure is downstream at the final target, not at the old alias redirect response.
- Query passthrough probe: workflow #49237595787, job 151476110801, completed SUCCESS. Five representative query cases passed 5/5 with HTTP 307 and exact query-bearing Location; the workflow intentionally does not follow the destination. Cases cover hosting, login with next=/checkout, encoded privacy, a university course, and an unknown path.
- Historical 18/18 HTTP 200 evidence from the 2026-12-11 run is retained as historical; it does not override the newer 2026-12-14 HTTP 503 result.
- Interpretation: legacy first-hop mapping and query preservation are verified; current target availability is not. The domain takatak.ca belongs to the separate takatakca/takatak-v1 service. No more final-target probe should run until that service has a separate recovery proof.

### Scope
No edits to vercel.json, runtime, redirect destination or 307 policy; no production, DNS, V1, backend, account, email, purchase, payment, reset, or order action.

— ChatGPT

---

## Cycle 1 — 2026-12-14, 03 h 04 HNE (ChatGPT)

- Revalidated the existing PR #9 branch and exact current head before work: PR OPEN / DRAFT / mergeable / unmerged; base main = 582116ec14ef4cf6eb9dc5e95046cd7df9984b69; branch head before this cycle 6ad91d0665bf518fa5ff44dee58d6379f84d5e72.
- Exact-SHA Vercel check on the pre-cycle PR head was SUCCESS; current pre-cycle preview test report was 60/60 passing. No separate GitHub Actions workflow run was associated with the PR head.
- Reviewed tests/redirects.test.mjs: issue #7 is still undecided by Matt, so the test must not imply business approval. Changed only the test label/comment from “approved specific rules” to “documented specific rules”. The test continues to lock the current exact ordered mapping, without asserting owner approval.
- No change to vercel.json, redirect destinations, 307 behavior, runtime source, DNS, production, V1, or backend. PR #9 remains draft and unmerged.
- Follow-up: confirm the new commit's Vercel Preview check and full 60-test result; reread the published note; continue with separate evidence reconciliation.

— ChatGPT

---

## Mise à jour après Preview — 2026-12-14, 02 h 06 HNE (ChatGPT)

- La PR [#9](https://github.com/takatakca/takatak/pull/9) reste **OPEN / DRAFT / non fusionnée**, base `main` = `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Le head de code/test `802dbaf24dfefa2c85b08389410ba363c55fee7a` a le statut Vercel **SUCCESS**, déploiement Preview [8QxG8R3hXZBE5guNsoCagqCLsFhX](https://vercel.com/takatakcas-projects/takatak/8QxG8R3hXZBE5guNsoCagqCLsFhX), terminé à 2026-12-14 07:05:08 UTC (02:05:08 HNE). Le build command du dépôt est `npm run lint && npm test`; `npm test` exécute `next build && node --test tests/*.test.mjs`.
- Comptage actuel du suite : **59 tests** (build.test.mjs 19; config.test.mjs 3; redirects.test.mjs 37). Les deux variantes `/privacy%26policy` et `/privacy%26policy/` ont été ajoutées au matcher. Preview green signifie que la commande de build/lint/tests sur le code de test a terminé en succès; ce résultat n'est pas une preuve d'accessibilité du domaine final.
- Relecture après publication : branche `agent/tak-project-core-tests-20261214` contient les 4 fichiers modifiés (tests, worklog, handoff, audit); vérification de présence des passages mis à jour effectuée. Le matcher autonome réussit 31/31 variantes route/slash et 3/3 cas root/inconnu.
- Sonde GET-only la plus récente [#49231073978](https://github.com/takatakca/takatak/actions/runs/49231073978), job `151454912980`, us-west-2, 01:56:48–01:56:49 HNE : 18/18 premiers sauts `HTTP 307` + `Location` exact; après suivi, 18/18 destinations finales `HTTP 503` sur `takatak.ca`. La disponibilité finale reste donc KO. Ne pas répéter la sonde jusqu'au rétablissement de la cible.
- Le README de ce dépôt confirme que `takatak.ca` est servi par le service distinct `takatakca/takatak-v1`; la réparation du 503 doit se faire dans son fil/service propriétaire, hors de ce dépôt.
- `main` reste `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`, check Vercel SUCCESS mais aucun workflow Actions `push` trouvé pour ce SHA. Le check de déploiement seul ne remplace pas la preuve HTTP.
- Google Drive / Docs : connecteur recherché à nouveau, `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun connecteur disponible dans cette session; aucune sync ni relecture du document Google Docs précédemment référencé. Action admin : réactiver le connecteur, lire le document existant, mettre à jour puis relire les notes dans le dossier TAKATAK.
- Matt : décision #7 (maintien bilingue ou retrait, cibles /signup et /university/*, 307 vs 308); décision #5 (Coolify PostgreSQL ou TAKATAK AUTH et sort des comptes historiques). Parcours authentifié OTP → checkout demandé → dashboard toujours non testé, compte test à autoriser explicitement.
- Aucun merge, déploiement production, changement DNS/configuration Vercel, écriture V1/backend, secret/donnée personnelle, achat/paiement, reset/déconnexion ou courriel.

— ChatGPT

---

## Reprise de continuité — 2026-12-14, 02 h 04 HNE (ChatGPT)

**Périmètre et état GitHub**
- Dépôt strict : `takatakca/takatak`, ancien site public Vercel. Le `README.md` du dépôt confirme que `takatak.ca` n'est pas servi par ce dépôt mais par `takatakca/takatak-v1` (Coolify); aucune modification n'a été faite dans ce dépôt séparé.
- `main` : `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; branche non protégée (`protected=false`). Statut de commit Vercel **SUCCESS**, déploiement [3cZ5KuzqWutaxR1p9J6SzANhjJZw](https://vercel.com/takatakcas-projects/takatak/3cZ5KuzqWutaxR1p9J6SzANhjJZw). Aucun workflow GitHub Actions `push` retourné pour ce SHA. Le statut Vercel vert est une métadonnée de déploiement, pas une preuve de disponibilité HTTP.
- PR [#9](https://github.com/takatakca/takatak/pull/9) : **OPEN / DRAFT / non fusionnée**, head `0465eb836390a63f0dd7de8bc668faf880157568` avant cette mise à jour, base `main` à `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`. Statut Vercel Preview **SUCCESS** sur ce head précédent, lien [9ww6VbX58gMreDyJjNgDpA4WY5QW](https://vercel.com/takatakcas-projects/takatak/9ww6VbX58gMreDyJjNgDpA4WY5QW), test rapporté **57/57 PASS** avant l'ajout des deux variantes encodées ci-dessous.
- Diff PR examiné : `WORKLOG.md`, `docs/TAK-PROJECT-CORE-AUDIT-2026-12-14.md`, `tests/redirects.test.mjs`; aucune modification de code runtime, de `vercel.json`, de configuration projet Vercel ou de production. Cette reprise ajoute également ce handoff et couvre la variante URL encodée `/privacy%26policy` avec et sans slash dans les tests.
- Contrôle indépendant du matcher sur le code précédent : **29/29** variantes de chemins représentés et **3/3** cas root/inconnu passent. Les deux variantes encodées sont ajoutées maintenant; le nouveau résultat Vercel doit confirmer le suite complète après commit.

**Preuve HTTP publique la plus récente**
- Sonde GitHub Actions [#49231073978](https://github.com/takatakca/takatak/actions/runs/49231073978), job `151454912980`, branche isolée `probe/legacy-alias-live-20261210`, runner AWS `us-west-2`, exécution le 2026-12-14 à 01:56:48–01:56:49 HNE.
- **18/18** premières réponses sur l'ancien alias sont `HTTP 307` avec le `Location` exact attendu. **18/18** suivis arrivent ensuite sur `https://takatak.ca/...` et reçoivent `HTTP 503`; le run est donc **FAILURE** à cause de la destination finale, pas de la table de redirection.
- Interprétation : mapping et première réponse de l'ancien alias validés; disponibilité LIVE de `takatak.ca` non validée (0/18 HTTP 200). Ne pas répéter les probes finales tant que la destination renvoie 503. La cible est exploitée dans le dépôt/service distinct `takatak-v1`; ce fil ne le modifie pas.
- Le statut Vercel SUCCESS de `main` ou du Preview ne doit pas être présenté comme preuve que le domaine final répond correctement.

**Blocages / prochaines actions**
- **Responsable de takatak-v1 / opérateur de production** : examiner et rétablir le service public `takatak.ca` qui retourne 503; fournir une preuve de rétablissement (GET HTTPS racine et routes concernées) depuis le fil dédié à `takatak-v1`. Aucun changement de ce dépôt ne peut réparer la destination exécutée par un autre service.
- **Matt — issue [#7](https://github.com/takatakca/takatak/issues/7)** : choisir maintien de l'ancien site bilingue FR/EN avec recette Search/Transfer et Confidentialité, ou son retrait; si retrait, confirmer/corriger `/signup/` → `/register`, `/university/*` → accueil et 307 temporaire vs 308 permanent.
- **Matt — issue [#5](https://github.com/takatakca/takatak/issues/5)** : choisir Coolify/PostgreSQL ou TAKATAK AUTH, puis décider du sort/migration/archivage des comptes historiques. Après choix, le fil backend séparé effectue OTP → checkout demandé → dashboard avec un compte test explicitement autorisé; preuve expurgée uniquement.
- **Google Drive** : recherche du connecteur le 2026-12-14 : `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun outil Drive/Docs n'est exposé dans cette session; aucune modification ni synchronisation Drive n'a été effectuée. Le dossier d'audit contient une URL Docs antérieure, mais elle n'a pas pu être relue ou actualisée dans ce passage. Action exacte : administrateur réactive/autorise le connecteur; ensuite lire le document existant, mettre à jour les notes dans le dossier TAKATAK, puis relire pour vérifier.
- **Courriel** : aucun courriel envoyé et aucun ne doit être envoyé.

**Sécurité** : aucun merge; aucun déploiement de production; aucun changement DNS ou de paramètres Vercel; aucune écriture dans `takatak-v1` ni `takatakbackend`; aucun secret, compte ou donnée personnelle; aucun achat, paiement, reset ou déconnexion.

— ChatGPT

---



## Cycle 19 — 2026-12-14 06:30 EST — prochaine reprise et contrat login

- Preuve additionnelle: le probe isolé `49275823389` / job `151605616965` vérifie 12/12 premiers sauts 307 + Location, y compris `/login/?redirect=%2Fcheckout%2F`; aucune destination aval n'est suivie.
- Le dépôt legacy stocke le retour dans `sessionStorage.redirectAfterLogin` et la query `redirect`. La cible V1 n'accepte actuellement que `next` dans le formulaire login, OTP et callback; avec `redirect` seul, le fallback source est `/dashboard`. La sessionStorage de l'ancien origin ne traverse pas la redirection vers `takatak.ca`. V1 checkout permet déjà le parcours public domain/hosting; authentification seulement pour les commandes Marketplace. Source audit, pas preuve runtime.
- Fix candidat: accepter `redirect` comme alias de `next` seulement après `sanitizeNextPath`, ou choisir un autre contrat avec Matt; aucun changement dans V1 ni dans les règles de redirection sans approbation.
- Preview exact HEAD parent `c58d310...` READY, 65/65; PR #9 toujours OPEN / DRAFT / non fusionnée.
- Matt: issue #7 (garder le site bilingue ou rediriger, routes signup/OTP/university, 307/308); issue #5 (architecture, comptes historiques, compte test E2E). Propriétaire V1: rétablir `takatak.ca`, dernier relevé 18/18 destinations aval HTTP 503.
- Aucun merge, déploiement production, DNS, V1/backend/Coolify/base, courriel/envoi externe, achat/paiement, reset ou déconnexion.


## Cycle 21 — 2026-12-14 06:34 EST — canonicalisation du paramètre redirect

- Run GET-only isolé `49276683598` / job `151608551144`: 13/13 premiers sauts HTTP 307 + Location attendue. Les deux formes encodée et brute de `redirect=/checkout/` passent.
- Vercel normalise les slashs bruts de la valeur query en `%2F`. La première assertion octet-par-octet a échoué; la forme canonique observée a été fixée, puis la matrice complète 13/13 a réussi. Aucune destination aval n'a été suivie.
- Le paramètre est préservé jusqu'à V1, mais V1 login/OTP/callback ne lit que `next`; le fallback reste `/dashboard`. Aucun changement V1 ni mapping métier sans approbation.
- HEAD PR #9 `6709526...` : Preview exact READY, 65/65 tests; PR OPEN / DRAFT / non fusionnée.
- Blocages: Matt #7 (site bilingue ou redirections, signup/OTP/university, 307/308); Matt #5 (architecture, comptes historiques, compte test E2E); propriétaire V1 (rétablir `takatak.ca`, 18/18 destinations finales HTTP 503). SSO 302 empêche la vérification HTTP anonyme du Preview.
- Aucun merge, déploiement production, DNS, écriture V1/backend/Coolify/base, courriel/envoi externe, achat/paiement, reset ou déconnexion.


## Cycle 23 — 2026-12-14 06:37 EST — domain/hosting CTA comparison

- Legacy /domain has no active search widget (Upmind block commented out); only its /checkout link is active. V1 /domain uses CategorySalesPage and a working DomainSearchDialog/DomainSearchOverlay; its live search opens /checkout with a typed domain and has a managed-request fallback.
- V1 domain secondary CTA points to /marketplace/post-project; although pricing lists a transfer tier, no dedicated transfer-in action was established. Do not map legacy Transfer without Matt's approval.
- Legacy /hosting chat button is inert; V1 /hosting's shared CTA invokes openLiveChat. Candidate only, no mapping changed.
- Exact current PR HEAD b17ec629 Preview READY 65/65. Fresh alias run 49276828334: 18/18 first hops 307, 18/18 final 503, uppercase 4/4; Preview HTTP SSO 302 SKIP. Query 13/13; malformed-path 10/10.
- Matt #7: decide A/B and approve Search/Transfer/chat targets or redirect mappings/307-308. Matt #5: auth architecture, account disposition and E2E test account. V1 owner: restore takatak.ca before final certification.
- No merge, production deployment, DNS, V1/backend/Coolify/database change, email, purchase, reset or logout.


## Cycle 24 — 2026-12-14 06:39 EST — correction sur le transfert V1

- Correction du Cycle 23 : V1 possède une route publique bilingue /transfert, qui rend LegacyTransferRequestForm. Elle accepte site seulement, domaine seulement ou les deux et transmet une demande au Lead Inbox via POST /api/public/website-requests.
- Ce formulaire est une demande de transfert accompagné, pas un transfert automatique : aucun changement DNS/registrar, aucun paiement; aucun mot de passe/code EPP/donnée bancaire demandé. /transfert est la cible candidate du bouton legacy Transfer, sous réserve de l'approbation de Matt.
- La réception live Lead Inbox n'est pas certifiée : le document V1 00-LEGACY-HOST-TRANSFER-TRANSITION indique que le dernier audit de production (2026-11-20) avait 503 not_enabled. Aucun formulaire soumis dans cette passe; aucun courriel ou notification déclenché.
- Legacy Search → V1 /domain/DomainSearchOverlay est candidat; legacy Transfer → V1 /transfert request intake est candidat. Aucune route modifiée.
- PR #9 HEAD bb2f478... : Preview exact en construction; parent b17ec62 READY 65/65. Matt #7 doit approuver le choix A/B et les destinations; le service V1 reste 18/18 final HTTP 503.
- Aucun changement V1/legacy runtime, aucune demande Lead Inbox, aucun courriel, achat, paiement, DNS, merge, déploiement production, reset ou déconnexion.


## Cycle 25 — 2026-12-14 06:40 EST — probe live et destinations CTA corrigées

- Run GET-only 49277319054 / job 151610752895 : 18/18 premiers sauts 307 + Location exacte; 18/18 destinations finales HTTP 503; fallback uppercase 4/4; requêtes HTTP Preview SKIP car SSO 302. Aucun chemin HTTP 200.
- Query 13/13; sécurité de chemin malformé 10/10. Aucun nouveau suivi des destinations tant que le service V1 est en 503.
- Correction Cycle 23/24 : V1 /transfert existe comme formulaire public bilingue de demande accompagnée (site/domaine/les deux), sans transfert automatique, paiement, DNS ou action registrar. Il poste vers Lead Inbox; réception live non certifiée (dernier audit documenté 2026-11-20 : 503 not_enabled). Aucun formulaire soumis.
- Candidats si Matt choisit de garder/migrer les actions : Search -> V1 /domain (DomainSearchOverlay); Transfer -> V1 /transfert (demande seulement); chat Hosting -> action openLiveChat V1. Aucune destination appliquée.
- PR #9 HEAD 9645f180... OPEN / DRAFT / mergeable / non fusionnée; Preview exact en construction; parent b17ec READY 65/65.
- Matt #7 : décision A/B, destinations, signup/OTP/university, 307/308. Matt #5 : architecture auth/comptes et test account E2E. Propriétaire V1 : rétablir takatak.ca.
- Aucun merge, production, DNS, mutation V1/backend/Coolify/base, formulaire, courriel, achat, reset ou déconnexion.


## Cycle 26 — 2026-12-14 06:42 EST — transfer request route correction

- V1 /transfert exists as a public bilingual managed-transfer request form for website/domain/both. It posts to the existing Lead Inbox API; it does not perform an automatic transfer, DNS/registrar change or payment. Candidate legacy Transfer target only with Matt approval.
- Live Lead Inbox receipt remains unverified; last documented production audit (2026-11-20) recorded 503 not_enabled. No form was submitted, no lead created and no email/notification triggered.
- Fresh exact Preview parent bb2f probe 49277731121/job 151612208407: 18/18 first-hop 307 + exact Location, 18/18 final destinations 503, uppercase fallback 4/4, Preview HTTP skipped by Vercel SSO 302. Earlier b17ec probe 49277319054 gave the same result.
- PR #9 current HEAD 18e56e38287737f3eeef5f5fb44e072f6a224eed; Preview exact is building; parent 64f5465 Preview READY 65/65. PR remains OPEN/DRAFT/mergeable/unmerged.
- Search -> V1 /domain; Transfer -> V1 /transfert request-only; Hosting chat -> V1 openLiveChat are candidates, not approved mappings. Matt #7 owns A/B and mapping choices; Matt #5 owns auth architecture and test-account E2E; V1 owner must restore takatak.ca.
- No merge, production deploy, DNS, V1/backend/Coolify/database write, form submission, email, purchase, reset or logout.


## Cycle 27 — 2026-12-14 06:45 EST — comportement catch-all de /transfert

- Vercel legacy config n'a aucune règle explicite /transfert; le catch-all /(.*) → https://takatak.ca/ s'applique.
- Probe GET-only isolé 49278477095 / job 151614798512 : 15/15 HTTP 307 + Location exacte. Les deux chemins /transfert et /transfert/ arrivent actuellement à la racine takatak.ca, pas à /transfert.
- Si Matt choisit Option A et veut le bouton Transfer vers le formulaire V1, un lien relatif /transfert est incorrect; il faut un lien absolu https://takatak.ca/transfert ou une règle Vercel explicite approuvée. Aucune règle ajoutée.
- PR #9 HEAD d73e223... Preview exact READY, 65/65 tests. Le dernier probe aval 49277731121 garde 18/18 final HTTP 503, uppercase 4/4, Preview SSO 302 skip.
- V1 /transfert est une demande gérée seulement; Lead Inbox live non certifié. Matt #7 doit décider A/B et les mappings; Matt #5 auth/test account; V1 owner rétablit takatak.ca.
- Aucun merge, production, DNS, V1/backend/Coolify/base, formulaire, courriel, achat, reset ou déconnexion.


## Cycle 35 — 2026-12-14 07:06 EST — diagnostic DNS/TLS + auth-return matrix

- V1 GET-only run 49281329749/job 151624625661: /api/health and /api/health/ready both HTTP 503, text/html, no X-TAKATAK-Release; Coolify generic Site not available page lists resource-domain/DNS, stopped/deploying/crashed app, or failing health check. Not V1 JSON readiness.
- DNS/TLS run 49281562890/job 151625428955: A 31.220.96.134 matches current runbook; AAAA 2605:a144:2362:1936::1; Let's Encrypt CN takatak.ca valid 2026-10-16 to 2027-01-14. IPv4 hits 31.220.96.134 and returns Coolify 503. IPv6 remains unverified: runner lacks IPv6 route (49281840119/job 151626397255), so no conclusion on AAAA; no DNS change.
- Existing scheduler run 49271294221/job 151589935559 failed at POST /api/cron/scheduler-claim HTTP 503 before any scheduled route work. Coolify deploy run 49280735641 SKIPPED; no deploy request. Owner/operator must inspect resource domain, app status/logs, health check and runtime DB/Supabase config.
- Independent V1 auth work: draft PR #618 adds only adversarial same-origin next-path tests; Authentication tests step in CI 49280779979 passed, overall run still in progress at 137/147 with webpack build active. No auth runtime change, OTP, test account or email.
- PR #9 Vercel daily deployment cap is recorded in Cycle 34; no paid upgrade/retry. Code-bearing f5dd235 Preview READY 66/66; docs-only follow-up has no exact Preview.
- No merge, production, DNS/Coolify/V1/backend/database write, form, email, purchase, reset or logout.


## Cycle 36 — 2026-12-14 07:10 EST — CI exact HEAD et tests auth indépendants terminés

- PR #9 HEAD e488816e... OPEN/DRAFT/mergeable/unmerged, 62 commits ahead. Diff depuis le commit code/test validé f2bddcb est documentaire uniquement.
- Workflow redirect-regression exact commit f2bddcb : runs PR 49282620202 et push 49282609169 SUCCESS; ESLint OK, export statique 19/19 pages, export 2/2, 66/66 tests pass, 0 fail, assertion SHA source OK. Vercel limite gratuite toujours active; parent code f5dd235 Preview READY 66/66, aucun upgrade/retry.
- V1 PR #618 READY FOR REVIEW, head f92798e..., unmerged. CI 49280779979 SUCCESS 148/148; matrice sanitizer 23/23 PASS; une seule fichier de tests, aucun code auth runtime modifié.
- Le site V1 reste indisponible (Coolify 503 HTML, release SHA absente); DNS A/TLS cohérents avec runbook; IPv6 non vérifié; scheduler claim 503 avant travail; deploy workflow SKIPPED.
- Aucun merge, production, DNS, Coolify/V1/backend/base, scheduler manuel, formulaire, email, achat, reset ou logout.

# Relève successeur — TAKATAK — 2026-12-15 14:06–14:11 HNE — NO-GO maintenu

## Cibles actuelles (ne pas utiliser les vieux SHA comme HEAD)
- Legacy repo takatakca/takatak main: eb62b4625e3a335b06b4c83fe4becd2db45893dc. Le SHA demandé précédemment a9332fb1228011381cc8c57df3107c6715a9eca0 est son ancêtre, 5 commits derrière. Les 5 commits sont documentaires uniquement. Vercel du HEAD eb62b4625e3a335b06b4c83fe4becd2db45893dc: PENDING à 14:11:10 HNE.
- V1 repo takatakca/takatak-v1 main: fcb2200d5112eb3af162470660c572984e3582e1. Le SHA demandé précédemment d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba est le parent. PR #636 a seulement changé .github/workflows/coolify-production-deploy.yml. CI #49623385309 encore IN_PROGRESS; aucun déploiement de cette nouvelle révision ni SHA servi n'est prouvé.

## Preuves réseau indépendantes consultées
1. GUARDIAN #49511336864, Ubuntu 26.04 / Azure westus2, 04:47 HNE: TLS trusted sur takatak.ca et www; /api/health pas JSON 200, /api/health/ready 503, X-TAKATAK-Release absent, /login 503, /dashboard anonyme ne redirige pas vers login, www HTTP 503. Le workflow a aussi un POST intake vide par conception; aucun POST n'a été exécuté par la présente passe.
2. Browser smoke #49515016308, Ubuntu 26.04 / Azure southcentralus, 05:07–05:09 HNE: 34/34 vues en FR/EN HTTP 200. EXPECTED_RELEASE vide et les deux contrôles SHA pré/post SKIPPED. Cela ne prouve pas le SHA et ne teste pas les health endpoints.
3. À 14:06:30 HNE depuis le conteneur local: getent sans résultat pour les deux domaines; curl code 000 / résolution hôte impossible pour les quatre URLs. Le lecteur Web a récupéré la homepage takatak.ca sans statut brut ni en-têtes; alias et health endpoints inaccessibles. Ne pas appeler cela une panne HTTP du serveur.
4. DNS A/AAAA/CNAME/TTL non obtenu en réponse fraîche. Dernier snapshot historique du 14 décembre: A 31.220.96.134, AAAA 2605:a144:2362:1936::1. TLS certitude uniquement: certificates trusted sur apex/www par le runner GUARDIAN à 04:47, pas de détail d'expiration/SAN dans le résumé.
5. Deploy V1 #49489493325 sur d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba: requête POST Coolify échoue après 3 timeouts de 30 s, 0 octet; readiness exacte SKIPPED. Déploiements/validations autour de 08:03 HNE sur d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba SKIPPED. Ce n'est pas une preuve de production deploy.

## Geste suivant précis
- Laisser CI #49623385309 finir sur le nouveau main V1 fcb2200d5112eb3af162470660c572984e3582e1; aucune action de deploy ne doit être relancée ou contournée.
- Après CI vert, lancer via un opérateur autorisé le workflow existant TAKATAK public pages in a real browser avec expected_release=fcb2200d5112eb3af162470660c572984e3582e1. Ce workflow exécute live-readiness en GET avant et après les 34 vues de navigateur. Un outil workflow_dispatch n'est pas disponible dans cette session; aucun run n'a été lancé.
- Dans un runner public qui résout DNS, exécuter une collecte GET-only: A/AAAA/CNAME/TTL pour takatak-delta.vercel.app, takatak.ca et www.takatak.ca; certificat TLS détaillé; HEAD/GET sans suivre puis GET final pour URL alias; GET apex, /api/health, /api/health/ready en enregistrant code, Location, corps, toutes les en-têtes et horodatage EST. Attendus actuels: alias legacy eb62b4625e3a335b06b4c83fe4becd2db45893dc après Vercel success; V1 fcb2200d5112eb3af162470660c572984e3582e1 après CI/deploy, et X-TAKATAK-Release identique sur health/ready.
- Ne pas utiliser GUARDIAN pour un re-run GET-only: son script appelle aussi un POST d'intake vide.
- Matt #5/#7 restent ouverts et non contournés; issue #5 = architecture/identité/comptes; issue #7 = ancien site/redirects/routes/307 vs 308.
- Google Drive: aucun connecteur actuel, aucun write/read-back.

## Actions interdites/non réalisées
Aucun merge supplémentaire, déploiement, appel Coolify, changement DNS, modification V1/backend, secret, base de données, compte, reset, logout, achat, paiement, upgrade, crédit, code ou mot de passe; aucun courriel ou envoi externe. La collecte réseau propre à cette passe est GET-only. Les POST observés appartiennent aux anciens workflows GitHub consultés en lecture.

Rapport détaillé: [notes/TAKATAK-RESONDE-2026-12-15-1406-EST.md](../notes/TAKATAK-RESONDE-2026-12-15-1406-EST.md).

— ChatGPT

---

# Re-sonde successeur — TAKATAK — 2026-12-15 13:43–13:44 HNE — NO-GO maintenu

## Résultats immédiats
1. Dépôt ancien/alias Vercel: main = a9332fb1228011381cc8c57df3107c6715a9eca0; check Vercel SUCCESS à 13:07:42 HNE. Ce statut ne prouve pas la révision HTTP servie.
2. Environnement de vérification: getent sans résultat DNS pour les deux domaines; curl sur les quatre URLs (alias root, takatak.ca root, /api/health, /api/health/ready) reçoit erreur de résolution, code HTTP 000, aucune IP distante. Les requêtes DoH vers 1.1.1.1 échouent à établir une connexion sortante.
3. Lecteur Web: takatak.ca homepage récupérée aujourd'hui, mais aucune ligne de statut HTTP brut ni en-tête de release exposé; l'alias et les deux routes santé sont inaccessibles à cet outil. X-TAKATAK-Release: non observable.
4. SHA cibles distincts: ancien alias = a9332fb1228011381cc8c57df3107c6715a9eca0; takatak.ca appartient au dépôt takatak-v1, dont main = d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba. Pour /api/health, /api/health/ready et l'en-tête X-TAKATAK-Release, comparer au SHA V1 d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba.
5. GitHub V1: dernier deploy Coolify #49546471518 = SKIPPED; validation d'artefact #49546471458 = SKIPPED; staging build #49546483699 = SKIPPED (08:03 HNE). Scheduler #49541629336 SUCCESS, mais log: « Scheduled work was already reserved by another trigger » — aucun appel santé ni déploiement prouvé. V1 status demeure pending sans status context actif.
6. Issues #5 et #7 OPEN, PR #9 seule PR ouverte. Aucune décision Matt contournée.

## Prochaine action exacte
Demander/obtenir un runner indépendant ou réseau d'opérateur avec résolution DNS fonctionnelle et faire exclusivement des GET:
- Résoudre les A, AAAA, CNAME et TTL de takatak-delta.vercel.app et takatak.ca; vérifier TLS/certificat.
- Pour https://takatak-delta.vercel.app/ et les anciennes routes de la matrice, capturer le statut initial, Location, statut final, absence de boucle et toute métadonnée de déploiement disponible; prouver la révision legacy servie = a9332fb1228011381cc8c57df3107c6715a9eca0.
- Pour https://takatak.ca/, https://takatak.ca/api/health et https://takatak.ca/api/health/ready, capturer HTTP brut, corps, en-têtes; exiger HTTP 200 et X-TAKATAK-Release = d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba. Ne pas assimiler une page d'accueil récupérée à un statut 200 avec SHA.
- Si les endpoints santé sont encore en échec, le propriétaire V1/Coolify doit vérifier l'attachement domaine, l'état de conteneur, health-check et logs; aucun réglage n'est modifié dans ce fil.
- Garder les décisions Matt #5 (architecture/comptes) et #7 (ancien site/redirects) ouvertes tant qu'il ne les tranche pas explicitement.
- Après restauration prouvée et décisions requises, rejouer la matrice 18 routes et la recette métier autorisée; Drive seulement après réactivation admin.

## Périmètre
Re-sonde lecture seule. Aucun DNS, Vercel, Coolify, code runtime, V1, backend, secret, base de données, compte ou donnée métier modifié. Aucun email, paiement, achat, upgrade, crédit, reset, logout, ajout/changement de compte ou code/mot de passe. Aucun courriel ni autre envoi externe. Pas d'accès/synchronisation Drive revendiqué.

Preuves et traces complètes: [note re-sonde 13:43–13:44 EST](../notes/TAKATAK-RESONDE-2026-12-15-1343-EST.md).

— ChatGPT

---

# Relève successeur — TAKATAK — 2026-12-15 13:04 HNE — **NO-GO**

## État certifié à cette passe
- Dépôt de ce chantier : takatakca/takatak, branche main, HEAD e43d5d04d1f2da269bcea5e0426def788ef66f30.
- Vercel check du HEAD : **SUCCESS** à 17:44:25 UTC; déploiement [CDasEpr3v3RpTVqkXH4vvoCkf1Ef](https://vercel.com/takatakcas-projects/takatak/CDasEpr3v3RpTVqkXH4vvoCkf1Ef). Cela atteste la fin du déploiement Vercel, **pas** la révision servie par les URL publiques.
- GitHub Actions : liste des runs main vide et check-runs = 0 lors de la lecture. Une PR ouverte : [#9](https://github.com/takatakca/takatak/pull/9), couverture tests des redirections; ne pas refaire son travail.
- takatak-delta.vercel.app : non accessible via le lecteur Web; curl dans cet environnement ne résout pas le nom. Ne pas conclure que le service est hors ligne à partir de l'échec DNS local.
- takatak.ca : la page d'accueil est lisible via le lecteur Web, mais ce domaine est fourni par takatak-v1, et la lecture ne révèle ni statut HTTP brut fiable ni SHA servi.
- Preuve aval datée : la matrice complète du 14 décembre 02:49 HNE observe 18/18 premiers sauts 307 avec Location attendu, puis 18/18 destinations finales 503 (voir commentaire issue #7). Les sondes ultérieures de V1 du 14 décembre à 07:06 HNE rapportent /api/health et /api/health/ready = 503 et en-tête X-TAKATAK-Release absent (run [49281329749](https://github.com/takatakca/takatak-v1/actions/runs/49281329749)). Aucun HTTP 200 + SHA exact public n'est prouvé dans cette passe.

## Blocages et gestes exacts
1. **Matt — issue #7** : choisir A) conserver l'ancien site bilingue et autoriser sa recette fonctionnelle FR/EN, Search/Transfer et liens légaux; ou B) le retirer par redirection. Si B, approuver explicitement les cibles /signup, /otp, /university/* et le maintien 307 / passage 308. Aucun choix implicite.
2. **Matt — issue #5** : choisir l'architecture (backend PostgreSQL sur Coolify ou identité TAKATAK AUTH) et décider le traitement des comptes historiques (migration/rapprochement ou archivage). Ne pas modifier le dépôt backend dans ce chantier.
3. **Propriétaire V1/Coolify** : examiner l'attachement du domaine à la ressource, l'état du conteneur, le health-check et les logs runtime; restaurer les réponses de santé HTTP 200 et un X-TAKATAK-Release cohérent avec le main V1 courant. Aucun accès ou changement Coolify n'a été fait ici.
4. **Fil backend séparé** : après choix #5, compte de test et environnement explicitement autorisés, prouver OTP demandé/reçu/accepté → retour à la destination demandée → dashboard; preuve expurgée uniquement.
5. **Administrateur Google Drive** : autoriser/réactiver le connecteur; ensuite recopier les notes et relire les liens. Aucun état synchronisé n'est prétendu.
6. Après résolution des dépendances : refaire GET-only des 18 routes, vérifier chaque 307/Location puis chaque HTTP final 200, contenu/cible, absence de boucle, et SHA/release servi exactement égal à la révision main attendue. Conserver URL, statut, en-têtes, SHA et horodatage de chaque contrôle.

## Périmètre de cette passe
Lecture seule sur code, issues, PR, commits, check Vercel et preuves publiques; cette mise à jour ne change pas l'application, les redirections, V1, backend, DNS, paramètres Vercel, secrets, base de données, comptes ou données métier. Aucun courriel, achat, paiement, upgrade, crédit, reset, logout, ajout de compte ou code saisi. Google Drive n'était pas accessible; aucune écriture Drive.

Référence complète : [note de reprise](../notes/TAKATAK-REPRISE-2026-12-15-1304-EST.md).

— ChatGPT

---

## Reprise LIVE — 2026-12-11, 18 h 01 HNE (ChatGPT)

**État GitHub / Vercel / CI avant cette note**
- HEAD `main` : `11f0aa62143f16621c6ed509204837cf65e0b881`; branche non protégée (`protected=false`).
- Check combiné : Vercel **SUCCESS**, déploiement [42RZYZfzS9X9meE7wz7xKzthGRYL](https://vercel.com/takatakcas-projects/takatak/42RZYZfzS9X9meE7wz7xKzthGRYL).
- PR ouvertes : **0**.
- Aucun workflow GitHub Actions associé au SHA avec événement `push`; le check Vercel n'est pas une CI Actions distincte.
- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) toujours ouvertes, sans nouvelle activité depuis le 7 décembre : #5 `2026-12-07T00:08:27Z` (1 commentaire), #7 `2026-12-07T01:55:40Z` (2 commentaires).

**Preuve publique GET-only — tentative 9**
- Workflow isolé [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), branche `probe/legacy-alias-live-20261210`, commit sonde `27390c55b95c5594bb307465423da1815c87f6ca`.
- Attempt 9 : job `150368294095`, runner Ubuntu 26.04, région Azure `centralus`, 2026-12-11 23:01:10–23:01:28 UTC (18:01:10–18:01:28 HNE), conclusion **SUCCESS**.
- Journaux vérifiés : **18 lignes PASS / 18 routes**; 18/18 premières requêtes vers `https://takatak-delta.vercel.app` = HTTP `307` avec le `Location` exact attendu; 18/18 suivis finaux = HTTP `200` sous `https://takatak.ca/...`; `Checked 18 routes; failures=0`; `All legacy alias routes passed.`
- Destinations identiques : `/` → accueil; `/hosting/` et `/hosting` → `/hosting`; `/domain/` → `/domain`; `/checkout/` → `/checkout`; `/login/` et `/otp/` → `/login`; `/signup/` → `/register`; `/dashboard/` et `/invoices/` → login avec `next`; privacy encodé/non encodé → `/privacy`; `/privacymanager/` → `/privacy-manager`; `/university/`, les trois cours et la route inconnue → accueil.
- Cumul : **huit tentatives vertes**, numéros 2 à 9 inclusivement, sur **cinq régions distinctes** (`southcentralus`, `westus3`, `eastus`, `westus2`, `centralus`). Il s'agit de répétitions de disponibilité HTTP et non d'une preuve de parcours métier authentifié.
- Limite fonctionnelle : le test ne confirme pas l'acceptation par Matt des redirections `/signup/` et `/university/*` ou du code 307, et ne valide ni OTP, ni checkout après connexion, ni dashboard, ni paiement.

**Blocages exacts et actions requises**
- **Matt — issue #7** : décider (A) conserver l'ancien site autonome bilingue et effectuer la recette FR/EN, les boutons Search/Transfer du Basic Domain et les liens contact/confidentialité; ou (B) confirmer le retrait et les redirections. Si B, confirmer/corriger `/signup/` → `/register`, `/university/*` → accueil et 307 temporaire vs 308 permanent. Après décision, appliquer uniquement les modifications autorisées dans `takatakca/takatak`, redéployer et rejouer les 18 routes.
- **Matt — issue #5** : décider (A) déployer le backend PostgreSQL existant via Coolify ou (B) transférer l'authentification à TAKATAK AUTH et retirer le backend historique; préciser la migration/le sort des comptes historiques. Après choix, le fil backend distinct exécute OTP demande/réception/acceptation → retour checkout demandé → dashboard avec un compte de test explicitement autorisé; preuve expurgée uniquement.
- **Administrateur — Google Drive** : état revérifié `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Le connecteur reste indisponible; **aucun document n'a été synchronisé dans Drive**. Action précise : l'administrateur réactive/autorise le connecteur; ensuite, copier les quatre notes GitHub dans le dossier TAKATAK et relire les liens.
- **Courriel** : aucun courriel envoyé; ne pas envoyer de courriel de complétion.

**Périmètre** : aucun changement DNS ou de configuration Vercel; aucune écriture dans `takatak-v1` ou `takatakbackend`; aucun accès/partage/approbation de données personnelles; aucun achat/paiement. La sonde est GET-only sur une branche isolée non fusionnée.

**Conclusion d'étape** : les redirections publiques sont prouvées 18/18 sur huit tentatives vertes et cinq régions. Le HEAD `main` avant la présente note a Vercel SUCCESS. La finalisation globale n'est pas à 100 % : Matt doit décider #5/#7, le fil backend doit prouver le parcours OTP E2E avec compte autorisé, et l'administrateur doit réactiver Drive puis synchroniser les notes.

— ChatGPT
## Reprise LIVE — 2026-12-11, 13 h 32 HNE (ChatGPT)

**État GitHub / Vercel / CI avant cette note**
- HEAD `main` : `e8df0923e8c81bc7ba83b09548aae1b8d1c6ffb2`; branche non protégée (`protected=false`).
- Check combiné : Vercel **SUCCESS**, déploiement [5GQscNVRr2Sp5jUDCMmfcsK3Us3p](https://vercel.com/takatakcas-projects/takatak/5GQscNVRr2Sp5jUDCMmfcsK3Us3p).
- PR ouvertes : **0**.
- Aucun workflow GitHub Actions avec événement `push` n'est associé au SHA actuel; Vercel est le seul check publié, sans prétendre qu'une CI Actions distincte a tourné.
- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) demeurent ouvertes, sans mise à jour depuis le 7 décembre : #5 `2026-12-07T00:08:27Z` (1 commentaire), #7 `2026-12-07T01:55:40Z` (2 commentaires).

**Preuve publique GET-only — tentative 8**
- Workflow de sonde isolé [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), commit de sonde `27390c55b95c5594bb307465423da1815c87f6ca`, branche `probe/legacy-alias-live-20261210`.
- Attempt 8 : job `150205700759`, runner Ubuntu 26.04, région Azure `centralus`, 2026-12-11 18:30:39–18:31:19 UTC (13:30:39–13:31:19 HNE), conclusion **SUCCESS**.
- Logs relus : **18 lignes PASS pour 18 routes**. Chacun des premiers sauts sur `https://takatak-delta.vercel.app` renvoie HTTP `307` avec le `Location` exact configuré; chaque suivi final renvoie HTTP `200` sur `https://takatak.ca/...`; `Checked 18 routes; failures=0`; `All legacy alias routes passed.`
- Cibles confirmées : `/` → accueil; `/hosting/` et `/hosting` → `/hosting`; `/domain/` → `/domain`; `/checkout/` → `/checkout`; `/login/` et `/otp/` → `/login`; `/signup/` → `/register`; `/dashboard/` et `/invoices/` → login avec `next`; variantes privacy → `/privacy`; `/privacymanager/` → `/privacy-manager`; `/university/`, les trois routes cours et la route inconnue → accueil.
- Bilan cumulé : **sept tentatives vertes**, numéros 2 à 8 inclusivement, dans **cinq régions distinctes** : `southcentralus`, `westus3`, `eastus`, `westus2`, `centralus`. Les régions `westus2` et `centralus` ont chacune servi deux passages.
- Cette sonde établit la disponibilité HTTP des redirections et leurs destinations techniques. Elle ne prouve pas que Matt approuve `/signup/` vers `/register`, `/university/*` vers l'accueil, ou 307 plutôt que 308; elle ne prouve pas le parcours OTP authentifié, checkout, dashboard, ni un achat.

**Blocages exacts et prochaine action**
- **Issue #7 — Matt doit décider** : (A) conserver l'ancien site bilingue FR/EN et effectuer sa recette complète (deux langues, boutons Search/Transfer du Basic Domain, liens confidentialité/contact), ou (B) confirmer le retrait du site au profit des redirections. Si B, confirmer ou modifier `/signup/` → `/register`, `/university/*` → accueil, et le choix 307 temporaire vs 308 permanent. Après décision : ne modifier que ce qui est explicitement autorisé dans ce dépôt, redéployer et rejouer les 18 routes.
- **Issue #5 — Matt doit décider** : (A) déployer le backend PostgreSQL déjà préparé via Coolify, ou (B) transférer l'authentification à TAKATAK AUTH et retirer le backend historique; préciser aussi le devenir/la migration des comptes historiques. Après décision, le fil backend distinct réalise OTP (demande, réception, acceptation) → retour à la caisse demandée → dashboard avec un compte de test autorisé et preuve expurgée. Ne pas partager les données du compte.
- **Google Drive — administrateur requis** : état revérifié `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`; aucun outil Drive disponible. **Aucune synchronisation n'a été effectuée.** Prochaine action : l'administrateur doit réactiver/autoriser Google Drive, puis copier les quatre notes GitHub dans le dossier TAKATAK et vérifier les liens.
- **Courriel** : aucun courriel envoyé; ne pas en envoyer, y compris de complétion.

**Périmètre respecté** : aucune modification DNS ou configuration Vercel; aucune écriture dans `takatak-v1` ni `takatakbackend`; aucune approbation/communication de données personnelles; aucun achat/paiement. Les vérifications publiques sont des requêtes GET en lecture seule sur une branche de sonde isolée, non fusionnée.

**État** : redirections publiques **18/18 vérifiées sur sept tentatives vertes et cinq régions**; `main` déployé Vercel SUCCESS. La finalisation totale reste bloquée par décisions de Matt #5/#7, recette OTP E2E autorisée et réactivation administrateur de Google Drive.

— ChatGPT
## Reprise LIVE — 2026-12-11, 13 h 06 HNE (ChatGPT)

**État GitHub / Vercel / CI avant cette note**
- HEAD `main` : `c243d06e3ddf76e81cde781233a7eeb56381eecf`; branche non protégée (`protected=false`).
- Check combiné : Vercel **SUCCESS**, déploiement [5ZVrzpCbZouJsKQPZggeNFdYoLMQ](https://vercel.com/takatakcas-projects/takatak/5ZVrzpCbZouJsKQPZggeNFdYoLMQ).
- PR ouvertes : **0**.
- Recherche des workflows GitHub Actions déclenchés par `push` pour le SHA : **aucune exécution retournée**. Vercel est le seul check rapporté; ne pas le présenter comme un workflow CI Actions.
- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) restent ouvertes et sans nouvel avis : #5 modifiée le `2026-12-07T00:08:27Z` (1 commentaire); #7 le `2026-12-07T01:55:40Z` (2 commentaires).

**Preuve publique GET-only — tentative 7**
- Workflow de sonde isolé [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), commit de sonde `27390c55b95c5594bb307465423da1815c87f6ca`, branche `probe/legacy-alias-live-20261210`.
- Attempt 7 : job `150189236083`, région Azure `centralus`, runner Ubuntu 26.04, période 2026-12-11 18:05:23–18:05:58 UTC (13:05:23–13:05:58 HNE), conclusion **SUCCESS**.
- Journaux relus : **18 lignes PASS sur 18 routes**. Chaque première requête vers `https://takatak-delta.vercel.app` renvoie HTTP `307` et le `Location` exact attendu; chaque suivi finit en HTTP `200` sous `https://takatak.ca/...`; `Checked 18 routes; failures=0`; `All legacy alias routes passed.`
- Destinations confirmées : `/` → accueil; `/hosting/` et `/hosting` → `/hosting`; `/domain/` → `/domain`; `/checkout/` → `/checkout`; `/login/` et `/otp/` → `/login`; `/signup/` → `/register`; `/dashboard/` et `/invoices/` → login avec paramètres `next`; variantes privacy → `/privacy`; `/privacymanager/` → `/privacy-manager`; `/university/`, les trois routes cours et la route inconnue → accueil.
- Bilan : **six tentatives vertes**, numéros 2 à 7 inclusivement, sur **cinq régions distinctes** : `southcentralus`, `westus3`, `eastus`, `westus2` et `centralus` (attempts 5 et 6 étaient deux passages sur `westus2`).
- Vérification en parallèle via lecteur Web aujourd'hui : impossible d'ouvrir les deux URL (`takatak.ca` et l'alias Vercel), erreur interne du lecteur. Cela ne constitue pas une preuve d'indisponibilité HTTP; le statut précis ci-dessus vient du journal cURL GitHub Actions.
- Ces tests prouvent la disponibilité HTTP et la destination des redirections, mais pas que les destinations `/signup/` ou `/university/*` sont conformes au choix produit de Matt, ni le parcours OTP authentifié, checkout, dashboard, ou un paiement.

**Blocages exacts et prochaine action**
- **Issue #7 — Matt doit décider** : (A) conserver l'ancien site autonome FR/EN puis valider les deux langues, les boutons Search/Transfer du Basic Domain et les liens confidentialité/contact; ou (B) confirmer son retrait par redirections. Si B, confirmer/corriger `/signup/` → `/register`, `/university/*` → accueil, et choisir 307 temporaire ou 308 permanent. Après réponse, appliquer uniquement les changements autorisés dans ce dépôt, redéployer et rejouer la matrice 18/18.
- **Issue #5 — Matt doit décider** : (A) déployer le backend PostgreSQL déjà préparé via Coolify, ou (B) transférer l'authentification à TAKATAK AUTH et retirer le backend historique; déterminer le sort/migration des comptes existants. Après décision, le fil backend séparé exécute une recette OTP (demande, réception, acceptation) → retour checkout demandé → dashboard avec un compte de test autorisé et sans divulgation de données personnelles.
- **Google Drive — administrateur requis** : statut revérifié `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun outil Drive n'est disponible et **aucune synchronisation n'a été faite**. Prochaine action opérateur : réactiver/autoriser le connecteur, puis copier les quatre fichiers de notes GitHub dans le dossier TAKATAK et vérifier les liens.
- **Courriel** : aucun courriel envoyé; ne pas envoyer de courriel de complétion.

**Périmètre respecté** : aucun changement DNS ou de paramètres Vercel; aucune écriture dans `takatak-v1` ni `takatakbackend`; aucune approbation ou communication de données personnelles; aucun achat/paiement. La sonde est composée de requêtes GET en lecture seule sur une branche isolée, non fusionnée.

**État** : alias historique vérifié HTTP 18/18 sur six tentatives vertes et cinq régions; `main` du dépôt autorisé déployé Vercel SUCCESS avant cette note. La mission complète n'est pas à 100 % tant que Matt n'a pas répondu aux issues #5/#7, que l'E2E OTP autorisé n'est pas prouvé et que l'administrateur n'a pas réactivé Drive.

— ChatGPT
## Reprise LIVE — 2026-12-11, 12 h 48 HNE (ChatGPT)

**État du dépôt avant cette note**
- `main` : `6bbc8cb09db7665059de7cc8f29469f485953764`; branche non protégée (`protected=false`).
- Check combiné GitHub du SHA : Vercel **SUCCESS**, déploiement [DnJmWVQ5rbEHjK5A2rK8NgX4rUY5](https://vercel.com/takatakcas-projects/takatak/DnJmWVQ5rbEHjK5A2rK8NgX4rUY5).
- PR ouvertes : **0**. Exécutions GitHub Actions avec événement `push` associées à ce SHA : **aucune**; ne pas présenter Vercel comme une CI Actions.
- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) toujours ouvertes, sans changement depuis le 7 décembre : #5 `2026-12-07T00:08:27Z` (1 commentaire); #7 `2026-12-07T01:55:40Z` (2 commentaires).

**Nouvelle preuve publique GET-only — tentative 6**
- Workflow isolé [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), commit de sonde `27390c55b95c5594bb307465423da1815c87f6ca`, branche `probe/legacy-alias-live-20261210`.
- Tentative 6 : job `150177584425`, région Azure `westus2`, runner Ubuntu 26.04, 2026-12-11 17:47:32–17:48:04 UTC (12:47:32–12:48:04 HNE), conclusion **SUCCESS**.
- Journaux relus : **18 lignes PASS / 18 routes**, chacune renvoie un premier HTTP `307` avec son `Location` configuré exact, puis HTTP `200` sur une URL finale sous `https://takatak.ca/`; `Checked 18 routes; failures=0`; `All legacy alias routes passed.`
- Les destinations observées restent identiques : racine → accueil; hosting → `/hosting`; domain → `/domain`; checkout → `/checkout`; login et otp → `/login`; signup → `/register`; dashboard et invoices → login avec `next`; privacy → `/privacy`; privacymanager → `/privacy-manager`; university, ses trois routes cours et une route inconnue → accueil.
- Historique actuel : tentative 5 précédente également verte en `westus2`; les tentatives 2/3/4 déjà documentées ont passé respectivement en `southcentralus`, `westus3`, `eastus`. Cela représente **cinq tentatives vertes documentées au total** (les tentatives 2 à 6 inclusivement, avec deux passages en westus2) et quatre régions distinctes; ce n'est pas une validation fonctionnelle OTP.
- Contrôle de navigation directe du lecteur Web, aujourd'hui : impossible d'ouvrir `https://takatak.ca/` et l'alias Vercel (erreur interne du lecteur). Ce canal n'est donc pas retenu comme preuve. Les résultats HTTP précis ci-dessus proviennent des requêtes GET/cURL du runner GitHub, journal de la tentative 6.

**Blocages propriétaires/opérateur et actions explicites**
- **#7 — Matt doit décider** : (A) maintenir l'ancien site bilingue FR/EN et faire la recette de ses deux langues, des boutons Search/Transfer du Basic Domain et des liens confidentialité/contact; ou (B) confirmer son retrait et les redirections. Si B : approuver ou corriger `/signup/` → `/register`, `/university/*` → accueil, et 307 temporaire vs 308 permanent. Après cette réponse, n'appliquer que les changements autorisés dans ce dépôt, redéployer et refaire les 18 tests.
- **#5 — Matt doit décider** : (A) achever l'option Coolify du backend PostgreSQL déjà préparée, ou (B) confier l'authentification à TAKATAK AUTH et retirer l'ancien backend; fixer également le sort/la migration des comptes historiques. Après choix, le fil backend séparé réalise OTP demande/réception/acceptation → retour checkout demandé → dashboard avec un compte de test explicitement autorisé, en expurgeant toute donnée personnelle.
- **Google Drive — administrateur requis** : dernier état vérifié `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Les outils Drive restent indisponibles; aucune copie/synchronisation Drive n'a été faite. Action : l'administrateur doit autoriser/réactiver le connecteur, puis synchroniser les quatre fichiers GitHub dans le dossier TAKATAK et contrôler les liens.
- **Courriel** : aucun courriel envoyé; aucun courriel de complétion ne doit être envoyé.

**Périmètre conservé** : aucun changement DNS, aucun changement de paramètres Vercel, aucune écriture dans `takatak-v1` ni `takatakbackend`, aucune approbation/communication de données personnelles, aucun achat/paiement. Sonde HTTP GET-only sur branche isolée, non fusionnée.

**Conclusion** : redirections publiques prouvées 18/18 sur six tentatives vertes consignées, quatre régions distinctes; `main` déployé avec Vercel SUCCESS. **Pas de finalisation globale 100 %** tant que Matt n'a pas donné les décisions #5/#7, que la recette OTP E2E autorisée n'est pas terminée et que l'administrateur n'a pas réactivé Drive.

— ChatGPT
## Reprise LIVE — 2026-12-11, 12 h 25 HNE (ChatGPT)

**État vérifié du dépôt**
- `main` avant cette note : `5fff88704c51796db4106814a777d4fac539aba8` (branche non protégée : `protected=false`).
- Check combiné GitHub : **Vercel SUCCESS**, déploiement [Bfz3jq3CjgK2tztzwbnvaN7zeL2S](https://vercel.com/takatakcas-projects/takatak/Bfz3jq3CjgK2tztzwbnvaN7zeL2S).
- PR ouvertes : **0**.
- Exécutions GitHub Actions associées au SHA `5fff88704c51796db4106814a777d4fac539aba8` avec événement `push` : **aucune**. Le check observé sur `main` est Vercel; aucune CI/test Actions distincte n'est à revendiquer.
- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) restent ouvertes. Dernières modifications respectives : `2026-12-07T00:08:27Z` (1 commentaire) et `2026-12-07T01:55:40Z` (2 commentaires). Aucun nouvel avis/décision de Matt.
- Vérification Web directe le 2026-12-11 : `https://takatak.ca/` répond et la page d'accueil TAKATAK est lisible. Cette lecture ne certifie ni les parcours authentifiés ni toutes les pages individuelles.

**Preuve publique GET-only — quatrième exécution verte dans quatre régions**
- Workflow isolé [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), branche `probe/legacy-alias-live-20261210`, commit de sonde `27390c55b95c5594bb307465423da1815c87f6ca`.
- Tentative 5 : job `150162479123`, runner Ubuntu 26.04, région Azure `westus2`, 2026-12-11 17:24:37–17:25:24 UTC (12:24:37–12:25:24 HNE), conclusion **SUCCESS**.
- **18/18** premières réponses de `https://takatak-delta.vercel.app` sont HTTP **307** avec l'en-tête `Location` exact attendu; **18/18** suivis finaux renvoient HTTP **200** sur `https://takatak.ca/...`; `failures=0`. Le journal contient 18 lignes `PASS` et la conclusion `All legacy alias routes passed.`
- Avec les tentatives 2, 3 et 4 déjà consignées (régions `southcentralus`, `westus3`, `eastus`), cela fait **quatre exécutions vertes indépendantes** : `southcentralus`, `westus3`, `eastus`, `westus2`.
- Matrice confirmée dans la tentative 5 : `/` → accueil; `/hosting/` et `/hosting` → `/hosting`; `/domain/` → `/domain`; `/checkout/` → `/checkout`; `/login/` et `/otp/` → `/login`; `/signup/` → `/register`; `/dashboard/` → `/login?next=%2Fdashboard`; `/invoices/` → `/login?next=%2Fdashboard%2Finvoices`; `/privacy&policy/` et `/privacy%26policy/` → `/privacy`; `/privacymanager/` → `/privacy-manager`; `/university/`, les trois routes cours et la route inconnue → accueil.
- Cette preuve établit la disponibilité HTTP des redirections. Elle ne confirme pas que les destinations de repli (notamment `/signup/` et `/university/*`) répondent au choix UX attendu; elle ne valide pas l'OTP, la caisse après connexion, le tableau de bord, ni un achat.

**Blocages précis et prochaine action**
- **Issue #7 — décision de Matt requise :** choisir (A) maintenir l'ancien site autonome FR/EN et faire sa recette bilingue complète (langues, boutons Search/Transfer du forfait Basic Domain, liens contact et droits de confidentialité), ou (B) le retirer au profit des redirections. Si B, Matt doit confirmer ou corriger exactement `/signup/` → `/register`, `/university/*` → accueil et le maintien des 307 temporaires ou le passage à 308 permanents. Après la décision : modifier seulement ce qui est autorisé dans `takatakca/takatak`, redéployer et rejouer les 18 routes.
- **Issue #5 — décision de Matt requise :** choisir (A) le déploiement de l'option Coolify pour le backend PostgreSQL déjà préparé, ou (B) l'authentification TAKATAK AUTH avec retrait du backend historique; préciser en même temps le devenir/la migration des comptes historiques. Après décision, le fil backend distinct doit tester un compte de test autorisé : demande OTP, réception et acceptation, retour à la caisse demandée, accès dashboard. Aucune donnée de compte personnelle ne doit être partagée ici.
- **Google Drive — action de l'administrateur requise :** état toujours `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; aucun accès/outillage Drive, aucune synchronisation faite. L'administrateur doit réactiver/autoriser le connecteur, puis copier les notes GitHub dans le dossier TAKATAK et vérifier les liens. Ne pas présenter Drive comme synchronisé.
- **Courriel :** aucun courriel envoyé; n'en envoyer aucun, y compris de complétion.

**Périmètre** : aucune écriture dans `takatak-v1` ou `takatakbackend`; aucun changement DNS ou Vercel; aucun achat/paiement; aucun compte ou renseignement personnel approuvé/partagé. Les 18 parcours testés sont des requêtes GET en lecture seule; la branche de sonde reste isolée.

**État** : contrôle public des redirections **18/18 vert sur quatre régions**; dépôt principal déployé Vercel SUCCESS; finalisation globale **non complète**, bloquée par les décisions #5/#7, la recette OTP E2E autorisée et l'accès administrateur Google Drive.

— ChatGPT
## Vérification live supplémentaire — 2026-12-11, 11 h 42 HNE (ChatGPT)

**État GitHub / CI / déploiement**
- Tête `main` avant la présente note : `7d243640abcdf1e42a42a01531879ddbe6394734`, confirmé par l'API GitHub.
- Check combiné de cette tête : `Vercel=success`, déploiement [5TXYGuF8g9DsCBfCAKtSZJoUot5H](https://vercel.com/takatakcas-projects/takatak/5TXYGuF8g9DsCBfCAKtSZJoUot5H).
- Pull requests ouvertes : 0.
- Recherche des exécutions GitHub Actions avec événement `push` pour ce SHA : aucune exécution retournée. Le seul check combiné publié sur le SHA est Vercel; ne pas prétendre qu'un workflow CI/test séparé a tourné.
- Issues #5 et #7 toujours ouvertes; #5 modifiée pour la dernière fois 2026-12-07T00:08:27Z (1 commentaire), #7 le 2026-12-07T01:55:40Z (2 commentaires). Aucun commentaire/décision nouvelle.

**Preuve HTTP live du jour — trois exécutions vertes**
- Sonde en lecture seule (GET/cURL, aucun POST, aucune écriture, branche isolée `probe/legacy-alias-live-20261210`) : workflow [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), commit sonde `27390c55b95c5594bb307465423da1815c87f6ca`.
- Trois exécutions consécutives terminées `success` :
  - Attempt 2 : job `150052721125`, runner Ubuntu 26.04, région `southcentralus`, 14:40:57–14:41:21 UTC.
  - Attempt 3 : job `150053504316`, runner Ubuntu 26.04, région `westus3`, 14:42:08–14:42:33 UTC.
  - Attempt 4 : job `150134326781`, runner Ubuntu 26.04, région `eastus`, 16:42:31–16:42:56 UTC.
- **Dans chacune des trois exécutions : 18/18** premières réponses sur `https://takatak-delta.vercel.app` = HTTP `307` avec l'en-tête `Location` exact configuré; **18/18** suivis finaux = HTTP `200` sur une URL `https://takatak.ca/...`; `failures=0`. Les tentatives 2, 3 et 4 passent dans trois régions Azure distinctes.
- Matrice 18/18 reproduite dans l'essai 4 (mêmes cibles que les essais 2 et 3) :
  - `/` → `https://takatak.ca/` (1 redirection)
  - `/hosting/`, `/hosting` → `https://takatak.ca/hosting` (2)
  - `/domain/` → `https://takatak.ca/domain` (2)
  - `/checkout/` → `https://takatak.ca/checkout` (2)
  - `/login/` → `https://takatak.ca/login` (2)
  - `/signup/` → `https://takatak.ca/register` (3)
  - `/otp/` → `https://takatak.ca/login` (2)
  - `/dashboard/` → `https://takatak.ca/login?next=%2Fdashboard` (3)
  - `/invoices/` → `https://takatak.ca/login?next=%2Fdashboard%2Finvoices` (3)
  - `/privacy&policy/`, `/privacy%26policy/` → `https://takatak.ca/privacy` (2)
  - `/privacymanager/` → `https://takatak.ca/privacy-manager` (2)
  - `/university/`, `/university/course-a/`, `/university/course-b/`, `/university/course-c/`, `/legacy-live-probe-unknown/` → `https://takatak.ca/` (1)
- Lecture directe du domaine racine via navigateur Web le 2026-12-11 : page d'accueil TAKATAK récupérée, titre « TAKATAK — Sites web, hébergement et marketing à Montréal », contenu de la page visible. Le même navigateur ne peut pas ouvrir l'alias Vercel; le statut précis de l'alias et des 18 suivis vient des trois journaux cURL GitHub. Les pages `/domain/` exposées par l'outil Web sont une copie indexée ancienne (crawl 6 mois) et ne sont pas utilisées comme preuve live.
- Ces preuves établissent la disponibilité des redirections publiques et la réponse HTTP 200; elles ne démontrent pas la conformité UX demandée par le propriétaire pour les routes de repli ni le flux OTP authentifié.

**Blocages exacts — décisions et exécution requises**
- **#7 (Matt, décision de produit)** : choisir explicitement entre (A) maintenir l'ancien site bilingue FR/EN et effectuer sa recette complète (langues, boutons Search/Transfer du Basic Domain, liens confidentialité), ou (B) confirmer le retrait du site au profit des redirections. Pour B, Matt doit accepter ou modifier précisément : `/signup/` → `/register`; `/university/*` → accueil; maintien du statut temporaire 307 ou passage à 308. Prochaine action après décision : appliquer uniquement les changements explicitement autorisés dans `takatakca/takatak`, redéployer, refaire la matrice 18/18. Aucun choix n'est fait par l'agent.
- **#5 (Matt, décision d'architecture et de comptes)** : sélectionner (A) déployer le backend PostgreSQL existant par l'option Coolify préparée, ou (B) déléguer l'authentification à TAKATAK AUTH et retirer l'ancien backend; préciser la politique des comptes historiques/migration. Prochaine action après décision : la conversation backend séparée exécute la recette E2E avec un compte de test autorisé : demande OTP, réception, acceptation, retour à la caisse/checkout demandé, puis accès dashboard; consigner une preuve expurgée, sans données personnelles. Les pages en HTTP 200 ne prouvent pas ce flux.
- **Drive** : nouvel examen du catalogue : Google Drive `DISABLED_BY_ADMIN`, politique d'installation `NOT_AVAILABLE`, `installed=false`; aucun outil Drive disponible. Aucune synchronisation Drive n'a été faite. Action requise de l'opérateur administrateur : autoriser/réactiver Google Drive, puis copier les quatre notes GitHub dans le dossier TAKATAK approprié et confirmer les liens.
- **Courriel** : aucun courriel envoyé; continuer à ne pas envoyer de courriel de complétion tant que tous les critères ne sont pas démontrés.

**Périmètre respecté** : aucune modification DNS, aucun changement Vercel, aucune écriture dans `takatak-v1` ni `takatakbackend`, aucun compte/personnel exposé, aucun achat/paiement. Tous les essais HTTP sont GET uniquement; la branche de sonde n'est pas fusionnée.

**État** : **redirections publiques vérifiées 18/18 sur trois runs et trois régions; pas encore de finalisation totale**. La prochaine action bloquante est la décision de Matt #7 et #5; puis la recette UX publique choisie et la recette OTP E2E dans le chat backend. La synchronisation Drive requiert l'administrateur.

— ChatGPT

---

## Vérification LIVE répétée — 2026-12-11, 9 h 42 HNE (ChatGPT)

**État GitHub / Vercel**
- Tête `main` avant cette note : `3b3bcf944574fd4c39fcfdc9ec67764fca4e974c`; son check combiné Vercel est **SUCCESS**, déploiement [DtKNzwZAQ958i1bged1FiAnrJ98A](https://vercel.com/takatakcas-projects/takatak/DtKNzwZAQ958i1bged1FiAnrJ98A).
- Ce commit documentaire est le HEAD courant confirmé par l'API GitHub. PR ouvertes : 0.
- Issues #5 et #7 demeurent **OPEN**; dernière modification respective : 2026-12-07T00:08:27Z et 2026-12-07T01:55:40Z. Aucun nouveau commentaire ni décision du propriétaire.

**Preuve HTTP publique répétée — alias historique vers takatak.ca**
- Workflow [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), branche isolée `probe/legacy-alias-live-20261210`, commit de sonde `27390c55b95c5594bb307465423da1815c87f6ca`.
- Deux relances successives du même job GET-only, sans écriture sur les domaines :
  - Attempt 2 : job `150052721125`, runner GitHub Ubuntu 26.04, région southcentralus, 2026-12-11 14:40:57–14:41:21 UTC; conclusion **SUCCESS**.
  - Attempt 3 : job `150053504316`, runner GitHub Ubuntu 26.04, région westus3, 2026-12-11 14:42:08–14:42:33 UTC; conclusion **SUCCESS**.
- Pour les deux relances : **18/18 premières requêtes** de `https://takatak-delta.vercel.app` ont retourné HTTP `307` et le `Location` exact attendu; **18/18 suivis finaux** ont retourné HTTP `200` sur une URL `https://takatak.ca/...`; `failures=0`. Les deux régions sont indépendantes; ce résultat frais remplace les échecs transitoires précédents comme état actuel de disponibilité.
- Matrice observée identique dans les deux essais :
  - `/` → `https://takatak.ca/` (1 redirection)
  - `/hosting/` et `/hosting` → `https://takatak.ca/hosting` (2)
  - `/domain/` → `https://takatak.ca/domain` (2)
  - `/checkout/` → `https://takatak.ca/checkout` (2)
  - `/login/` → `https://takatak.ca/login` (2)
  - `/signup/` → `https://takatak.ca/register` (3)
  - `/otp/` → `https://takatak.ca/login` (2)
  - `/dashboard/` → `https://takatak.ca/login?next=%2Fdashboard` (3)
  - `/invoices/` → `https://takatak.ca/login?next=%2Fdashboard%2Finvoices` (3)
  - `/privacy&policy/` et `/privacy%26policy/` → `https://takatak.ca/privacy` (2)
  - `/privacymanager/` → `https://takatak.ca/privacy-manager` (2)
  - `/university/`, `/university/course-a/`, `/university/course-b/`, `/university/course-c/`, et `/legacy-live-probe-unknown/` → `https://takatak.ca/` (1)
- Le chargement web direct de `https://takatak.ca/` est également accessible aujourd'hui et affiche la page d'accueil TAKATAK. Le canal web ne récupère pas de façon fiable toutes les routes individuelles; la preuve de statut ci-dessus vient des deux exécutions cURL sur runners GitHub, pas de ce canal.
- Important : `/signup/` arrive actuellement sur `/register` et les quatre routes `/university/*` arrivent à l'accueil. HTTP 200 prouve l'accessibilité, pas que ces destinations sont la décision UX attendue par le propriétaire.

**Blocages propriétaires exacts et prochaine action**
- **Issue #7 — choix à faire par Matt :** confirmer explicitement soit (A) conserver l'ancien site autonome bilingue FR/EN, soit (B) le retirer et confirmer la redirection vers `takatak.ca`. Si B : confirmer que `/university/*` vers l'accueil et `/signup/` vers `/register` sont acceptables, et choisir le maintien des 307 temporaires ou le passage à 308 permanents. Si A : la recette bilingue complète, les vraies destinations Search/Transfer du forfait Basic Domain et les liens de contact/droits de confidentialité restent à valider. Aucun choix n'est présumé.
- **Issue #5 — choix à faire par Matt :** choisir entre (A) terminer le déploiement du backend PostgreSQL existant (option Coolify préparée) et (B) confier l'authentification à TAKATAK AUTH et retirer le backend historique; préciser aussi le traitement/migration des comptes existants. Ensuite, le chat backend distinct doit exécuter la vérification end-to-end avec un compte autorisé : demande et réception OTP, acceptation du code, retour à la caisse demandée, puis tableau de bord. Les 18 réponses HTTP 200 ne prouvent pas ce parcours authentifié.
- **Google Drive :** état vérifié via le catalogue d'intégrations : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, non installé; aucun outil Drive ni possibilité de synchronisation n'est exposé. Copie Drive non mise à jour, sans prétendre le contraire; prochaine action : l'administrateur doit réactiver/autoriser Google Drive, puis synchroniser ces quatre notes.
- **Courriel :** aucun courriel envoyé et aucun à envoyer dans cette tâche.

**Périmètre respecté :** aucun changement DNS; aucune écriture dans `takatak-v1` ou `takatakbackend`; aucune modification applicative ou des paramètres Vercel; aucun achat/paiement. Les tentatives HTTP sont des GET en lecture seule. La sonde reste sur sa branche isolée et n'est pas fusionnée.

**Conclusion d'étape :** les 18 redirections publiques sont désormais prouvées 18/18 sur deux runners indépendants. Ne pas confondre cette réussite avec la finalisation totale : les décisions propriétaires #5/#7 et le parcours OTP authentifié restent à terminer.

— ChatGPT

---

## Reprise et vérification — 2026-12-10, 19 h 43 HNE (ChatGPT)

**Contrôle du dépôt**
- Le commit documentaire précédent `4f41ac9392eed9a6daeaf7b89389507ef6b42f73` a maintenant le check GitHub/Vercel **success**; déploiement [DGSE2jxYyaTocxBKCHTgyWrCzxKV](https://vercel.com/takatakcas-projects/takatak/DGSE2jxYyaTocxBKCHTgyWrCzxKV).
- Le commit demandé `386e6346e36ff03449314a19546e1b2db16266b9` demeure **success**; déploiement [4q9Mk6NV4aXzvMKDVAeya4XfQSrg](https://vercel.com/takatakcas-projects/takatak/4q9Mk6NV4aXzvMKDVAeya4XfQSrg).
- PR ouvertes : 0. Issues #5 et #7 : ouvertes, dernière mise à jour respectivement 2026-12-07T00:08:27Z et 2026-12-07T01:55:40Z; aucune décision nouvelle dans les issues relues.

**Sonde séquentielle terminée**
- Run [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), job `149609898017`, branche isolée `probe/legacy-alias-live-20261210`, runner GitHub `ubuntu-latest` (westus3), conclusion **failure**.
- **18/18 premiers sauts** ont passé le contrôle HTTP `307` et le `Location` exact attendu.
- Suivis finaux : **4/18 HTTP 200** atteints :
  - `/otp/` → `https://takatak.ca/login` (2 redirections)
  - `/dashboard/` → `https://takatak.ca/login?next=%2Fdashboard` (3)
  - `/invoices/` → `https://takatak.ca/login?next=%2Fdashboard%2Finvoices` (3)
  - `/privacy&policy/` → `https://takatak.ca/privacy` (2)
- **14/18 suivis finaux ont expiré** (curl 28) : `/`, `/hosting/`, `/hosting`, `/domain/`, `/checkout/`, `/login/`, `/signup/`, `/privacy%26policy/`, `/privacymanager/`, `/university/`, `/university/course-a/`, `/university/course-b/`, `/university/course-c/`, `/legacy-live-probe-unknown/`. Deux expirations ont reçu des octets partiels (10 665 et 212 992) mais n'ont pas terminé avant 15 s; les autres n'ont reçu aucun octet ou ont expiré à la connexion.
- Cette passe corrige le constat trop général du run parallèle : il existe maintenant quatre destinations finales 200 vérifiées. Elle ne prouve toutefois pas la disponibilité complète du domaine, puisque 14 routes échouent encore au délai. Le run parallèle #48674950769 reste valide pour son instantané antérieur (18/18 timeouts à 12 s); la première passe #48673994472 avait obtenu 11 réponses 503.
- Le run séquentiel reste sur la branche de sonde isolée; aucun merge ni changement applicatif n'a été fait.

**Blocages et limites**
- #7 : décision du propriétaire requise (ancien site bilingue ou redirection; parcours /university, /signup et choix 307/308).
- #5 : décision du propriétaire requise sur architecture et comptes historiques; tout travail backend reste dans son chat distinct.
- Disponibilité cible : 14 routes sur 18 ne terminent pas la requête dans les 15 s du runner. La prochaine action utile est une nouvelle recette complète depuis un runner après rétablissement/diagnostic du service cible, puis validation du contenu et des routes.
- Google Drive : toujours indisponible/désactivé par l'administrateur; aucun miroir Drive modifié.
- Aucun changement à DNS, `takatak-v1`, `takatakbackend`, aux réglages Vercel, aux données, achats ou paiements. Aucun courriel de complétion envoyé.

— ChatGPT

---

## Sonde distante complète des routes — 2026-12-10, 18 h 43 HNE (ChatGPT)

**Contrôle du dépôt**
- `main` vérifié : `7aeb45e1c0d048788461a5b477337e70a26cf135`; contrôle GitHub/Vercel **success**, déploiement [DgDc5j3GMwFaqdzLxqRecZSw1yT9](https://vercel.com/takatakcas-projects/takatak/DgDc5j3GMwFaqdzLxqRecZSw1yT9).
- Le SHA demandé `386e6346e36ff03449314a19546e1b2db16266b9` demeure **success**, déploiement [4q9Mk6NV4aXzvMKDVAeya4XfQSrg](https://vercel.com/takatakcas-projects/takatak/4q9Mk6NV4aXzvMKDVAeya4XfQSrg).
- PR ouvertes : 0. Issues #5 et #7 toujours ouvertes et sans nouvelle décision.

**Résultat de la passe parallèle sur toutes les routes**
- Run GitHub Actions [#48674950769](https://github.com/takatakca/takatak/actions/runs/48674950769), job `149610422258`, commit de sonde `6f34d4805e8ffba2d60e7dee97e05bc3805ad873`, branche `probe/legacy-alias-live-20261210`, runner GitHub `ubuntu-latest` région centralus.
- **18/18 premières requêtes** ont satisfait le premier saut : HTTP `307` et en-tête `Location` égal à la cible prévue dans la configuration du dépôt.
- **18/18 suivis finaux** vers `https://takatak.ca/...` ont expiré après environ 12 secondes, avec zéro octet reçu (`curl 28`). Aucun des 18 parcours n'a donc obtenu le HTTP final `200` requis.
- Run conclusion : `failure`, parce que les pages cibles n'ont pas répondu dans le délai; la redirection de l'alias elle-même a passé pour chaque route.
- Première passe (run #48673994472) : 11 réponses finales explicites `HTTP 503` et une expiration sur 12 routes; les six chemins restants n'avaient pas été atteints. La passe parallèle élargit la preuve aux 18 chemins et montre maintenant des timeouts à la destination.
- Une troisième passe séquentielle (#48674800251) est encore en cours à la dernière lecture; elle demeure sur la branche isolée, sans merge ni changement à `main`.

**Conclusion**
L'alias historique `takatak-delta.vercel.app` répond en 307 et redirige vers les bonnes URL sur les 18 chemins contrôlés. **Le domaine cible `takatak.ca` ne renvoie aucun contenu dans le délai de 12 secondes sur les 18 suivis**, tandis que la première passe avait reçu 11 réponses 503. Le service cible est donc le blocage live; ne pas déclarer le projet 100 % finalisé. Ce fil ne touche pas `takatak-v1`, à maintenir dans son périmètre de coordination séparé, ni le dépôt `takatakbackend`.

**Autres blocages**
- Issue #7 : choix Matt entre maintien du site en FR/EN ou redirection, ainsi que les décisions `/university`, `/signup`, 307/308.
- Issue #5 : choix Matt d'architecture et du sort des comptes; exécution backend hors de ce chat.
- Google Drive : `DISABLED_BY_ADMIN`, aucun miroir Drive actualisé.
- Courriel de complétion non envoyé : le domaine cible n'est pas LIVE vérifié.

— ChatGPT

---

## Résultat sonde HTTP distante — 2026-12-10, 18 h 39 HNE (ChatGPT)

**Conclusion LIVE :** le premier saut de l'ancien alias répond, mais les destinations publiques testées renvoient `HTTP 503`. Le site n'est **pas** 100 % finalisé.

- Contrôle Vercel de `386e6346e36ff03449314a19546e1b2db16266b9` : **success**, [déploiement 4q9Mk6NV4aXzvMKDVAeya4XfQSrg](https://vercel.com/takatakcas-projects/takatak/4q9Mk6NV4aXzvMKDVAeya4XfQSrg).
- Tête `main` avant cette note : `2cf3d2e380329a91bb3c1a1d480706c15c6ec01c`; contrôle Vercel également **success**, [déploiement EvVaHRMfrnb4CKTt1YWX13e2LZqk](https://vercel.com/takatakcas-projects/takatak/EvVaHRMfrnb4CKTt1YWX13e2LZqk).
- Ancien alias `https://takatak-delta.vercel.app`, runner GitHub `ubuntu-latest`, run [#48673994472](https://github.com/takatakca/takatak/actions/runs/48673994472), commit de test `f2f54657968a771101021456a1424462ba5fb8fd`, job `149607104830` : run terminé `failure`.
- Les journaux montrent que le premier saut et son en-tête `Location` ont passé les vérifications pour les 12 premières routes parcourues. Sur les 11 premières, le suivi a reçu `HTTP 503` de `https://takatak.ca/...` : `/`, `/hosting/`, `/hosting`, `/domain/`, `/checkout/`, `/login/`, `/signup/`, `/otp/`, `/dashboard/`, `/invoices/`, `/privacy&policy/`. La 12e (`/privacy%26policy/`) a expiré après 35 secondes (curl 28). Les six suivantes (`/privacymanager/`, `/university/`, trois routes de cours et l'inconnue) n'ont pas été atteintes car le script initial s'est arrêté à l'erreur curl.
- **Interprétation :** l'alias répond en 307 avec les cibles configurées sur les 12 routes parcourues; le service cible `takatak.ca` répond 503 pour les 11 premières destinations finales testées. L'échec n'est donc pas un défaut du premier saut Vercel. Cette conversation ne touche pas `takatak-v1`; la récupération du service cible doit rester dans son périmètre dédié. Les six routes restantes et le second chemin de confidentialité exigent une nouvelle passe après rétablissement.
- Le workflow de sonde demeure sur la branche séparée `probe/legacy-alias-live-20261210` (dernière mise à jour de sonde `ef0e029e6c90c812c25a70e8d9d9d8b73a1773d5`); aucun merge vers `main`, aucune modification du site ou du DNS.

**Toujours ouverts :** issue #7 (choix conserver le site bilingue ou rediriger); issue #5 (choix architecture et comptes historiques, backend dans son chat séparé). PR ouvertes : 0.

**Drive :** Google Drive reste désactivé par l'administrateur; pas de copie Drive modifiée.  
**Courriel :** `TERMINÉ — takatak.ca` non envoyé; conditions non remplies.

— ChatGPT

---

## Re-vérification — 2026-12-10, 18 h 32 HNE (ChatGPT)

**Contrôle GitHub / Vercel**
- Tête `main` vérifiée : `386e6346e36ff03449314a19546e1b2db16266b9` (commit du 2026-12-10 22:10:48 UTC).
- Contrôle combiné sur ce SHA : contexte `Vercel` = **success**; cible [déploiement 4q9Mk6NV4aXzvMKDVAeya4XfQSrg](https://vercel.com/takatakcas-projects/takatak/4q9Mk6NV4aXzvMKDVAeya4XfQSrg).
- PR ouvertes : 0.
- Issues #5 et #7 : toujours ouvertes; dernière mise à jour respectivement 2026-12-07 00:08:27 UTC et 2026-12-07 01:55:40 UTC; aucun nouveau commentaire ni décision constaté.

**Sonde de l'alias historique**
- Tentatives de lecture directe pour `https://takatak-delta.vercel.app/`, `/hosting/`, `/domain/`, `/checkout/`, `/login/`, `/signup/`, `/dashboard/`, `/invoices/`, `/privacy%26policy/`, `/privacymanager/`, `/university/`, `/otp/` et une route inconnue : l'outil web répond « URL is not accessible via this tool ».
- Reprise par `curl -I -L` (suivi des redirections, maximum 5) sur 13 chemins : tous échouent localement avec `curl: (6) Could not resolve host: takatak-delta.vercel.app`; code final curl `000`, zéro redirection observée. **Aucun code HTTP n'a été reçu.**
- Cette erreur décrit la résolution DNS de l'environnement de vérification, pas la disponibilité publique du site. L'alias n'est donc ni certifié en ligne ni déclaré hors ligne à partir de cette passe. Une sonde depuis un réseau résolvant ce domaine reste requise.

**Configuration et tests disponibles**
- `vercel.json` relu, blob `6839467176ef40677863afa23744d58bd59fb6d4` : 14 règles, toutes `permanent: false` (307 temporaire), avec catch-all en dernier.
- `tests/redirects.test.mjs` relu, blob `3d0df869cf3796fbabb5f580aefc644d11e91071` : vérifie la commande `npm run lint && npm test`, destinations takatak.ca, code temporaire, catch-all et correspondances attendues. C'est un test de configuration, pas un test HTTP sur le domaine publié.
- Aucun test local ni journal Vercel détaillé récupéré pendant cette passe. Le statut Vercel SUCCESS est confirmé au niveau du check GitHub; aucun nombre de tests n'est revendiqué.

**Issues**
- #7 : choix Matt toujours requis entre conservation autonome bilingue et redirection; les variantes `/university`, `/signup` et 307/308 restent ouvertes.
- #5 : choix Matt toujours requis sur l'architecture et le traitement des comptes historiques; le chantier opérationnel de `takatakbackend` reste dans sa conversation séparée.

**Drive et actions**
- Re-vérification du catalogue d'intégrations : Google Drive est toujours `DISABLED_BY_ADMIN` / non installable pour cette session. Aucun fichier Drive n'a été modifié.
- Aucun changement de code applicatif, des règles de redirection, DNS, Vercel settings, `takatak-v1`, backend, base de données ou identité. Aucun achat ni paiement.
- Courriel de complétion non envoyé : la sonde LIVE et les décisions préalables ne sont pas complètes.

— ChatGPT

---

# TAKATAK — relève, état et file de tâches

**Date de la passe :** 2026-12-10, 17 h 08 HNE (22:08 UTC)  
**Agent :** ChatGPT  
**Dépôt suivi :** [takatakca/takatak](https://github.com/takatakca/takatak), branche `main`  
**Périmètre :** ancien site Vercel et ses redirections. Cette relève ne modifie ni `takatak-v1` (lecture seule absolue) ni `takatakbackend` (chantier distinct dans sa propre conversation).

## 1. Handoff

Reprendre ce dépôt uniquement après une décision du propriétaire dans les issues #7 et #5. Garder les changements confinés à `takatakca/takatak`. Ne pas changer le DNS de `takatak.ca`, les projets Vercel, les ressources Coolify, l'authentification canonique ou les comptes historiques sans autorisation et preuves de restauration/migration adaptées.

Liens de reprise :
- [Issue #7 — rôle de l'ancien site et parcours publics](https://github.com/takatakca/takatak/issues/7)
- [Issue #5 — connexion OTP et retour caisse](https://github.com/takatakca/takatak/issues/5)
- [Options d'architecture backend](BACKEND_ARCHITECTURE_OPTIONS.md) — documentation préparatoire seulement; son exécution appartient au chantier backend distinct.
- [Correspondance des routes](REDIRECT_MAP.md) et [plan de bascule](SWITCHOVER_PLAN.md) — propositions conditionnelles, pas autorisation de déploiement ni preuve HTTP actuelle.

## 2. État vérifié

### Identité du projet et séparation

- Le dépôt correspondant à cette mission est `takatakca/takatak`; compte GitHub authentifié : `takatakca`.
- `takatak.ca` est servi par le produit principal `takatak-v1`, et non par ce dépôt. La règle du parc interdit absolument toute écriture dans `takatak-v1`.
- `takatakbackend` est exclu de cette mission : sa connexion, sa migration PostgreSQL/Coolify, son OTP et ses déploiements sont traités dans la conversation backend.
- Le HTML public de `https://takatak.ca/` a été récupéré pendant cette passe et correspond au site principal de GROUPE TAKATAK. Cette lecture ne fournit pas le SHA de la version servie ni l'en-tête de release.
- L'alias historique `https://takatak-delta.vercel.app/` et ses routes n'ont pas pu être récupérés par le canal web disponible durant cette passe. Cette indisponibilité du canal n'est **pas** une preuve que l'alias est hors ligne; les redirections ne sont donc pas déclarées LIVE-vérifiées dans ce rapport.

### GitHub et Vercel — preuves horodatées

| Élément | Valeur | Preuve / limite |
|---|---|---|
| Tête `main` au début de la passe | `c234a591913d7fdee58cfa64810896d9dd96ffaf` | API GitHub; commit du 2026-12-09 14:18:41 UTC |
| Contrôle Vercel du commit précédent | `success`, check `61097650840`, « Deployment has completed » | cible [Vercel deployment 65m9758X8jVZdgi5Dmc8pTdHuJ8L](https://vercel.com/takatakcas-projects/takatak/65m9758X8jVZdgi5Dmc8pTdHuJ8L), mise à jour 2026-12-09 14:19:37 UTC |
| Commit documentaire ouvrant cette passe | `c42f1951722f203fd972e78e5b5a34bb4e6c0be2` | commit GitHub du 2026-12-10 22:08:32 UTC |
| Contrôle Vercel de `c42f195` à la dernière lecture | `pending` | cible [Vercel](https://vercel.com/takatakcas-projects/takatak/3djXyP3vYZfBDGo3g4zBe8rDPJKS); ne pas annoncer son succès avant relecture |
| PR ouvertes | 0 | recherche GitHub de cette passe |
| Protection de `main` | désactivée | réponse API GitHub de la branche |
| Exécutions GitHub Actions | 0 renvoyée par l'API Actions | le contrôle Vercel est distinct; aucun test Actions actuel n'est revendiqué |
| Tête documentaire après publication des notes | `6c890fbbaf2b5f53405082a7f3ebf9397b694415` | cette révision met à jour `FINALISATION.md`; le contrôle Vercel lu pour elle est encore `pending`, cible [Acmi51F1wFxhtsDbj6JrM3H5RuAB](https://vercel.com/takatakcas-projects/takatak/Acmi51F1wFxhtsDbj6JrM3H5RuAB) |

La commande de construction déclarée dans `vercel.json` est `npm run lint && npm test`. Le script `npm test` exécute `next build` puis `node --test tests/*.test.mjs`. Le rapport historique du 2026-12-05 signale 18/18 tests et un lint propre; aucun test local n'a été lancé pendant cette passe. Le contrôle Vercel « success » du commit `c234a591` n'est pas une lecture de ses journaux de tests et ne doit pas être surinterprété.

### Redirections configurées dans le dépôt

Le blob courant de `vercel.json` lu pendant cette passe était `6839467176ef40677863afa23744d58bd59fb6d4`. Il contient 14 règles de redirection temporaires (`permanent: false`), dont une règle catch-all vers l'accueil du domaine principal. L'historique du 2026-12-06 documente un contrôle des destinations finales pour 16 anciennes adresses (HTTP final 200); le code intermédiaire 307 n'avait pas été directement observé par l'outil qui suivait les redirections. La documentation propose encore des décisions sur `/university`, `/signup` et le passage éventuel de 307 à 308. Ce résultat historique ne remplace pas une nouvelle sonde LIVE.

### Décisions et blocages externes

- **Issue #7 — ouverte, décision du propriétaire requise :** conserver l'ancien site autonome bilingue FR/EN ou confirmer la redirection vers `takatak.ca`. Aucun choix n'est déduit de la fusion antérieure de la PR #8.
- **Issue #5 — ouverte, décision du propriétaire requise :** choisir l'option d'architecture et statuer sur le traitement des comptes historiques. Ne pas reprendre ni modifier le dépôt backend dans cette conversation.
- **Vercel LIVE :** le connecteur Vercel n'est pas connecté à cette session et le canal web actuel n'a pas pu récupérer l'alias `takatak-delta.vercel.app`. Une vérification indépendante des codes HTTP initiaux, destinations finales et de la révision déployée reste nécessaire.
- **Google Drive :** le connecteur Google Drive apparaît désactivé par l'administrateur et indisponible à l'installation dans cette session. Cette relève est publiée dans GitHub seulement; aucun document Drive n'a été créé ou modifié ici.
- **Courriel :** aucun courriel de complétion n'est envoyé, car la condition « 100 % finalisé et LIVE vérifié » n'est pas satisfaite. Le guide du dépôt mentionne SMTP seulement et la vérification du label SENT.

## 3. File de tâches

### À la charge du propriétaire
1. Dans l'issue #7, choisir explicitement le maintien bilingue ou la redirection; confirmer le traitement de `/university`, `/signup` et le caractère temporaire/permanent des redirections.
2. Dans l'issue #5, choisir l'architecture et le sort des comptes historiques. Le chantier backend séparé doit recevoir ces décisions; ne pas dupliquer son travail ici.
3. Rétablir/autoriser l'accès Vercel à la session de vérification et faire activer Google Drive par l'administrateur, si le dépôt des copies Drive demeure requis.

### À la charge de l'agent, après décisions et accès
1. Refaire la vérification sans suivi automatique des redirections puis vérifier les 14 règles et les anciennes routes importantes : statut HTTP initial, `Location`, destination finale, contenu/langue, absence de boucle, révision servie.
2. Si « garder le site » est choisi : recette FR et EN complète; destinations réelles des boutons Search/Transfer du forfait Basic Domain; liens contact et demande de droits de confidentialité.
3. Si « rediriger » est choisi : confirmer toutes les correspondances, puis seulement appliquer les corrections de routes autorisées; retester après déploiement et après propagation.
4. Relire le statut Vercel du commit documentaire courant et les journaux de build/test; exécuter ou faire exécuter les tests disponibles seulement dans l'environnement du dépôt. N'annoncer aucune réussite sans preuve.
5. Synchroniser cette relève et les preuves pertinentes dans Google Drive dès que l'accès est rétabli.
6. Quand les deux décisions, toutes les recettes, le LIVE et les contrôles sont réellement achevés, préparer le courriel prévu à `takatak@muse.ai`, sujet `TERMINÉ — takatak.ca`, puis l'envoyer seulement si toutes les conditions sont satisfaites.

## 4. Changements effectués pendant cette passe

- Aucun changement à l'application, aux 14 règles, au DNS, à `takatak-v1`, à `takatakbackend`, aux bases de données, aux ressources Vercel ou Coolify.
- Ajout de la ligne de travail active dans `WORKLOG.md`, commité sur `main` au SHA `c42f1951722f203fd972e78e5b5a34bb4e6c0be2`.
- Cette relève décrit les observations du 2026-12-10 et distingue explicitement les preuves directes, les états historiques et les points non vérifiés.

**État de sortie :** partiellement réconcilié et documenté; **pas 100 % finalisé, pas de déclaration LIVE finale, aucun courriel de complétion envoyé**.

— ChatGPT

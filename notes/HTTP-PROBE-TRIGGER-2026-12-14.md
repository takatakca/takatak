# Fresh legacy alias public probe — 2026-12-14

Supervisor pass: one fresh GET-only 18-route run; this record is final for the 02:05 EST checkpoint.

- Trigger commit: `a0fd3ebd143e72a13d751d14bda203d981c04266`.
- Workflow run: `49233575819`, job `151462994233`, run attempt 1.
- Runner: Ubuntu 26.04.1, Azure `eastus2`.
- Execution: 2026-12-14 07:15:01–07:15:02 UTC = 02:15:01–02:15:02 EST.
- Scope: 18 public legacy alias routes, first-hop HTTP 307 + exact expected Location + followed final HTTP status.

## Result
- **18/18 first-hop checks passed**: no `FAIL first-hop transport`, `FAIL first-hop`, or `FAIL Location` messages; every final-result line records the expected `first 307 <exact Location>` for its route.
- **18/18 followed destinations returned HTTP 503** on `https://takatak.ca/...`.
- Workflow conclusion: **FAILURE**, because final target requires HTTP 200. Exact terminal summary: `Routes checked: 18; failed: 18`.
- Interpretation: current legacy alias redirect layer is verified 18/18 for HTTP 307 and exact Location; the downstream `takatak.ca` target remains unavailable with HTTP 503.

No second probe will be launched in this supervisor pass. No production mutation, merge, deployment, DNS change, backend/database change, email, purchase, reset or disconnect.

— ChatGPT

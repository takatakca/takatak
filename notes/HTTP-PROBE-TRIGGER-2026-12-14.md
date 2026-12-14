# Fresh legacy alias public probe — 2026-12-14

Trigger commit for the existing GET-only GitHub Actions probe on branch `probe/legacy-alias-live-20261210`.

- Requested verification window: 2026-12-14, about 01:55 EST (America/Toronto).
- Trigger commit: `8c3c281fb934f5041928da52758f8e0ec96532a5`.
- Workflow run: `49231073978`; job: `151454912980`.
- Runner: Ubuntu 26.04.1, AWS `us-west-2`.
- Execution: 2026-12-14 01:56:48–01:56:49 EST.
- Scope: 18 public legacy alias routes, first-hop HTTP 307 + exact Location + followed final HTTP status.

## Result
- First-hop redirect layer: **18/18 passed** HTTP 307 and exact expected `Location`.
- Final target: **18/18 returned HTTP 503** on `https://takatak.ca/...`.
- Workflow conclusion: **FAILURE** because the final-target requirement is HTTP 200.
- Interpretation: the legacy redirect mapping is verified; the failure is downstream availability of `takatak.ca`, not a mismatch in the legacy redirect table.

No production mutation, merge, DNS change, email, purchase, reset or disconnect.

— ChatGPT

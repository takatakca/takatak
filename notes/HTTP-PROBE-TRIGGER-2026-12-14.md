# Fresh legacy alias public probe — 2026-12-14

Supervisor checkpoint trigger for the existing GET-only 18-route GitHub Actions probe on branch `probe/legacy-alias-live-20261210`.

- Triggered: 2026-12-14 02:14 EST (America/Toronto).
- Trigger SHA will be recorded after GitHub accepts this update.
- Scope: 18 public legacy alias routes; require first-hop HTTP 307 + exact expected Location, then followed final HTTP 200 under takatak.ca.
- This is the one fresh probe for the 02:05 supervisor pass; do not launch a second probe in this pass.

## Result
- Pending GitHub Actions run and job readback.
- No production mutation, merge, deployment, DNS change, backend/database change, email, purchase, reset or disconnect.

— ChatGPT

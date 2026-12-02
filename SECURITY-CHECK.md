# Security acceptance checklist — before real data

Run schema on a new Supabase project. Test with dummy records only. The following are acceptance tests, not claims of a live security audit.

- Anonymous REST request with publishable key only: select on band_members/ledger/operations/audit must fail (permission denied); all writes fail.
- Sign in with a real Auth user NOT in band_members: all private selects return empty; insert/update fail; HQ refuses access.
- Member: can read all shared financial and operational rows; cannot insert/update/delete ledger or operations, edit memberships, or read audit. Verify with direct REST requests, not only UI.
- Admin: valid entry insert and operations create/status update allowed; invalid sum of shares, negative non-opening amount, duplicate reference and unknown payer rejected. `created_by` cannot be supplied by API. `voided` may be changed by admin; other ledger columns and delete are denied. No direct audit write allowed.
- Void an entry; verify it remains visible, excluded from totals, audit records old/new. Insert, update and membership changes should each emit audit records. Test import: duplicate reference in a multi-row insert must roll back entire batch.
- Deactivate a user via SQL; their already-issued JWT must no longer read or write records. Log out and verify session is not stored locally.
- Ensure Data API exposed schema is public only; private helper functions are not exposed via API. Confirm RLS enabled on all four tables and no extra default grants/policies. Dashboard access and service keys restricted to trusted admin(s).
- Review Supabase auth configuration, disable signups, use individual strong passwords, rate limits, logs, backups, HTTPS. Verify browser console CSP, no third-party scripts in HQ. Security headers on GitHub Pages are limited; stronger HTTP headers (frame-ancestors, HSTS, etc.) require hosting that supports them. No MFA for HQ users in this version.
- Check financial accuracy against the real Excel separately; never publish it into the static site.

# Progress tracker (central record)

Update this file after every meaningful change. Date every entry. Say how it was verified, or mark it **unverified**.

_Last updated: 2026-12-06. Context system created after the Codex → Claude Code handoff audit (2026-11-21)._

## Snapshot

| Item | State (2026-12-06) |
|---|---|
| Local branch | `style/background-gradient` (based on `style/auth-email-placeholder`), committed and pushed 2026-12-06; PR into `main` to open after PR #2 merges. `origin/main` @ `ca16769` (merge of PR #1). Docs follow-up commits are on `style/auth-email-placeholder`, waiting for **PR #2**. |
| Pull requests | Opened and merged by the owner on GitHub (`gh` CLI isn't installed). **PR #1** (email placeholder, `9a3d5c5`) merged 2026-12-06 as `ca16769`. **PR #2** = docs follow-up on the same branch: https://github.com/mejj-mej/finflow/compare/main...style/auth-email-placeholder |
| Remote | `origin` = github.com/mejj-mej/finflow |
| Supabase | Project `syvvocztwlvdiyzgwtxq` **ACTIVE_HEALTHY** (checked 2026-12-06). Free plan: it may pause again after inactivity. |
| Tests | `npm test` 36/36 · `npm run test:db` 12/12 · `test:ui` pass · `test:warranty-ui` 13/13 · build passes (2026-12-06) · `npm audit` 0 vulnerabilities (2026-11-21) |
| Not run | Live authenticated tests (sign-up, two-account CRUD and Storage) |

## Blockers

1. ~~Supabase project paused~~: resolved 2026-11-21 (owner restored it; status ACTIVE_HEALTHY, SQL queries answer).
2. ~~Local behind origin~~: resolved 2026-11-21 (`git pull --ff-only` → `69cb013`).
3. ~~Git email check~~: resolved 2026-11-21. The owner confirmed the Git author email is verified on GitHub.

## Current work

- [x] **Password policy (Option B + C docs) — done 2026-11-21, committed as `5d6ec50`, merged into `main` and pushed to `origin/main`.** Owner set Supabase to min 10 chars + lowercase, uppercase and digits.
  - [x] `src/password.js` (single source of the rule) + sign-up validation in `src/main.jsx` (sign-in unchanged at 6)
  - [x] Live checklist hint on sign-up (`.password-rules` in `src/phase2.css`); Supabase `weak_password` mapped to a plain message
  - [x] `tests/password.test.js` (6 tests)
  - [x] `SECURITY.md`: password policy + leaked-password protection as an **accepted limitation**
  - [ ] **Not verified live:** a real sign-up against Supabase wasn't performed (it would create an account). Recommended: try one test sign-up with a weak and then a valid password.
- [x] **Sign-up confirmation screen + no repeat submits** (owner-approved 2026-12-06; done, committed, merged into `main` and pushed 2026-12-06)
  - Was: after sign-up the form stayed on screen and the button re-enabled, so each click re-sent `signUp` (and the confirmation email).
  - [x] `src/auth-flow.js` (pure): `signUpOutcome`, `isRateLimited` (HTTP 429 or `over_email_send_rate_limit` / `over_request_rate_limit`), `authErrorMessage`, `secondsUntil`, `RESEND_COOLDOWN_SECONDS = 60`.
  - [x] `AuthScreen` in `src/main.jsx`: a ref lock blocks double submits in the same tick. On success without a session, a "Check your email" screen replaces the form: neutral wording (Supabase may hide whether an address exists), the address, focus on the heading, password cleared from state. Actions: **Back to sign in** (email kept), **Resend email** (`supabase.auth.resend({type:'signup'})`, 60 s cooldown with countdown, restarted on success or rate limit), **Use a different email**. If Supabase returns a session (confirmation off), the user is signed in as before. Sign-in and sign-up errors are now cleared on each new attempt and mapped to plain language.
  - [x] `.auth-confirm*` styles in `src/phase2.css` (tokens only).
  - [x] `tests/auth-flow.test.js` (4 tests). Fixture `scripts/fixtures/supabase-ui.js`: `signUp` logs calls with a 50 ms delay, plus a fake `resend`. `scripts/verify-ui.mjs`: triple-click Sign up → exactly 1 request, confirmation shown, no form or password field, heading focused, Resend disabled, no overflow at 320/375/1440, "Back to sign in" keeps the email.
  - [x] Extra one-off browser check (scratchpad, fixture only): countdown ticks; clicks during cooldown send nothing; Resend unlocks at 60 s; a double-click sends once and restarts the cooldown; "Use a different email" returns to sign-up with the password cleared.
  - [ ] **Not verified live:** real Supabase sign-up, resend and rate-limit responses (would send real emails).

## Planned (owner requests)

- [ ] **Payment method as a dropdown instead of free text** (requested 2026-11-21, not started; needs approval before implementation)
  - Today: free-text input in `src/TransactionForm.jsx` (optional, max 100 chars) → `transactions.payment_method` (nullable `text`, no constraint).
  - Owner to confirm the option list. Suggested: Cash, Debit card, Credit card, Bank transfer, E-wallet (GCash/Maya), Other.
  - Keep it optional (a "Not specified" choice) and keep existing free-text values when editing old records, the same way legacy categories are kept.
  - Probably no migration needed (column stays `text`). A database CHECK constraint would be a separate decision, since it would reject existing free-text values.
  - Put the option list in a pure module with unit tests, like the category lists in `src/transactions.js`.

## Completed

| Date | Work | Verified by |
|---|---|---|
| 2026-11-04 | Initial project (Codex): auth, transactions, receipts, dashboard, CSV, env guard | Codex docs; code read 2026-11-21 |
| 2026-11-05 | Warranty Tracker: migration, UI, account-scope hardening (Codex) | 26 unit + 12 PGlite tests 2026-11-21; live **unverified** |
| 2026-11-05 | Remote README quick-start commit `69cb013` | GitHub API |
| 2026-11-21 | Read-only handoff audit ([audit-2026-11-21.md](audit-2026-11-21.md)) | Tests, build, audit, history secret scan |
| 2026-11-21 | Context system: `CLAUDE.md` + `context/*` | Files created; no source changes |
| 2026-11-21 | Synced local to `origin/main` (`69cb013`) | `git pull --ff-only` |
| 2026-11-21 | Base schema migration saved to the repo | md5 match, PGlite replay 15/15 |
| 2026-11-21 | Revoked unneeded client privileges (Step 2) | PGlite replay 19/19 before apply; live grants re-queried after |
| 2026-11-21 | Sign-up password policy + hint; SECURITY.md accepted limitation | `npm test` 32/32, `test:ui` pass, `test:warranty-ui` 13/13, fixture screenshots at 1440/375 |
| 2026-11-21 | Committed on feature branch `chore/handoff-db-auth-policy`: `fa513f6` docs: add Claude Code project context and progress tracker · `9fd2f57` chore(db): version base schema and revoke unneeded client privileges · `5d6ec50` feat(auth): enforce Supabase password policy on sign-up · `a15f39a` docs: update progress tracker | `git log`; pre-commit review passed |
| 2026-11-21 | Fast-forward merged into `main`, pushed to `origin/main` (`69cb013..a15f39a`), feature branch deleted | `git ls-remote` shows `origin/main` = `a15f39a`; `npm test` 32/32 on `main` |

## Needs verification (once the project is restored)

- [x] Warranty migration present in the live migration list: verified 2026-11-21 (`20261104171802_add_warranty_tracker`)
- [x] RLS enabled on transactions, receipts, monthly_budgets, warranties: verified 2026-11-21 (pg_class.relrowsecurity)
- [x] Base migration `20261028053938_finflow_secure_finance_foundation` saved to `supabase/migrations/` on 2026-11-21 (approved Step 1). Byte-identical to the live copy (md5), no drift, replays cleanly before the warranty migration on PGlite (15 checks). Not executed against Supabase.
- [x] `receipts.transaction_id` delete behaviour: verified 2026-11-21. Composite FK `receipt_tx_own (transaction_id, user_id) → transactions(id, user_id) ON DELETE SET NULL (transaction_id)`. Receipts survive deleting their transaction (UI promise holds), and a receipt can't link to another user's transaction.
- [x] Authenticated grants: **FIXED 2026-11-21** (Step 2, migration `20261121080550`). Now exactly DELETE, INSERT, SELECT, UPDATE on transactions, receipts, monthly_budgets (was +REFERENCES, TRIGGER, TRUNCATE). `anon` has no public table grants. Warranties is correctly least-privilege (table SELECT/DELETE + column INSERT/UPDATE).
- [x] Leaked-password protection: verified 2026-11-21 via security advisor. **Still DISABLED** (WARN). It's the only security advisor finding.
- [x] Storage: verified 2026-11-21. `finflow-receipts` private, 10 MB, JPEG/PNG/WEBP/PDF. INSERT/SELECT/DELETE policies require bucket + first folder = auth.uid(). No UPDATE policy, so objects can't be overwritten or moved.
- [x] Policies: verified 2026-11-21. 16 public policies (4 per table, all `authenticated`, `(select auth.uid()) = user_id`, UPDATE has USING + WITH CHECK; warranties also check receipt ownership) + 3 Storage policies.
- [x] No SECURITY DEFINER functions or views in public: verified 2026-11-21 (only `finflow_warranty_timestamps`, invoker).
- [x] Base-table constraints: verified 2026-11-21. Amounts are `numeric(12,2)` with `> 0` (budgets `>= 0`); receipts `receipt_path_own` forces storage_path to start with user_id. The `summarize()` crash on invalid amounts **can't happen** with these constraints.
- [ ] Two-account live CRUD, upload and signed-URL test: **writes data**, needs approval and dedicated test accounts.

## Known technical debt and bugs

| Priority | Item |
|---|---|
| ~~High~~ | ~~Base schema not in repo~~: resolved 2026-11-21 (base migration saved). Remaining gap: Auth settings (email confirmation, leaked-password protection) live only in the dashboard. |
| Low | `transactions.updated_at` has no trigger, so it never changes after insert (found while inspecting the base migration) |
| Low | `npm run test:db` checks only the warranty migration; a full-replay check (base + warranty) exists only as a scratchpad script. Consider adding it to `scripts/` (needs approval). |
| High | `main.jsx` written as one giant minified-style file; no ESLint or Prettier |
| Medium | No router: no URLs, back button doesn't work, refresh goes back to Dashboard |
| Medium | Budget card has no UI for creating budgets |
| Medium | Editing a transaction doesn't update its receipt's merchant, date or total, so warranty "Purchased" dates go stale |
| Medium | No password reset, change password or account deletion |
| Low | Receipt delete removes the file before the row, so a row can be left pointing at a missing file |
| ~~Medium~~ | ~~`authenticated` TRUNCATE/TRIGGER/REFERENCES on base tables~~: resolved 2026-11-21 (Step 2) |
| Info | Supabase default privileges still grant everything on **new** public tables; each new-table migration must revoke and re-grant explicitly |
| Accepted | Leaked-password protection disabled: **accepted limitation, not resolved** (2026-11-21). Needs Supabase Pro; the project stays on Free. Mitigated by the 10-char + lower/upper/digit policy. The advisor warning will remain. Revisit before real users. See `SECURITY.md`. |
| Low | `receipts` FK `receipt_tx_own` has no covering index (performance advisor, INFO). `warranties_receipt_idx` reported unused: keep it, it supports the cascade. |
| Low | Header month picker and "+ Add transaction" shown on every tab; "Loading your account?" typo; hardcoded "CLOUD CONNECTED" |
| Low | Design token gaps (see ui-context.md). The "AI" badge was removed with the mejFlow rename (2026-12-06); the footer still says "No AI OCR" |
| Low | SECURITY.md and the Codex audit name the old repo `mejj-mej/-finflow`; local README is out of date |
| Info | Warranty receipt filter stays set between visits; single 494 kB JS chunk |

## Roadmap (next steps, in order; each needs approval)

**Stage 1: Stabilize and make it reproducible**
1. ~~Owner restores Supabase → approved `git pull` → re-run checks~~: done 2026-11-21.
2. ~~Read-only verification of the "Needs verification" list~~: done 2026-11-21.
3. ~~Baseline migration of the existing schema~~: done 2026-11-21 (Step 1).
4. ~~Step 2: grant-reduction migration~~: done 2026-11-21. ~~Step 3~~: resolved as Option B + C on 2026-11-21 (stronger password rules + documented accepted limitation; stays on Free).
5. ESLint + Prettier, then split `main.jsx` into pages and hooks (no behaviour change).
6. React Router; password reset; fixes for stale receipt data, the header controls, the typo and the hardcoded status text.

**Stage 2: Finish the core product**
1. Budget create and edit, with a budget vs. actual view.
2. Real charts (monthly trend, category breakdown) in Iris tokens.
3. Warranty reminders: in-app first, then email via `pg_cron` + Edge Function.
4. Two-account integration tests on a Supabase branch or local stack.

**Stage 3: AI features, done safely**
1. Receipt extraction Edge Function (vision model) → draft → user confirms.
2. Warranty term extraction.
3. AI category suggestions, always confirmed by the user.

## Change log

- 2026-11-21: Tracker created.
- 2026-11-21: Owner restored Supabase. Fast-forward pull to `69cb013` (README only); untracked context files preserved. Live check: 2 migrations listed, RLS on all 4 tables. No settings or migrations changed.
- 2026-11-21: Read-only live verification (grants, FKs, policies, Storage, constraints, functions, advisors). Two security items confirmed open; receipt cascade confirmed; dashboard-crash concern ruled out. Base migration SQL is stored on the server (can be pulled). No writes.
- 2026-11-21: Step 1 (approved): saved `supabase/migrations/20261028053938_finflow_secure_finance_foundation.sql`. Checks: md5 match with live, no drift, no duplicate objects, PGlite replay 15/15, `npm test` 26/26, `test:db` 12/12, build passes. Live migration list unchanged (2). Not committed.
- 2026-11-21: Step 2 (approved): applied `revoke truncate, trigger, references ... from authenticated` on the 3 base tables as live migration `20261121080550_revoke_unneeded_client_privileges`; local file renamed to match. Before apply: PGlite replay 19/19 (CRUD still works, TRUNCATE denied). After apply: grants exactly CRUD, 19 policies, RLS on 4 tables, warranty column grants unchanged; security advisor shows only leaked-password warning. `npm test` 26/26, `test:db` 12/12, build passes. No data touched. Not committed.
- 2026-11-21: Step 3 approved but blocked. The org is on the Free plan and leaked-password protection is Pro-only; MCP has no Auth-config tool. Nothing changed.
- 2026-11-21: Owner chose Option B (stronger password rules, configured by the owner in the dashboard) + Option C (document as an accepted limitation). Stays on Free plan. Waiting for the owner's exact rules before the code change.
- 2026-11-21: Owner confirmed the Supabase policy (min 10; lowercase, uppercase, digits). Added `src/password.js`, sign-up validation + live hint in `src/main.jsx`, `.password-rules` CSS, `tests/password.test.js`, and a SECURITY.md section. Checks: `npm test` 32/32, `test:db` 12/12, build passes, `test:ui` pass (6 widths, 0 runtime errors), `test:warranty-ui` 13/13, fixture screenshots confirm the hint at 1440/375 with no overflow and sign-in unchanged. Live sign-up not exercised. No Supabase changes. Not committed.
- 2026-11-21: Pre-commit review: migrations byte-identical to live (all 3 md5s), diff clean, no secrets, tests 32/32 + 12/12 + replay 19/19, build passes, audit 0. Fixed stale doc statements in project-overview.md and architecture.md. Ready to commit pending owner approval.
- 2026-11-21: Committed (owner-approved) on new branch `chore/handoff-db-auth-policy`: `fa513f6` (docs), `9fd2f57` (migrations), `5d6ec50` (auth password policy). The earlier "Not committed" notes in this log describe the state before these commits. **Not merged into `main`, not pushed.** Owner confirmed the Git author email is verified on GitHub. Leaked-password protection stays **Accepted** (not resolved); the live Supabase sign-up test is still pending.
- 2026-11-21: Tracker commit `a15f39a` added. Branch fast-forward merged into `main` (no merge commit) and pushed (`69cb013..a15f39a`, no force). `origin/main` verified at `a15f39a`. Local branch `chore/handoff-db-auth-policy` deleted (it was never pushed). Earlier "not merged / not pushed" notes describe the state before this.
- 2026-11-21: Tracker commit `06b8c6b` (records the merge and push) committed via a short-lived branch, fast-forwarded into `main` and pushed (`a15f39a..06b8c6b`).
- 2026-12-06: New session. `main` = `origin/main` @ `06b8c6b`, clean; Supabase still ACTIVE_HEALTHY. Owner approved the sign-up confirmation screen. Implemented on `fix/signup-confirmation-screen`. Checks: `npm test` 36/36, `test:db` 12/12, build passes, `test:ui` pass (new sign-up scenario: 1 request for 3 clicks), `test:warranty-ui` 13/13, one-off resend/countdown browser check passes. Live sign-up/resend not exercised. Owner approved commit + fast-forward merge into `main` + push the same day (`4a4674b`).
- 2026-12-06: Owner request: added a placeholder to the auth email field (`src/main.jsx`; shared by sign-in and sign-up). Revised the same day: text "Enter your email address", and a lighter colour scoped to the auth card (`.authbox input::placeholder` = `--text-placeholder` at 60%, in `src/phase2.css`). Other placeholders are unchanged. `npm test` 36/36, build passes; not visually checked in a browser. Committed on branch `style/auth-email-placeholder`, pushed for a pull request into `main` (owner opens the PR on GitHub; `gh` CLI isn't installed).
- 2026-12-06: Owner set the message style: PR descriptions list only what changed, briefly, with no "Generated with Claude Code" line; commit messages are simple but specific, with no `Co-Authored-By` line (see code-standards.md). The placeholder commit was reworded to `9a3d5c5` (message only; `git diff` against `495dbbc` is empty) and the PR branch force-pushed with `--force-with-lease`. `main` untouched. Next: owner opens and merges the PR, then Claude syncs local `main` and deletes the branch.
- 2026-12-06: The owner merged PR #1 (merge commit `ca16769`, head `9a3d5c5`) before the docs commit `cfd5908` was pushed, so `cfd5908` landed on the branch after the merge. That commit plus this correction go to `main` via PR #2. Lesson: check whether a PR is already merged before pushing more commits to its branch.
- 2026-12-06: Owner request: new page background from a reference image (peach / sky blue / aqua). Owner chose to recreate it in CSS (the image is only 574×288) and to change the background only, keeping Iris everywhere else. Colours sampled from the image and matched on a 7×4 grid (overall `#D0D8D7` vs target `#D0DAD8`). Added `--canvas-*` tokens and `--text-on-canvas-muted` (#57516A) in `src/tokens.css`; replaced the `body::before` glow in `src/style.css`; dot texture raised from 4% to 6%; header eyebrow/subtitle, "Syncing…" and the footer use the on-canvas muted shade; `theme-color` set to #D2DDDB. `scripts/verify-ui.mjs` now checks on-canvas text against the darkest canvas patch (#CBCCD5). Checks: `npm test` 36/36, build passes, `test:ui` pass (on-canvas text 4.71:1, no overflow at 6 widths, 0 runtime errors), `test:warranty-ui` 13/13, screenshots checked at 1440 and 375. Branch `style/background-gradient` (based on the PR #2 branch to avoid tracker conflicts). Committed and pushed; owner opens the PR after PR #2.
- 2026-12-06: Owner request "add the dots": the background dot grain now matches the reference image. Measured the image's grain (autocorrelation: ~6.7px spacing, dots ~10 luminance steps darker), then matched it in a test render (7px grid, 0.7px dots, 6% Plum). Removed the centre fade mask and the `--texture-mask` token so the dots cover the whole background evenly. Checks: `npm test` 36/36, build passes, `test:ui` pass twice in a row (one earlier run failed, most likely Vite's first-start dependency reload; not reproduced), `test:warranty-ui` 13/13, header contrast unchanged (4.71:1), 8× zoom of the app screenshot confirms the grid. Committed on `style/background-gradient` and pushed (PR not yet opened).
- 2026-12-06: Owner request: scale the dot pattern up. Doubled both spacing and dot size: 14px grid, 2.8px dots (new `--canvas-dot-size` token), still 6% Plum. Now visible between cards and behind the header. Checks: `npm test` 36/36, build passes, `test:ui` pass (texture `1.4px`/`1.8px` radius, 0 runtime errors), screenshots checked. Committed on `style/background-gradient` and pushed (PR not yet opened).
- 2026-12-06: Owner request: rename the app to **mejFlow** and remove logos for now. Changed the sign-in card brand, sidebar brand (◈ mark and "AI" badge removed), footer ("mejFlow · MVP v0.2 · …"), `<title>` ("mejFlow — Personal Finance") and the CSV file name (`mejflow-transactions.csv`). Removed the unused `.mark` / `.brand em` CSS, and the sidebar brand is hidden under 1024px. Internal identifiers stay `finflow` (bucket, DB function, test hooks, repo). Checks: `npm test` 36/36, build passes, `test:ui` pass (no overflow at 6 widths, 0 runtime errors), `test:warranty-ui` 13/13, screenshots checked (sign-in, dashboard). Committed on `style/background-gradient` and pushed (PR not yet opened).

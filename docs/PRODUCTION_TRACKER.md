# Ariana Production Tracker

## Active milestone — 1.2.0-rc.1

Reviewed: 2026-11-30. Evidence commit: [`2179cf4`](https://github.com/smael-aftersearch/Ariana/commit/2179cf46eb83b84fc4a99b248ba8ba376a3e9d2f). This is the current task tracker; the original 0.4.x/0.5.0 batches are preserved below as historical records. Source implementation, passing validation, and publication are distinct states.

**Release decision: BLOCKED.** Build and unit tests passed; package installation and benchmark failures remain. Do not publish to npm `next` until RC release checks pass and approval is obtained; do not promote to `latest` until the [stable promotion plan](releases/1.2.0-stable-promotion-plan.md) is satisfied.

### Verified completed work at the evidence commit

| ID | Work | Evidence |
| --- | --- | --- |
| ARI-120-001 | TypeScript build, 107 unit tests, including three shell rendering regressions | [Main CI](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078) |
| ARI-120-002 | API/runtime/compiler/template/Vite documentation checks; runtime lifecycle and Vite options smoke | [Main CI](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078) |
| ARI-120-003 | Candidate tarball generation and inspection | [Main CI](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078); successful steps only, not proof of installability |
| ARI-120-004 | Vite fixture and benchmark smoke | [Vite Fixture](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083036), [Benchmark Smoke](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083146) |
| ARI-120-005 | Updated public docs and documentation site deploy | [Deployment](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083154) |

### Active backlog

| ID | Priority | State | Task / acceptance evidence |
| --- | --- | --- | --- |
| ARI-120-010 | P0 | Blocked | Fix packed Vite plugin compiler peer range rejecting `1.2.0-rc.1` (source peer range `>=0.4.1`). Preserve intended stable compatibility; inspect staged manifests; clean tarball install without force/legacy peer flags. [CI](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078) |
| ARI-120-011 | P0 | Blocked | Repair Solid.js comparison import using supported exports and preserve equivalent browser reactivity semantics. Re-run comparison and record versions/methodology. [Benchmark](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083011) |
| ARI-120-012 | P0 | Blocked | Reproduce router production benchmark (PR median 597.518 us vs 25 us), profile route matching, compare base/head and control runner variance. Pass gate or document reviewed measurement correction; do not silently relax threshold. [Run](https://github.com/smael-aftersearch/Ariana/actions/runs/46426566778) |
| ARI-120-013 | P0 | Pending | Align starter CLI version selection (currently `^0.5.0`) with intended stable/RC distribution; verify generated manifest, compile and external install. |
| ARI-120-014 | P0 | Pending | Re-run `smoke:create-ariana`, `smoke:generated-app` and coverage after install blocker is fixed; all must pass. |
| ARI-120-015 | P0 | Pending | Run full `npm run release:gates:v1.2` and `npm run security:audit`; record actual dependency audit coverage (including any lockfile skip) and review compiler/rendering/supply-chain risks. |
| ARI-120-016 | P0 | Pending | Validate `/animate` and `/route-outlet` with the manual checklist, including mount/unmount, enter/leave, cleanup and accessibility observations; attach evidence. |
| ARI-120-017 | P0 | Pending | Run RC candidate workflow and npm dry run with `next`; inspect manifests, checksums and tarballs; record run links. |
| ARI-120-018 | P1 | Pending | With approval, create GitHub draft release and publish validated RC to npm `next`; verify registry and clean external install. Do not reuse old verification. |
| ARI-120-019 | P1 | Pending | Collect feedback and resolve blocking defects; record stable promotion decision. |
| ARI-120-020 | P1 | Pending | Rebuild/version stable 1.2.0, verify all release gates and artifacts, then publish only after approval; follow stable promotion plan. |
| ARI-120-021 | P2 | Pending | Reconcile changelog, documentation and package version metadata at the next coherent release; document contributor onboarding and compatibility. |
| ARI-120-022 | P2 | Planned | Refine 1.3+ feature scope (routing/async UX, enterprise runtime, SSR/hydration) only after 1.2 stabilization. |

### Operating rule

A task moves to verified only when its acceptance evidence is linked to the relevant commit or artifact. A workflow/script existing in the tree does not mean its checks passed. Keep the [README dashboard](../README.md#roadmap--release-dashboard), [roadmap](ROADMAP.md), [version task list](releases/1.2.0-version-tasks.md) and [evidence log](releases/1.2.0-rc.1-validation-evidence.md) aligned when a milestone changes. Never disable a release check merely to make the dashboard green.

---

## Historical tracker — 0.4.x to 0.5.0

The following is retained for provenance. Its pending statuses and milestone targets are historical, not the active 1.2 backlog.

This is the central tracker for post-publish production work.

## Release policy

Ariana should not publish a new npm version after every batch.

Release when a milestone is coherent:

- `0.4.1`: first public package line under `@ariana-framework`.
- `0.4.x`: only package integrity, CI, docs, or urgent fixes.
- `0.5.0`: next meaningful milestone; clean install, Vite fixture, core/router/forms/query integration, compiler diagnostics, usable docs, and benchmark smoke.
- `1.0.0`: only after stable public APIs, integration tests, documented semantics, and production readiness evidence.

## Completed production batches

| Range | Status | Notes |
| --- | --- | --- |
| prod-01..prod-62 | Done | Initial release hardening, npm publish workflow, official 0.4.x preparation. |
| prod-63..prod-77 | Done | Install smoke test, API docs, template docs, package README files, todo fixture. |
| prod-78..prod-89 | Done | Tarball inspection, compiler golden tests, Vite fixture, design contracts. |
| prod-90..prod-104 | Done | Effect cleanup, FormArray prototype, mutation prototype, lazy route resolver, typecheck groundwork. |
| prod-105..prod-123 | Done/partial | Bootstrap ref, FormArray async, Vite typecheck option, create-ariana skeleton, CLI smoke. |
| prod-124..prod-133 | Done/partial | Typecheck export path, generated app smoke, query invalidation tests, lazy/router/typecheck/cleanup plans. |
| prod-134..prod-154 | Done/partial | Generated app/Vite smoke hardening, query invalidation API docs, compiler typecheck docs, transform tests. |
| prod-155..prod-166 | Done/partial | Vite transform hardening, typecheck member option, generated app router/forms/query coverage, 0.5 checklist. |
| prod-167..prod-180 | Done/partial | create-ariana build promotion, inferred Vite typecheck members, cleanup scope render context, changelog draft. |
| prod-181..prod-192 | Done/partial | render context type alignment, cleanup codegen tests, benchmark smoke workflow, 0.5 release readiness docs. |

## Current batch

| ID | Task | Status |
| --- | --- | --- |
| prod-193 | Fix CI failures reported by GitHub Actions | Pending log review |
| prod-194 | Promote generated app coverage command into CI if package script update is unblocked | Pending |
| prod-195 | Review benchmark smoke thresholds after first Actions run | Pending |
| prod-196 | Finalize 0.5.0 release notes after green CI | Pending |
| prod-197 | Prepare npm version bump after release gates pass | Pending |

## Next milestone target: 0.5.0

Ariana 0.5.0 should mean:

- packages install from npm in a clean project
- tarballs have no stale internal workspace imports
- Vite fixture builds
- create-ariana skeleton is validated
- generated app smoke build passes
- benchmark smoke workflow passes
- core lifecycle has a destroy contract
- forms include a first FormArray path
- query includes mutation/invalidation groundwork
- router includes a first lazy route path
- compiler diagnostics and typecheck groundwork are documented
- 0.5.0 checklist is complete

## Do not do yet

- do not claim production-ready status
- do not publish every small batch
- do not rename the npm scope again
- do not add large user-facing APIs without tests or docs
- do not claim SSR/SSG production support before integration tests

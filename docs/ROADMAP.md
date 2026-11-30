# Ariana Roadmap

## Current milestone — 1.2.0 release line

Source version: `1.2.0-rc.1`. Latest observed GitHub release: [1.1 Performance & Security](https://github.com/smael-aftersearch/Ariana/releases/tag/v1.1.0-performance-security). Publication of the 1.2 RC and its npm dist-tag have not been established.

This roadmap is the current public plan. [Production tracker](PRODUCTION_TRACKER.md) owns task IDs and release blockers; [version tasks](releases/1.2.0-version-tasks.md) and [validation evidence](releases/1.2.0-rc.1-validation-evidence.md) record release steps and results. Keep all three aligned when work is completed.

### Evidence and status conventions

Snapshot reviewed on 2026-11-30 at commit [`2179cf4`](https://github.com/smael-aftersearch/Ariana/commit/2179cf46eb83b84fc4a99b248ba8ba376a3e9d2f). Sources: package entry points and implementation files, unit test inventory, existing release documents, and GitHub Actions results. **Implemented** means code is present, not that every API has been validated. **Partial** means a baseline exists with outstanding scope or evidence. **Blocked** means a required check failed. **Planned** means not verified as implemented. No percentage is inferred from test or task counts.

### Architecture and capability reconciliation

The ten phases from the [historical post-0.4.1 roadmap](ROADMAP_AFTER_0_4_1.md) are mapped here to current source and evidence.

| Phase | Implemented or observed | Remaining / not established | Status |
| --- | --- | --- | --- |
| 1. Public package integrity | Package READMEs, pack/inspect scripts, tarballs, install smoke workflow | Resolve RC peer ranges; verify clean external install and registry; reconcile internal workspace names and staged versioning where required | Blocked |
| 2. Core runtime | Signals, computed, effects, list signals, DI, bootstrap/mount/destroy, cleanup scopes and compiled render path | Verify repeated mount/unmount memory behavior, error handling strategy and broader compatibility | Implemented baseline |
| 3. Compiler | AST parser, source positions, diagnostics, context/type checking, compiled template output, golden/snapshot tests | Expand grammar and edge-case tests, source-map coverage and security review; avoid claiming complete grammar parity | Implemented baseline |
| 4. Vite plugin | External resource transforms, compile/strict/typecheck options, SCSS/Sass support, Vite fixture | Verify watch invalidation and resource boundaries; packed dependency installation; end-to-end SCSS build | Partial |
| 5. Router | Nested route definitions, params, data, providers, guards, redirects, lazy resolution helpers, outlet and transitions | Benchmark regression investigation; route loading/preloading semantics, typed params, query/hash and lifecycle behavior; manual outlet checks | Partial |
| 6. Forms | FormControl, FormGroup, FormArray, sync/async validators, dirty/touched/pending state | Confirm nested/cross-field contracts, binding/error-display helpers and realistic browser examples | Implemented baseline |
| 7. Query/cache | QueryClient, stale time, retry/abort option, invalidation, mutation hooks and rollback callbacks | Verify cancellation behavior, cache retention/eviction, optimistic-update scenarios and inspection tooling | Implemented baseline |
| 8. Rendering | HTML shell, static route generation, manifest and island activation/cleanup; shell substitution regression tests | SSR pipeline, hydration lifecycle/triggers, streaming research, security boundaries and end-to-end browser/server examples | Partial |
| 9. Developer experience | Starter CLI, error codes, docs site and examples | Align generated package version (currently `^0.5.0`); run generated-app checks; migration guide, extended CLI and editor tooling | Partial |
| 10. Quality and release | Build, unit tests, docs checks, CI, package inspection, security policy and release workflows | Green full CI, repeatable benchmarks, reproducible dependency install, full security audit and RC/stable release evidence | Blocked |

### Delivery sequence

| Milestone | Scope | Exit criteria |
| --- | --- | --- |
| M1 — Restore release baseline | P0 dependency resolution, benchmark import and router performance triage | Clean packed install; framework and router benchmarks pass with justified unchanged gates or reviewed measurement corrections |
| M2 — Validate 1.2 RC | Starter compatibility, generated app, full release/security gates, manual animation/outlet validation | Evidence recorded for all required checks; no unresolved release blockers |
| M3 — RC distribution and feedback | Candidate and dry-run workflows, approved npm `next` release, registry verification and external install | Actual npm and GitHub release evidence plus feedback; no unresolved blockers |
| M4 — 1.2.0 stable | Rebuild and verify stable artifacts; approved promotion | All criteria in the [stable promotion plan](releases/1.2.0-stable-promotion-plan.md); separate stable release |
| M5 — Next feature lines | Proposed 1.3 routing/async UX, 1.4 enterprise runtime, 1.5 SSR/hydration | Scope and acceptance criteria approved after 1.2; no promised dates |

For details of SCSS, animation, style encapsulation and future feature proposals, see the [feature gap roadmap](ROADMAP_FEATURE_GAP_ANGULAR_REACT.md).

### Verified baseline

- [Main CI](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078): build and 107 unit tests passed, documentation checks, runtime/Vite smoke checks and tarball inspection passed; packed install failed, so later starter/generated-app steps were skipped.
- [Framework Benchmark](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083011): failed on a Solid.js internal import path.
- [Router Production Benchmark](https://github.com/smael-aftersearch/Ariana/actions/runs/46426566778): earlier PR run measured 597.518 microseconds against the 25 microsecond gate; remeasure against a controlled baseline before changing any threshold.
- [Documentation deployment](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083154): passed. Vite Fixture and Benchmark Smoke also passed on the reviewed main commit.
- Full release/security gates, manual validation, registry verification and stable promotion have no verified passing evidence in this review.

Maintain the core constraints: no Virtual DOM, Zone.js, global dirty checking or runtime template interpretation as a production fallback. Keep the explicit TypeScript-first model and measure production claims.

## Historical architecture milestones

The following v1–v4 design stages describe the original architecture plan, not current release numbers or completion status.

This roadmap is intentionally staged. Ariana should not try to become Angular, Solid, Svelte, Qwik, Next, and Astro at the same time in v1.

The right path is:

```txt
v1: prove the core
v2: compile and benchmark
v3: add enterprise application features
v4: add rendering modes and advanced delivery
```

---

## v1 — Core runtime alpha

### Goal

Prove that Ariana's class-based component model can work with signal-based DOM updates and external HTML/CSS.

### Included

- `signal()`
- `computed()`
- `effect()`
- `@Component()`
- `@Route()` metadata
- `bootstrap()`
- simple DI with `inject()`
- `templateUrl` / `styleUrl`
- Vite plugin
- text interpolation
- event binding
- property binding
- class binding
- basic `@if`
- basic `@for`
- basic child component mounting
- counter demo

### Not included

- production compiler
- router runtime
- forms
- SSR
- resumability
- devtools
- final React benchmarks

### Success criteria

A developer can write this:

```ts
@Component({
  selector: 'ari-counter-page',
  templateUrl: './counter.page.html',
  styleUrl: './counter.page.css'
})
export class CounterPage {
  readonly count = signal(0);

  increment() {
    this.count.update(x => x + 1);
  }
}
```

and Ariana renders it and updates signal-bound DOM nodes.

---

## v2 — Compiler and performance baseline

### Goal

Move from an alpha runtime renderer to a compile-time renderer.

### Planned features

- template parser
- template AST
- compiler-generated DOM instructions
- static analysis of bindings
- production-safe expression compilation
- no runtime template interpretation in production
- no `new Function` in production renderer
- better `@if` and `@for`
- keyed list reconciliation
- child component compiler support
- source-map friendly diagnostics
- benchmark suite against React

### Success criteria

Ariana compiles this:

```html
<p>Count: {{ count() }}</p>
<button (click)="increment()">+</button>
```

into direct DOM instructions similar to:

```ts
const p = document.createElement('p');
const text = document.createTextNode('');
effect(() => text.nodeValue = String(ctx.count()));
```

### Performance tests

- counter updates
- 1,000 text bindings
- 10,000 row initial render
- single-row update
- keyed row swap
- form typing
- memory allocation

---

## v3 — Enterprise application layer

### Goal

Make Ariana practical for real dashboards, admin panels, identity screens, and form-heavy applications.

### Planned features

- typed router
- route guards
- route params
- route-level providers
- lazy route loading
- route chunk metadata
- typed forms
- validators
- async validators
- HTTP client
- query/cache/mutation layer
- feature generator
- architecture rules

### Example route direction

```ts
route('/users/:id', {
  component: () => import('./pages/user-details.page'),
  params: {
    id: numberParam()
  },
  canActivate: [authenticated()],
  providers: [UsersStore]
});
```

### Success criteria

Ariana can be used to build a realistic admin module with:

- route
- page
- child components
- store
- API class
- form
- validation
- basic auth guard

---

## v4 — Rendering modes and advanced delivery

### Goal

Make Ariana suitable for public applications, documentation sites, landing pages, and high-performance delivery.

### Planned features

- SSR
- SSG
- per-route render mode
- island-style partial interactivity
- hydration experiments
- resumability research
- chunk analyzer
- devtools
- performance budgets

### Important note

Resumability is not a v1 feature. It affects compiler, state serialization, event handlers, DI scopes, and chunk delivery. Ariana should be designed so resumability is possible later, but it should not be forced into the first implementation.

---

## Future candidates

- `.ari` single-file component format, optional only
- language server
- template type-checking
- official UI primitives
- animation package
- i18n/RTL package
- testing utilities
- migration experiments from Angular-like code

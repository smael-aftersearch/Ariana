# Ariana Framework

[![CI](https://github.com/smael-aftersearch/Ariana/actions/workflows/ci.yml/badge.svg)](https://github.com/smael-aftersearch/Ariana/actions/workflows/ci.yml)
[![npm core version](https://img.shields.io/npm/v/@ariana-framework/core)](https://www.npmjs.com/package/@ariana-framework/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Ariana** is a TypeScript-first, class-based frontend framework for building structured UI applications with signal-based reactivity, compiler-assisted templates, explicit rendering paths, typed forms, router/query packages, Vite integration, and release gates.

Ariana keeps the disciplined class-based developer experience many Angular developers like, while removing framework layers that are not needed in a new runtime:

- no `NgModule`
- no `standalone: true`
- no Zone.js
- no global dirty checking
- no Virtual DOM
- external HTML/CSS by default
- compiled render functions through the compiler/Vite plugin

In Ariana, every component is independent by design. Because there is no module system, there is no need for a `standalone` flag.

---

## Status

```txt
Ariana 1.2.0-rc.1 (source tree)
Status: Release candidate; validation and publication are separate gates
NPM scope: @ariana-framework
Release line: core runtime, compiler, router, forms, query, rendering, Vite plugin
Publish path: guarded GitHub Actions workflow
```

Ariana 1.2 builds on the 1.1 Performance & Security release with SCSS/Sass styleUrl support, compiler-assisted enter/leave animations, router transitions, and a router outlet demo. The source-tree version is not a claim that the release candidate has been published or validated. See the [1.1 GitHub release](https://github.com/smael-aftersearch/Ariana/releases/tag/v1.1.0-performance-security) and [1.2 validation evidence](docs/releases/1.2.0-rc.1-validation-evidence.md) for release status.

---

## Roadmap & release dashboard

**Current milestone: 1.2.0 release candidate → validated npm `next` → 1.2.0 stable.**  
Evidence snapshot: 2026-11-30, source commit [`2179cf4`](https://github.com/smael-aftersearch/Ariana/commit/2179cf46eb83b84fc4a99b248ba8ba376a3e9d2f). This is a dated snapshot, not a live readiness guarantee. The CI badge above reflects subsequent runs.

| Area | Status |
| --- | --- |
| Core, signals, DI, lifecycle | Implemented; unit and lifecycle checks passed |
| Compiler, templates, Vite | Implemented; compiler checks and Vite fixture passed; packed install blocked |
| Forms and query/cache | Implemented; unit tests passed |
| Router and route transitions | Implemented; production benchmark needs investigation |
| SCSS/Sass and template animations | Implemented; manual browser validation pending |
| Rendering, static pages and islands | Base helpers implemented; production SSR/hydration not established |
| Project starter | Implemented as a starter; version alignment and generated-app verification pending |
| Build and unit tests | [107 passed, 0 failed; build passed](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078) |
| Package installation | Blocked: [prerelease peer dependency conflict](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083078) |
| Performance evidence | Blocked: [framework comparison](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083011); [router benchmark (PR snapshot)](https://github.com/smael-aftersearch/Ariana/actions/runs/46426566778) |
| Documentation website | [Deployment succeeded](https://github.com/smael-aftersearch/Ariana/actions/runs/46428083154) |
| Stable release | Not ready; release gates, manual validation and registry evidence outstanding |

**Next:** fix package install compatibility, restore reproducible benchmarks, verify the starter, run release/security gates and browser validation, then verify the RC on npm `next` before stable promotion.

[Full roadmap](docs/ROADMAP.md) · [Production tracker and task IDs](docs/PRODUCTION_TRACKER.md) · [1.2 version tasks](docs/releases/1.2.0-version-tasks.md) · [Validation evidence](docs/releases/1.2.0-rc.1-validation-evidence.md)

## Documentation

Start here:

- [Ariana 1.2 RC Release Notes](docs/releases/1.2.0-rc.1.md)
- [Ariana 1.2 Stable Promotion Plan](docs/releases/1.2.0-stable-promotion-plan.md)
- [Maintenance Roadmap](docs/ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Ariana 1.1 Release Notes](docs/RELEASE_NOTES_V1_1.md)
- [Ariana 1.1 Release Readiness](docs/RELEASE_READINESS_V1.md)
- [Ariana 1.1 Security Review](docs/SECURITY_REVIEW_V1.md)
- [Ariana 1.1 Release Workflow](docs/RELEASE_WORKFLOW_V1_1.md)
- [Ariana 1.0 Guide](docs/ARIANA_V1_GUIDE.md)
- [Ariana 1.0 Performance Guide](docs/PERFORMANCE_V1.md)
- [Documentation Index](docs/INDEX.md)

The static GitHub Pages landing page lives in:

```txt
site/index.html
```

It is deployed by:

```txt
.github/workflows/pages.yml
```

---

## Packages

```txt
@ariana-framework/core          components, bootstrap, signals, effects, DI, lifecycle cleanup
@ariana-framework/compiler      template parser, diagnostics, formatter, template type checking
@ariana-framework/router        route matching, params, guards, data, providers, lazy routes
@ariana-framework/forms         signal-based controls, groups, arrays, validators, async validators
@ariana-framework/query         query cache, stale state, retry, dedupe, invalidation, mutations
@ariana-framework/rendering     SSR shell helpers, static pages, island manifests, placeholders
@ariana-framework/vite-plugin   templateUrl/styleUrl transform, compilation, diagnostics, typecheck wiring
```

---

## Install

```bash
npm install @ariana-framework/core
```

Optional packages:

```bash
npm install @ariana-framework/router @ariana-framework/forms @ariana-framework/query
npm install @ariana-framework/rendering @ariana-framework/compiler
npm install -D @ariana-framework/vite-plugin
```

---

## Quick start

### 1. Bootstrap an app

```ts
import { bootstrap } from '@ariana-framework/core';
import { AppComponent } from './app.component.js';

bootstrap(AppComponent, '#app');
```

### 2. Create a component

```ts
import { Component, computed, signal } from '@ariana-framework/core';

@Component({
  selector: 'ari-counter-page',
  templateUrl: './counter.page.html',
  styleUrl: './counter.page.css'
})
export class CounterPage {
  readonly count = signal(0);
  readonly step = signal(1);
  readonly double = computed(() => this.count() * 2);

  increment() {
    this.count.update(value => value + this.step());
  }
}
```

### 3. Write the template

```html
<section class="counter-page">
  <h1>Count: {{ count() }}</h1>
  <p>Double: {{ double() }}</p>
  <button (click)="increment()">Increment</button>
</section>
```

### 4. Configure Vite

```ts
import { defineConfig } from 'vite';
import { ariana } from '@ariana-framework/vite-plugin';

export default defineConfig({
  plugins: [
    ariana({
      compileTemplates: true,
      strictTemplates: true,
      typeCheckTemplates: true
    })
  ]
});
```

---

## Template features

Ariana templates support:

- interpolation: `{{ title }}`
- property binding: `[value]="name()"`
- class binding: `[class.active]="selected()"`
- event binding: `(click)="save()"`
- conditionals: `@if (condition()) { ... }`
- loops: `@for (item of items(); track item.id) { ... }`
- `$event` in event bindings
- `$index` inside `@for`
- diagnostics with line and column output
- optional template type checking through the Vite plugin

Ariana 1.1 expects components to use compiler/Vite generated render functions. The core package no longer ships the old runtime template evaluator path.

---

## Forms

Ariana forms are signal-based. Controls expose `value`, `valid`, `errors`, `pending`, `dirty`, and `touched` state.

```ts
import { formControl, formGroup, required } from '@ariana-framework/forms';

const profile = formGroup({
  firstName: formControl('', [required()]),
  lastName: formControl('', [required()])
});

profile.patchValue({ firstName: 'Ariana' });
console.log(profile.valid());
```

Forms include:

- `formControl`
- `formGroup`
- `formArray`
- sync validators
- async validators
- reset, patch, dirty, touched, pending, and error state

---

## Router

```ts
import { createRouter } from '@ariana-framework/router';

const router = createRouter([
  { path: '/', component: HomePage, title: 'Home' },
  { path: '/users/:id', component: UserPage, title: 'User' }
]);

const match = router.match('/users/42');
```

Router features include params, nested routes, route data, route providers, guards, redirect guards, and lazy route helpers.

---

## Query state

```ts
import { createQueryClient } from '@ariana-framework/query';

const queryClient = createQueryClient();
const user = await queryClient.fetch('user:42', loadUser, {
  staleTime: 30000,
  retry: 2
});
```

Query features include cache state, stale time, fetch deduplication, retry, exact invalidation, prefix invalidation, and mutations.

---

## Rendering

`@ariana-framework/rendering` provides helpers for:

- HTML shell output
- static route page generation
- route path to file path mapping
- island manifest and placeholder generation

---

## Examples

Counter example:

```bash
npm run demo:counter
```

Admin panel example:

```bash
npm run demo:admin
npm run build:admin
```

The admin panel is an Ariana implementation inspired by the previous ITSurge Admin Pro static HTML/CSS dashboard. It demonstrates signals, computed values, event bindings, list rendering, modal actions, topbar tools, theme controls, cards, tables, charts, reports, and responsive layout.

---

## Performance

Ariana 1.1 includes performance work for:

- signal notification paths
- lazy computed values
- stable dependency tracking
- keyed list updates
- form array behavior and snapshot correctness

Run the framework comparison benchmark:

```bash
npm run bench:framework
```

Run the core breakdown benchmark:

```bash
npm run bench:ariana-core
```

Performance results are documented in:

```txt
docs/PERFORMANCE_RESULTS_V1.md
```

Ariana should not claim to be faster than every framework in every scenario. The practical target is lower framework overhead for fine-grained UI updates, form-heavy screens, keyed updates, and signal-bound text or attribute updates.

---

## Security and release gates

Focused audit:

```bash
npm run security:audit
```

Full release gate:

```bash
npm run release:gates:v1.2
```

Release-ready dry run:

```bash
npm run release:ready:v1.2
```

Ariana release gates include:

- full package build
- unit tests
- TypeScript typecheck
- static security audit
- stable API docs check
- runtime lifecycle docs check
- compiler diagnostics registry check
- template typecheck docs check
- Vite plugin docs check
- runtime lifecycle smoke test
- Vite plugin options smoke test
- benchmark smoke test
- candidate tarball packing
- tarball inspection
- guarded GitHub Actions npm publish workflow

Real publish is handled by GitHub Actions, not from a local machine.

---

## Repository structure

```txt
packages/core          core runtime, reactivity, DI, component metadata
packages/compiler      template AST parser, diagnostics, template type checking
packages/router        routing package
packages/forms         forms package
packages/query         query/cache package
packages/rendering     rendering and island helpers
packages/vite-plugin   Vite integration
packages/create-ariana project starter CLI (workspace)
examples/counter-app   counter demo application
examples/admin-panel   Ariana admin panel demo
benchmarks/            benchmark suites
docs/                  release, architecture, package, and usage docs
site/                  GitHub Pages documentation landing page
```

---

## Run locally

```bash
npm install
npm run build
npm test
npm run typecheck
npm run security:audit
```

---

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for development checks and pull request expectations, and [SECURITY.md](SECURITY.md) for responsible vulnerability reporting. The [maintenance roadmap](docs/ROADMAP.md) identifies current release, security, and contributor priorities. Do not report sensitive vulnerability details in public issues.

## License

MIT

# Security Policy

## Supported versions

Ariana 1.x is the supported release line for security fixes after the first stable release. The 1.2 source line is a release candidate; it is not a stable support commitment until promoted.

| Version | Supported |
| --- | --- |
| 1.1.x | Yes |
| 1.0.x | Yes |
| < 1.0 | No |

## Reporting a vulnerability

Please report suspected vulnerabilities privately. Do not open a public issue containing exploit details, secrets, proof-of-concept payloads, or production-specific information.

If GitHub private vulnerability reporting is available, use the repository's Security tab to report privately. Otherwise, contact the maintainer through an available private channel and request a secure reporting route before sharing sensitive details. Never include credentials or customer data.

A useful report should include:

- affected package or module,
- affected version or commit,
- steps to reproduce,
- expected impact,
- whether the issue affects runtime, compiler, router, forms, query, rendering, or the Vite plugin.

## Security gate

Before publishing from the Ariana 1.2 release line, run:

```bash
npm run release:ready:v1.2
```

This includes build, unit tests, typecheck, static security audit, API/documentation gates, smoke tests, package creation, tarball inspection, and publish dry run.

For a focused security pass, run:

```bash
npm run security:audit
```

## Security review priorities

- Review compiler output and template binding behavior for unintended code execution or unsafe markup handling.
- Treat raw HTML passed to rendering helpers and custom shells as trusted application input; do not pass untrusted HTML without appropriate sanitization.
- Review escaping and serialization boundaries, dependency changes and packaged artifacts.
- Record confirmed findings and regression coverage, and use the existing release gates before distribution. Static checks are not a substitute for manual review.

## Security boundaries

Ariana is a frontend framework/runtime and does not intentionally store credentials, manage sessions, provide authentication, or process payment data. Applications built on Ariana are responsible for their own authentication, authorization, storage, transport security, server-side validation, and secret management.

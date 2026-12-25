# Capability Runtime Architecture

## Purpose

This document maps the executable TypeScript prototype implementing the proposed AI-agnostic and provider-agnostic architecture. It is an implementation record, not institutional approval of the proposed standard and not a production-readiness claim.

## Dependency direction

```text
Domain / Application
        |
        v
Capability Contract (system-owned)
        |
        v
Capability Resolver + consuming-system authorization
        |
        v
Replaceable Adapter Interface
        |
        +--> Deterministic implementation
        +--> Non-AI implementation
        +--> AI implementation
        +--> Hybrid implementation
```

Only the consuming system decides authorization, consent, purpose, data classification, network permission, and remote-processing permission. Adapter discovery and registration do not grant authority.

## Executable components

| Component | Source | Responsibility |
|---|---|---|
| Capability contracts | `src/architecture/core/contracts.ts` | Typed capability identity, versions, inputs/outputs, execution profile, authorization context, adapter descriptors, and normalized failures |
| Capability resolver | `src/architecture/core/resolver.ts` | Validates the invocation, enforces authorization and consent, negotiates declared features, filters implementations by privacy/network/locality constraints, and selects by system-defined priority |
| Replaceable adapter interface | `CapabilityAdapter<TInput, TOutput>` in the Core contracts | Keeps implementation details behind a stable typed boundary |
| Deterministic fake | `src/architecture/adapters/deterministic-text-summary.ts` | Provides a local, network-free implementation for reproducible tests |
| Architecture boundary tests | `tests/runtime/architecture-boundaries.test.ts` | Rejects external imports and model/vendor/credential identifiers inside the Core source |
| Resolver tests | `tests/runtime/resolver.test.ts` | Verifies offline selection, authorization denial, invalid inputs, version mismatch, remote-processing restrictions, cancellation, immutable registration snapshots, duplicate adapter rejection, and malformed descriptor rejection |
| Adapter conformance tests | `tests/runtime/adapter-conformance.test.ts` | Exercises the shared capability contract suite against deterministic and AI-classified test implementations |

## Resolution rules currently enforced

1. Capability ID and contract version must match exactly.
2. Input must pass the capability-owned validator.
3. The consuming system must authorize the operation and provide a non-empty purpose.
4. Explicit consent is required when the capability definition requires it.
5. Required modalities and boolean features must be declared by the adapter.
6. Offline-only requests reject network-dependent or non-offline implementations.
7. Network access requires explicit authorization.
8. Remote or hybrid execution requires explicit remote-processing authorization.
9. Restricted data is limited to local implementations.
10. A cancelled invocation is rejected before execution and after an adapter returns.
11. Output must satisfy the capability-owned validator.
12. Adapter-specific exceptions are normalized to a stable internal failure.\n13. Capability definitions and adapter descriptors are validated and snapshotted at resolver construction; duplicate capability and adapter identifiers are rejected. Descriptor policy fields cannot be changed by mutating the caller-owned registration object after construction.

No implicit retry, fallback, cross-provider disclosure, circuit breaker, or exactly-once guarantee is implemented.

## AI conformance scope

The AI adapter conformance test currently uses an AI-classified test double that implements the same system-owned port. This verifies that an AI-classified implementation can satisfy the adapter contract without adding model or vendor identifiers to the descriptor or Core. It does not prove that a real AI engine, model, SDK, hosted service, or provider conforms. A real adapter must run the same suite before being considered supported.

## Run locally or in CI

Requires Node.js 20 or newer:

```bash
npm install --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test
```

The GitHub Actions workflow runs the TypeScript checks on the GitHub-hosted Node runtime and the documentation checks in the existing Python job.

## Explicit limitations

- This is a repository-level prototype, not a production service or deployed runtime.
- No production AI, cloud, database, or provider adapter is included.
- Resolver priority is a simple system-owned ordering, not a quality/cost/latency optimizer.
- No automatic fallback, retry policy, circuit breaker, persistent registry, credential retrieval, or secret storage is included.
- Adapter cancellation is cooperative; adapters must honor the supplied AbortSignal.
- The current boundary test scans Core source imports and selected prohibited identifiers; it is not a complete software composition analysis or semantic dependency scanner.
- The AI conformance test uses a test double, not a live model or external service.
- Full JSON Schema instance validation and production deployment security/privacy/accessibility assessment remain separate work.

The proposed standard and ADR remain Proposed until formally approved by the RSL architecture authority.

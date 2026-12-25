# ADR-0001: Provider Independence and Replaceable Adapters

- **Status:** Proposed
- **Date:** 2026-12-25
- **Decision owner:** RSL architecture authority (designation and approval pending)
- **Scope:** PRSL-AI Ecosystem Platform; applicable cross-system provider contracts

## Context

The repository already establishes provider independence as an architectural constraint: external providers are replaceable resources, provider-specific SDKs and credentials belong behind adapters, and external providers must not own system identity, policy, memory, or lifecycle.

Those principles are not yet consolidated into a dedicated standard, machine-readable adapter descriptor, or conformance evidence model.

The ecosystem also requires independent product boundaries, Accessibility and Inclusion with Privacy by Default, optional integrations, and provider-neutral capabilities.

## Options considered

1. **Allow provider APIs in domain/application contracts.** This minimizes initial adapter work but couples capability meaning, data models, and lifecycle to vendors.
2. **Use provider-neutral ports with replaceable adapters.** This adds an explicit boundary and descriptor but keeps provider details localized and makes replacement reviewable.
3. **Adopt one preferred cloud/provider as the shared foundation.** This may simplify initial deployment but creates a universal dependency and conflicts with the established provider-independence constraint.

## Decision

**Proposed:** adopt provider-neutral capability contracts owned by the consuming system, with provider-specific implementations isolated behind replaceable adapters.

The proposed requirements and descriptor are defined in [RSL Provider Independence Standard](../../standards/provider-independence-standard.md) and [Provider Adapter Contract Schema](../../standards/provider-adapter-contract.schema.json).

No cloud, hosting provider, database, AI provider, language, runtime, or deployment topology is selected by this ADR.

## Consequences

### Positive

- Provider SDKs and proprietary types remain isolated.
- Capabilities remain owned by the system that defines them.
- Provider replacement can be evaluated against a stable contract.
- Data portability, privacy, consent, and exit requirements become reviewable.
- Basic operation is not coupled to an external provider by default.

### Negative / trade-offs

- Adapters and contracts require design and maintenance.
- Provider-specific features may need translation or may remain unavailable through the neutral contract.
- Replacement requires migration and compatibility tests; an adapter boundary does not guarantee zero-cost portability.
- Runtime enforcement and automated conformance tooling remain separate implementation work.

## Impact review

- **Accessibility and inclusion:** provider setup, failures, and replacement must not create avoidable barriers.
- **Privacy and data:** data minimization, explicit consent, opaque credential references, export, and deletion are required.
- **Security and authorization:** provider connectivity and adapter registration do not grant permission; the consuming system retains authorization authority.
- **Provider independence:** provider-specific dependencies are confined to adapters.
- **Compatibility and migration:** descriptors and contracts are versioned; breaking changes require migration guidance.

## Implementation and validation

- Publish the proposed standard and JSON Schema.
- Validate descriptor structure in repository CI.
- Add tests that protect the standard's core invariants and schema shape.
- In a later implementation phase, add full JSON Schema instance validation, dependency-boundary scanning, adapter contract tests, and provider replacement tests.
- Do not claim runtime conformance until those tests execute against an implementation.

## Related decisions

- [Platform Boundaries](../../architecture/platform-boundaries.md)
- [Dependency and Ownership Rules](../../architecture/dependency-rules.md)
- [Integration Contracts](../../integration/integration-contracts.md)

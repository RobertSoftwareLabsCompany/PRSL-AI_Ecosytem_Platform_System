# RSL Provider Independence Standard

- **Record:** RSL-STD-PI-001
- **Status:** Proposed — requires approval by the RSL architecture authority
- **Document class:** Standard
- **Version:** 1.0.0
- **Scope:** PRSL-AI Ecosystem Platform and systems that explicitly adopt its provider-integration contracts
- **Effective date:** Pending approval
- **Approval reference:** None — proposal only
- **Review date:** Pending approval

## 1. Purpose

This standard defines how platform capabilities remain independent from cloud, infrastructure, storage, identity, messaging, analytics, AI, and other external providers.

The governing principle is:

**Own the architecture. Control the data. Replace the providers.**

A provider is an implementation resource. It is not the owner of a system's identity, capabilities, policy, personal state, memory, continuity, or lifecycle.

This standard supports the constitutional invariant **Accessibility and Inclusion with Privacy by Default** and the principle **Human First. Privacy By Default. Technology Adapters.**

This document is Proposed. Its requirements are not institutionally normative until explicitly approved.

## 2. Scope and boundaries

This standard applies to:

- Platform-owned capabilities that integrate with external services.
- Provider adapters and their descriptors.
- Provider selection, configuration, credential references, and network access.
- Data exchange, portability, migration, and provider exit.
- Conformance evidence for provider-independent architecture.

It does not select a cloud vendor, hosting topology, database, programming language, deployment model, or AI provider.

It does not define or implement a production runtime, adapter registry, secret vault, identity provider, policy engine, deployment pipeline, or provider failover service.

Independent products retain their own identity, state, runtime, policy, and lifecycle. iRiel AI remains an independent Personal Intelligence Environment; its internal orchestration and personal state are not transferred to the Platform. Basic iRiel functionality must not require an external provider, account, or network connection.

## 3. Terms

- **Capability:** A system-owned function expressed independently of a provider.
- **Provider:** An external service, vendor, cloud, model host, or infrastructure resource used to implement or support a capability.
- **Provider adapter:** A replaceable boundary translating a system-owned contract to a provider-specific API or protocol.
- **Port:** A provider-neutral interface owned by the consuming system.
- **Provider descriptor:** Machine-readable metadata describing an adapter implementation; it is not an authorization grant.
- **Provider lock-in:** A condition in which replacing a provider requires surrendering system identity, essential data, policy authority, or unreasonable portions of the system's architecture.

## 4. Architectural requirements

The following requirements are proposed for approval.

### 4.1 Capability ownership

1. A capability MUST be defined and owned by the system that provides it, not by the external provider used to implement it.
2. Domain and application contracts MUST describe system capabilities and outcomes, not expose a provider's SDK types, identifiers, error classes, or proprietary resource models as their public contract.
3. Provider-specific translation MUST remain inside an adapter or equivalent bounded integration layer.
4. A provider adapter MUST NOT acquire authority over the consuming system's identity, policy, authorization decisions, personal memory, continuity, or lifecycle.
5. Shared platform contracts MUST NOT import product-specific implementation details.

### 4.2 Dependency isolation

1. Provider SDKs and proprietary APIs MUST be confined to adapter implementation boundaries.
2. Domain logic and application services MUST depend on provider-neutral ports or contracts.
3. Provider selection MUST occur at an explicit composition/configuration boundary; domain logic MUST NOT select vendors.
4. A provider-specific implementation MUST be replaceable without changing the meaning of the capability contract.
5. A system MUST NOT make one provider, cloud, account, or external service a universal prerequisite unless an explicitly approved product requirement establishes that dependency.
6. Optional integrations MUST remain optional in the absence of an explicit, approved requirement.

### 4.3 Identity, authorization, and consent

1. The consuming system or its explicitly designated authority MUST make authorization decisions.
2. Discovery, registration, connectivity, credential availability, and contract compatibility MUST NOT grant permission.
3. Installing or enabling an adapter MUST NOT itself authorize data disclosure.
4. User consent and purpose limitation MUST be enforced independently of provider connectivity.
5. Provider credentials MUST be represented by opaque secret references or an approved credential mechanism. Secret values MUST NOT be stored in adapter descriptors, source control, logs, or ordinary configuration files.
6. Provider adapters MUST NOT silently broaden permissions or substitute another identity.

### 4.4 Data control and portability

1. The system owning the data MUST retain control over access, retention, export, deletion, and disclosure policy.
2. Data sent to a provider MUST be limited to the minimum fields and operations required for the documented purpose.
3. Data contracts SHOULD use documented, provider-neutral formats where practical.
4. Each integration handling persistent or material user/system data MUST document export capability, supported formats, import or migration path, retention/deletion behavior, and a provider-exit procedure.
5. A provider MUST NOT be the sole source of truth for system identity, authorization policy, or continuity.
6. If a provider cannot support full export, the limitation and its user/system impact MUST be documented before adoption.

### 4.5 Network and runtime independence

1. Network access MUST be explicit and limited to the destinations and operations required by the integration.
2. A capability that can operate locally or without a provider SHOULD continue to provide its basic supported behavior when the provider is unavailable.
3. Provider failure MUST produce a declared failure or degraded state; it MUST NOT silently redirect private data to another provider.
4. Automatic provider fallback MAY be used only when the fallback policy is explicitly configured, authorized for the same data and purpose, observable, and compatible with the user's consent.
5. Network requirements, offline behavior, timeout, retry, cancellation, and resource limits MUST be documented for each adapter that performs remote operations.

### 4.6 Failure and lifecycle

1. Adapter failures MUST be translated into stable, provider-neutral error categories at the system boundary.
2. Retries MUST be bounded and MUST NOT duplicate non-idempotent operations without an explicit idempotency strategy.
3. Adapter activation, readiness, degradation, shutdown, replacement, and deprecation MUST have defined lifecycle behavior.
4. Removing or replacing an adapter MUST NOT delete system-owned data or invalidate the system's identity.
5. A provider outage MUST NOT be represented as loss of the consuming system's identity or ownership.

### 4.7 Accessibility, inclusion, and human control

1. Provider selection and failure MUST NOT create avoidable accessibility barriers in the consuming experience.
2. User-facing provider configuration MUST explain material data disclosure, account, network, retention, and cost implications in accessible language.
3. A provider integration MUST NOT be required for basic access to a product unless that dependency is an explicit, approved product requirement.
4. Human control, user choice, and privacy defaults MUST take precedence over provider convenience.

## 5. Provider adapter contract

Every adapter intended for shared or reusable use MUST have a versioned descriptor conforming to [Provider Adapter Contract Schema](provider-adapter-contract.schema.json).

The descriptor records:

- Stable adapter and capability identifiers.
- Contract version and lifecycle status.
- Provider identity, confined to adapter metadata.
- Supported operations.
- Data categories, purpose, and retention behavior.
- Authorization authority and consent requirements.
- Credential mode and opaque secret references only.
- Network requirement and offline behavior.
- Data export/import support and provider-exit procedure.
- Failure behavior and owning system.

The descriptor is descriptive metadata. It does not authenticate a provider, authorize an operation, prove a deployment, or replace runtime policy enforcement.

## 6. Required engineering pattern

The intended dependency direction is:

`Application / Domain -> Provider-neutral Port -> Provider Adapter -> External Provider`

The reverse dependency is prohibited: domain logic must not depend on provider-specific SDKs or implementation details.

A provider-neutral port is owned by the consuming system. An adapter implements that port. The adapter is replaceable without changing the capability's meaning or transferring ownership.

No particular interface language or deployment topology is mandated by this standard.

## 7. Conformance profile

A conformance assessment MUST identify the exact standard version, system, adapter, environment, reviewer, date, test method, result, and evidence.

The minimum review includes:

1. **Dependency review:** verify provider SDKs and proprietary types are confined to adapters.
2. **Contract review:** validate the adapter descriptor against the versioned JSON Schema.
3. **Authorization review:** verify discovery and connectivity do not grant access and authorization remains with the consuming system.
4. **Privacy review:** verify purpose limitation, data minimization, consent, credential references, and log redaction.
5. **Portability review:** demonstrate or document export, import/migration, deletion, and exit limitations.
6. **Failure review:** test provider unavailability, bounded retry, cancellation, offline behavior, and no unauthorized fallback.
7. **Replacement review:** demonstrate that an adapter can be replaced without changing the provider-neutral capability contract.
8. **Accessibility review:** assess user-facing setup, consent, error, and recovery flows.

A schema-valid descriptor alone does not establish conformance. A documentation CI pass does not establish runtime behavior.

## 8. Required evidence

For each adopted provider integration, retain:

- Provider-neutral capability contract and version.
- Adapter descriptor and schema-validation result.
- Dependency inventory identifying provider-specific packages.
- Data-flow and trust-boundary description.
- Authorization, consent, and secret-handling evidence.
- Network destination and permission requirements.
- Export, migration, deletion, and exit instructions.
- Failure and replacement test results.
- Accessibility and inclusion review where user-facing.

## 9. Exceptions and change control

An exception MUST identify the requirement, affected system, business/technical necessity, data and security impact, accessibility impact, compensating controls, owner, expiry/review date, and approving authority.

No exception may override the constitutional invariant **Accessibility and Inclusion with Privacy by Default** or transfer ownership of system identity and policy to a provider.

Changes to this standard, provider-neutral contracts, or shared adapter schemas require compatibility, security, privacy, accessibility, and migration review. Changes affecting confirmed architecture require an ADR.

## 10. Current implementation status

This proposal defines requirements and a machine-readable adapter descriptor. It does not claim that provider adapters, a runtime resolver, provider failover, credential vault, portability service, or automated runtime conformance suite have been implemented.

The repository's current automated documentation workflow can validate the schema's basic structure and tests can inspect the standard artifacts. Runtime dependency scanning, instance validation against the full JSON Schema, adapter contract tests, and deployed provider-replacement tests remain implementation work.

## 11. Related records

- [Platform Boundaries](../architecture/platform-boundaries.md)
- [Dependency and Ownership Rules](../architecture/dependency-rules.md)
- [Integration Contracts](../integration/integration-contracts.md)
- [Security Boundaries](../security/security-boundaries.md)
- [Architecture Decision Records](../governance/architecture-decision-records.md)
- [Provider Independence Decision](../governance/decisions/ADR-0001-provider-independence.md)
- [Standards index](README.md)

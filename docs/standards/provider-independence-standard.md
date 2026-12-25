# RSL AI-Agnostic and Provider-Agnostic Architecture Standard

- **Record:** RSL-STD-AI-PI-001
- **Status:** Proposed — requires approval by the RSL architecture authority
- **Document class:** Standard
- **Version:** 1.1.0
- **Supersedes:** RSL-STD-PI-001 version 1.0.0 (proposal)
- **Scope:** Robert Software Labs systems and products that explicitly adopt this standard, including the PRSL-AI Ecosystem Platform
- **Effective date:** Pending approval
- **Approval reference:** None — proposal only
- **Review date:** Pending approval

## 1. Executive summary

Robert Software Labs, Inc. is both **AI-Agnostic** and **Provider-Agnostic**.

This standard requires systems to be designed around system-owned functional capabilities and stable domain contracts, not around a particular artificial-intelligence technique, model, model family, model vendor, cloud, infrastructure provider, or proprietary SDK.

The architecture separates four concerns:

1. **Capability:** what the system needs to accomplish, expressed in domain language.
2. **Implementation:** how that capability is fulfilled — by deterministic software, a non-AI algorithm, an AI technique, a local model, a remote model, or a hybrid composition.
3. **Adapter:** the replaceable translation and execution boundary for a concrete implementation.
4. **Provider/resource:** the external or local resource used by an implementation, if any.

The core owns capability meaning, policy, orchestration, state, memory, identity, authorization, and transaction semantics. It does not own or depend on model names, model architectures, vendor SDKs, proprietary payloads, or provider-specific runtime behavior.

**Governing principle: Own the capabilities. Control the data. Replace the intelligence implementations and providers.**

This standard supports the constitutional invariant **Accessibility and Inclusion with Privacy by Default** and the principle **Human First. Privacy By Default. Technology Adapters.**

This document is Proposed. Its requirements are not institutionally normative until explicitly approved.

## 2. Scope and boundaries

This standard applies to:

- Domain and application capabilities that may use AI or non-AI implementations.
- Model-, runtime-, and technique-independent capability contracts.
- AI implementation resolution, selection, execution, and adapter boundaries.
- Provider adapters for AI, cloud, infrastructure, storage, identity, messaging, analytics, and other external services.
- Local/on-device, remote, hosted, hybrid, and deterministic implementations.
- Normalized request/response contracts, error mapping, observability, and optional execution metadata.
- Privacy, authorization, portability, failure handling, testing, and conformance evidence.

It does not select an AI paradigm, model family, model vendor, cloud vendor, hosting topology, database, programming language, deployment model, or runtime.

It does not claim to implement a production capability resolver, model router, adapter registry, circuit breaker, fallback service, credential vault, or provider failover system.

Independent products retain their own identity, state, runtime, policy, and lifecycle. iRiel AI remains an independent Personal Intelligence Environment. Its capabilities belong to iRiel; model names and provider choices remain replaceable implementation details. Basic iRiel functionality must not require an external provider, account, or network connection.

## 3. Normative language and terms

The terms **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** express requirements within this proposal. They become normative only after institutional approval.

- **Capability:** A system-owned functional outcome or operation, independent of the technique used to implement it.
- **AI-agnostic:** Independent of a specific AI technique, model, model family, model architecture, inference engine, or AI runtime.
- **Provider-agnostic:** Independent of a specific vendor, cloud, service, infrastructure, SDK, or external platform.
- **Implementation:** A concrete strategy fulfilling a capability. It may be deterministic, non-AI, AI-based, or hybrid.
- **Intelligence implementation:** An implementation using one or more AI techniques or models.
- **Port:** A provider- and implementation-neutral interface owned by the consuming system.
- **Adapter:** A replaceable boundary translating a system-owned contract to an implementation- or provider-specific protocol.
- **Capability resolver:** A system-owned component that selects an eligible implementation for a capability under explicit policy. This is a logical responsibility, not a claim that a resolver is implemented.
- **Execution profile:** A normalized set of functional and operational constraints for one capability invocation.
- **Provider:** An external vendor, service, cloud, or infrastructure resource used by an implementation.
- **Provider lock-in:** A condition in which replacing a provider requires surrendering system identity, essential data, policy authority, or unreasonable portions of the system architecture.
- **Model lock-in:** A condition in which capability meaning, application behavior, or core contracts depend on a specific model or model-specific behavior.

## 4. Core architectural principles

### 4.1 Capability-first design

1. The system MUST express requirements as semantic capabilities and domain outcomes, not commercial model names or provider products.
2. Core contracts MUST use stable capability-oriented language such as summarization, intent classification, entity extraction, semantic search, translation, transcription, structured generation, or reasoning assistance when those capabilities are required.
3. These examples are not a mandatory universal API. Capability contracts MUST be defined at the appropriate domain boundary and MUST NOT force unrelated capabilities into one generic chat/completion interface.
4. Capability identifiers, interface names, classes, internal variables, and domain DTOs MUST NOT contain model names, model-family labels, provider brands, vendor namespaces, or proprietary SDK types.
5. A capability MUST remain meaningful if its implementation changes from AI to non-AI, from one AI technique to another, or from local to remote execution, where the functional contract permits it.
6. A system MUST NOT assume that AI is necessary when a deterministic or non-AI implementation satisfies the requirement more safely, accessibly, privately, or efficiently.

### 4.2 AI independence

1. The core MUST NOT depend on a specific model, model family, model architecture, inference engine, tokenizer, embedding format, prompt template, or AI runtime.
2. Model-specific configuration and identifiers MUST remain inside the implementation adapter or its private configuration boundary.
3. Model-specific prompt syntax, tool-call formats, structured-output mechanisms, safety payloads, and streaming events MUST be translated at the adapter boundary.
4. The core MUST express functional constraints in normalized, capability-relevant terms. It MUST NOT expose proprietary hyperparameters as its public contract.
5. Normalized controls such as creativity, output length, latency preference, determinism, or resource budget MAY be used only where their semantics are documented for the capability. Adapters MUST document unsupported controls and MUST NOT pretend that different implementations interpret them identically.
6. The core MUST NOT assume that every implementation supports the same modalities, context capacity, streaming behavior, tool invocation, structured output, token accounting, or cancellation semantics.
7. Capability negotiation MUST identify supported features before execution. Unsupported requirements MUST produce a clear normalized result rather than being silently ignored.
8. AI-specific provenance, model identity, and raw implementation metadata MAY be retained in a restricted observability boundary when necessary for audit, debugging, or reproducibility. Such metadata MUST NOT become a dependency of domain logic or public capability contracts.

### 4.3 Provider independence

1. Domain and application services MUST depend only on system-owned ports and contracts.
2. Provider SDKs, proprietary APIs, authentication formats, payloads, headers, error classes, and resource models MUST remain inside adapters.
3. Provider-specific configuration and environment variables MUST be read only by adapter/composition boundaries, not by domain logic.
4. Provider selection MUST occur at an explicit composition or resolution boundary.
5. Provider replacement MUST NOT require changing the meaning or public shape of a provider-neutral capability contract.
6. A provider MUST NOT acquire authority over system identity, authorization, policy, personal memory, continuity, or lifecycle.
7. A system MUST NOT make a specific external provider a universal prerequisite unless an explicitly approved product requirement establishes that dependency.
8. Optional integrations MUST remain optional in the absence of an explicit approved requirement.

### 4.4 Replaceability and dependency direction

The required logical dependency direction is:

`Domain / Application -> Capability Port -> Resolver / Composition Boundary -> Replaceable Adapter -> Implementation / Provider`

The resolver and adapter may be composed differently by a product. The invariant is that domain and application contracts do not depend on concrete implementations.

1. A new compatible implementation SHOULD be addable by registering or configuring an adapter without modifying established domain contracts.
2. Adapter-specific changes MUST remain additive where the capability contract is unchanged.
3. A capability contract MAY evolve when its domain meaning changes; this is a contract change, not an adapter-only change, and MUST follow versioning and migration rules.
4. An adapter boundary MUST NOT be represented as a guarantee of zero-cost or behaviorally identical replacement. Compatibility, quality, latency, cost, and migration differences MUST be measured and documented.
5. Dependency injection MAY be used to bind ports to implementations. Configuration MUST NOT bypass authorization, consent, privacy, or policy enforcement.

## 5. Capability and execution contracts

### 5.1 Capability port

Each capability port MUST define, as applicable:

- Stable capability identifier and contract version.
- Domain-specific input and output types.
- Required functional outcome and quality constraints.
- Supported modalities and data classifications.
- Optional execution constraints, such as latency, determinism, resource budget, or offline availability.
- Cancellation and timeout semantics.
- Structured-output requirements and an implementation-neutral schema.
- Authorization, consent, purpose, and data-handling requirements.
- Normalized failure categories.
- Compatibility and capability-negotiation rules.

A capability port MUST NOT require model-specific message roles, proprietary prompt formats, vendor request objects, or SDK types unless those are strictly confined to an adapter-private contract.

### 5.2 Normalized execution profile

A normalized execution profile MAY express:

- Output-size bounds or a capability-specific equivalent.
- Creativity or variation preference, where meaningful.
- Latency and resource preferences.
- Determinism or repeatability expectations.
- Structured-output schema and validation requirements.
- Stop conditions and cancellation.
- Streaming preference, where supported.
- Modality and context constraints.

A normalized field is a semantic request, not a promise that every implementation can fulfill it exactly. The resolver MUST compare required constraints with declared adapter capabilities. It MUST reject or explicitly negotiate unsupported requirements; silent semantic downgrades are prohibited.

### 5.3 Normalized results and metadata

A capability result MUST contain the capability-defined output and a normalized execution outcome.

Optional metadata MAY include:

- Completion or termination category.
- Duration and timing measurements.
- Resource consumption where measurable.
- Token counts where the implementation exposes meaningful token accounting.
- Structured-output validation status.
- A restricted implementation-provenance reference.

Metadata MUST distinguish unavailable, estimated, and measured values. Token counts, tokenization, cost units, and quality scores MUST NOT be treated as universally comparable across implementations.

Raw provider payloads and model-specific response objects MUST NOT escape the adapter boundary.

### 5.4 Errors and cancellation

Adapters MUST translate implementation-specific failures into a stable internal error taxonomy, including where applicable:

- Implementation unavailable.
- Capability unsupported.
- Required context or input limit exceeded.
- Rate or resource limit exceeded.
- Authentication or authorization failure.
- Invalid or unsafe output.
- Transport failure.
- Timeout or cancellation.
- Provider or runtime internal failure.

Names such as `ProviderUnavailableException` or `ContextWindowExceededException` MAY be used as internal examples, but the taxonomy MUST not encode a vendor's proprietary exception hierarchy.

The adapter MUST preserve safe diagnostic context without leaking credentials, private prompts, sensitive payloads, or provider internals to unauthorized callers. Non-idempotent operations MUST NOT be retried without an explicit idempotency strategy.

## 6. Adapter responsibilities

An adapter is responsible for:

1. Translating normalized inputs into the concrete implementation's required representation.
2. Managing implementation-specific serialization, SDK/API protocols, transport, and authentication.
3. Applying approved data minimization and request transformations.
4. Negotiating or verifying supported features.
5. Parsing and validating returned data against the capability contract.
6. Normalizing outputs, completion states, metrics, and errors.
7. Enforcing timeout, cancellation, resource, and streaming boundaries.
8. Preventing raw implementation-specific payloads from escaping.
9. Exposing declared capabilities and limitations to the resolver.
10. Providing versioned conformance evidence and lifecycle metadata.

Adapters MUST NOT independently broaden permissions, change the purpose of processing, or disclose data to another implementation.

## 7. Resolution, routing, fallback, and resilience

### 7.1 Capability resolution

A capability resolver MAY select among deterministic, non-AI, local AI, remote AI, or hybrid implementations.

Selection policy MUST be system-owned and MUST consider, where relevant:

- Capability compatibility and declared feature support.
- Authorization, user consent, data classification, and purpose limitation.
- Privacy, locality, retention, and network constraints.
- Accessibility and inclusion requirements.
- Availability, latency, resource limits, and cost constraints.
- User preferences and explicit product policy.

The resolver MUST NOT select an implementation solely because it is available or cheaper if it violates the capability contract, privacy policy, consent, or quality constraints.

### 7.2 Fallback and circuit breaking

Fallback MAY be supported, but it is not universally safe or semantically equivalent.

1. Fallback MUST be explicitly configured and authorized for the same data, purpose, and processing constraints.
2. The fallback implementation MUST satisfy the capability's required contract and constraints.
3. Cross-provider or cross-region data disclosure MUST NOT occur silently.
4. A retry or fallback MUST account for idempotency, duplicate side effects, cancellation, and transaction state.
5. The system MUST NOT claim exactly-once inference or identical outputs unless the underlying operation and evidence actually guarantee those properties.
6. Circuit breakers MAY be implemented at the adapter/resolution boundary and MUST expose normalized health states.
7. A degraded or substituted implementation SHOULD be observable to authorized diagnostics; user-facing disclosure MUST follow product policy and accessibility requirements.

### 7.3 Cost, latency, and quality arbitration

Routing MAY optimize cost, latency, resource usage, or measured quality only within the constraints of the capability contract and system policy.

Benchmarks MUST document the dataset, task, environment, date, methodology, and limitations. Performance, quality, and cost measurements from different implementations MUST NOT be presented as directly comparable without a defined measurement method.

## 8. Privacy, security, and human control

1. The consuming system MUST retain authority over identity, authorization, consent, data access, retention, export, deletion, and disclosure.
2. Discovery, registration, connectivity, model availability, and adapter activation MUST NOT grant authorization.
3. Data sent to an implementation MUST be limited to the minimum required for the documented purpose.
4. Credentials MUST be represented by opaque secret references or an approved credential mechanism. Secret values MUST NOT be stored in descriptors, source control, logs, or ordinary configuration files.
5. Network access MUST be explicit and restricted to approved destinations and operations.
6. Local execution MUST NOT be described as private or secure solely because it is local; storage, runtime isolation, telemetry, model acquisition, and update channels require separate controls.
7. Remote execution MUST disclose material data processing and retention implications through accessible user-facing controls where user consent is required.
8. Basic product functionality MUST NOT require AI, a model download, an external provider, an account, or network access unless an explicit approved product requirement establishes that dependency.
9. Provider or model failure MUST NOT be represented as loss of system identity, user ownership, or personal continuity.

## 9. Portability and lifecycle

Each integration handling persistent or material user/system data MUST document export, supported formats, import or migration, retention/deletion, and provider-exit procedures.

Replacing a model or provider MUST NOT invalidate system-owned identity, state, memory, or data. The system MUST document behavior and compatibility differences that cannot be preserved across implementations.

Adapter lifecycle MUST define activation, readiness, degraded state, shutdown, replacement, deprecation, and retirement. Removing an adapter MUST NOT delete system-owned data.

## 10. Testability and conformance

Conformance MUST be assessed against an exact standard version, system, capability, adapter, environment, reviewer, date, method, result, and evidence.

The minimum assessment includes:

1. **Core dependency scan:** prove that domain/application packages do not import provider SDKs, model SDKs, proprietary request/response types, or provider-specific configuration.
2. **Naming scan:** identify model names, vendor namespaces, and proprietary identifiers in core contracts, classes, and internal configuration.
3. **Capability contract tests:** run the same capability contract suite against deterministic fakes and each supported adapter.
4. **Feature negotiation tests:** verify unsupported modalities, structured output, streaming, cancellation, and execution constraints are rejected or negotiated explicitly.
5. **Normalization tests:** verify output, errors, termination states, and metadata are normalized.
6. **Failure tests:** verify timeouts, rate limits, unavailable implementations, cancellation, bounded retries, and safe fallback.
7. **Privacy tests:** verify consent, data minimization, credential isolation, egress restrictions, and no unauthorized fallback.
8. **Replacement tests:** replace the implementation and provider without changing core contracts or domain logic.
9. **Portability tests:** demonstrate export, import/migration, deletion, and documented exit behavior.
10. **Accessibility review:** assess setup, consent, status, errors, and recovery flows.

The core MUST be testable with deterministic fakes or in-memory implementations without network access, provider credentials, or paid inference calls.

Comparative regression tests MAY execute multiple adapters against a controlled test corpus. Results MUST be reported as measurements, not as a guarantee of semantic equivalence.

A schema-valid descriptor or documentation CI pass alone does not establish runtime conformance.

## 11. Required evidence and exceptions

For each adopted capability and adapter, retain:

- Capability contract and version.
- Declared implementation features and limitations.
- Adapter descriptor and schema-validation result.
- Dependency inventory and core boundary scan.
- Data-flow, trust-boundary, and egress description.
- Authorization, consent, and secret-handling evidence.
- Normalization, error, cancellation, and feature-negotiation tests.
- Export, migration, deletion, and exit instructions where applicable.
- Replacement, fallback, and comparative test results.
- Accessibility and inclusion review where user-facing.

An exception MUST identify the requirement, affected system, necessity, AI/model/provider dependency introduced, data/security/accessibility impact, compensating controls, owner, expiry/review date, and approving authority.

No exception may override **Accessibility and Inclusion with Privacy by Default**, transfer system identity or policy ownership to an implementation/provider, or make model/provider identity a core domain dependency.

## 12. Current implementation status

The repository now contains an executable TypeScript prototype with system-owned capability contracts, a policy-aware resolver, replaceable adapter interfaces, a deterministic offline adapter, automated architecture-boundary tests, resolver policy tests, and a reusable adapter conformance suite. The AI conformance suite currently runs against an AI-classified test double; it does not validate a live AI model, inference engine, or external provider.

The implementation and its explicit limits are mapped in [Capability Runtime Architecture](../architecture/capability-runtime.md). CI type-checks and executes the runtime tests alongside documentation validation. This prototype does not claim production readiness, deployed AI/provider integrations, circuit breakers, automatic fallback, a credential vault, a portability service, live implementation replacement, or deployment-level security/privacy/accessibility conformance.

Full JSON Schema instance validation, production adapters, real AI/provider integration tests, comparative evaluation, and live replacement evidence remain open.

## 13. Related records

- [Provider Adapter Contract Schema](provider-adapter-contract.schema.json)
- [Platform Boundaries](../architecture/platform-boundaries.md)
- [Dependency and Ownership Rules](../architecture/dependency-rules.md)
- [Integration Contracts](../integration/integration-contracts.md)
- [Security Boundaries](../security/security-boundaries.md)
- [Architecture Decision Records](../governance/architecture-decision-records.md)
- [AI and Provider Independence Decision](../governance/decisions/ADR-0001-provider-independence.md)
- [Standards index](README.md)

# PRSL-AI Ecosystem Platform — Architecture-Level Threat Assessment

- **Record:** SEC-TM-PLATFORM-001
- **Version:** 1.0.0
- **Status:** Architecture assessment complete; deployment-specific verification open
- **Assessment type:** Architecture-level threat assessment based on documented ecosystem boundaries and supplied architecture context
- **Assessment date:** 2026-12-25
- **Assessor scope:** Documentation and architecture context; no deployed environment was accessed

## 1. Executive determination

The architecture-level threat assessment is complete for the documented PRSL-AI Ecosystem boundaries. It identifies assets, trust boundaries, threat actors, attack surfaces, threat scenarios, required controls, and verification criteria.

This is not a penetration test, source-code audit, production deployment review, security certification, or confirmation that controls are implemented. No deployment topology, production data-flow telemetry, cloud configuration, runtime policy engine, incident-response staffing, or product release artifact was available in the inspected platform repository.

**Assessment conclusion:** the architecture contains explicit security invariants that can be converted into testable requirements. The highest-priority design risks concern unauthorized capability invocation, confused-deputy behavior, cross-system data disclosure, credential/key exposure, untrusted provider content, registry/supply-chain integrity, and loss of user control over identity or personal state.

No claim is made that any listed threat has been exploited or that a vulnerability has been discovered.

## 2. System context and ownership

| Entity | Security responsibility in this assessment |
|---|---|
| Robert Software Labs (RSL) | Institutional governance and engineering authority; named operational security owner not confirmed |
| PRSL-AI Ecosystem Platform | Platform contracts, shared foundations, interoperability boundaries, and platform-level controls |
| Agent PRSL-AI — Powered by Robert Software Labs | Independent agent boundary; not a universal identity or authorization authority |
| iRiel AI — System Software & Personal Intelligence Environment | Independent product boundary retaining identity, runtime, state, memory, policies, and lifecycle |
| iApps and i.F.Ms | iRiel-owned application and foundation-model domains |
| External providers | Optional replaceable resources reached only through explicit adapters/contracts and authorization |

The platform repository is an architecture/documentation source. It does not establish a production runtime or a deployed service topology.

## 3. Assets and security objectives

| Asset ID | Asset | Security objectives |
|---|---|---|
| A-01 | Human identity and account/session credentials | Confidentiality, integrity, user control, recoverability |
| A-02 | Authentication factors, passkeys, recovery material, tokens | Confidentiality, integrity, revocability |
| A-03 | Credential-vault material under iVaultManagement | Isolation from identity management; confidentiality and integrity |
| A-04 | Personal memories and interaction context under iMemory | User control, minimization, integrity, deletion/retention policy |
| A-05 | Capability descriptors, contracts, domain records | Integrity, provenance, correct ownership and version |
| A-06 | Authorization policies and capability grants | Integrity, scope binding, revocation, fail-closed behavior |
| A-07 | Provider credentials and integration payloads | Confidentiality, least privilege, purpose limitation |
| A-08 | Source code, build artifacts, and release provenance | Integrity, provenance, controlled publication |
| A-09 | Audit/security events | Integrity, privacy minimization, access control |
| A-10 | Service availability and resource budgets | Availability, isolation, abuse resistance |

## 4. Trust boundaries

| Boundary ID | From → To | Data/authority crossing | Required boundary rule |
|---|---|---|---|
| TB-01 | Human → user-facing system | Intent, consent, identity/session input | Accessible interaction; no account prerequisite for ordinary basic functionality; explicit consent for protected operations |
| TB-02 | Platform component → platform component | Capability request, descriptor, policy result | Authenticate the caller where required; validate contract; least privilege; default deny |
| TB-03 | Platform ↔ Agent PRSL-AI | Authorized contract request/response | Agent identity is not universal authority; scope and purpose are explicit |
| TB-04 | Platform ↔ iRiel AI | Applicable shared contract and authorized data | Product identity, personal state, memory, and policy remain iRiel-owned |
| TB-05 | Adapter ↔ external provider | Provider request, response, metadata, credentials | Optional integration; provider output is untrusted; minimize fields; explicit authorization |
| TB-06 | iRiel identity management ↔ credential vault | Identity proof versus credential items | Keep iauth.management separate from iVaultManagement; do not expose vault internals through identity APIs |
| TB-07 | iRiel ↔ local/personal storage | Memory, files, preferences, history, encrypted vault items | User control, data minimization, encryption/key lifecycle where applicable; no silent provider transfer |
| TB-08 | Discovery/registry → policy enforcement | Domain/capability metadata | Discovery is not authorization; validate provenance and independently evaluate policy |
| TB-09 | Source/build environment → published artifact | Source, dependencies, workflow outputs, release metadata | Review provenance, pin dependencies, protect secrets, verify artifacts |
| TB-10 | Security event producer → audit store | Security event metadata | Minimize personal data and secrets; protect integrity and access |

These are logical boundaries from architecture context, not evidence of deployed network segments or actual data transfers.

## 5. Threat actors and capabilities

- **Unauthenticated remote actor:** probes public interfaces, repository artifacts, and exposed endpoints.
- **Authenticated low-privilege user:** attempts cross-scope access or privilege escalation.
- **Malicious or compromised integration provider:** returns manipulated content, requests excessive data, or misuses credentials.
- **Compromised adapter or dependency:** attempts to cross its assigned capability/data boundary.
- **Malicious contributor or supply-chain actor:** introduces vulnerable code, poisoned metadata, or tampered artifacts.
- **Insider or over-privileged operator:** accesses data or changes policy beyond assigned duties.
- **Automated abuse client:** causes resource exhaustion, replay, or repeated side effects.
- **Confused deputy:** a trusted component is induced to exercise its own authority for an untrusted requester.

No actor is asserted to have accessed the system.

## 6. Attack surfaces

1. Capability and domain discovery metadata.
2. Contract request/response parsers and version negotiation.
3. Authentication/session and recovery flows.
4. Authorization policy evaluation, capability grants, and revocation.
5. Adapter inputs, provider responses, and callback/webhook paths.
6. Credential-vault and key-management interfaces.
7. Memory/context retrieval, export, retention, and deletion paths.
8. Registry write/publish workflows.
9. Source control, dependency resolution, CI workflows, and release artifacts.
10. Logging, diagnostics, error messages, and audit export.
11. Resource-intensive operations, retries, and asynchronous execution.
12. Accessibility paths where alternative interaction modes may accidentally bypass equivalent authorization or consent checks.

## 7. Threat register

| ID | Threat scenario | Impact | Required architectural controls | Priority |
|---|---|---|---|---|
| TM-01 | Capability discovery is treated as permission | Unauthorized action or data access | Separate discovery from authorization; evaluate every request; default deny | Critical |
| TM-02 | Confused deputy uses platform/agent authority for another principal | Cross-user or cross-system privilege escalation | Preserve original principal, audience, purpose, resource, and delegation chain | Critical |
| TM-03 | Cross-system request reads or changes iRiel-owned identity/state/memory | Loss of privacy, autonomy, or product isolation | Product-owned authorization; explicit contract; field-level minimization; no shared implicit authority | Critical |
| TM-04 | Provider/adapter receives data merely because a connection exists | Unconsented disclosure | Connections optional; explicit operation-level consent; purpose limitation; minimum payload | Critical |
| TM-05 | Provider response contains prompt injection, malformed data, or malicious payload | Unauthorized actions, data exfiltration, parser compromise | Treat external content as untrusted data; isolate instructions from data; validate schemas and output | High |
| TM-06 | Identity management exposes credential-vault internals | Credential compromise and authority collapse | Separate iauth.management from iVaultManagement; narrow contracts; independent authorization | Critical |
| TM-07 | Token or capability grant is replayed, substituted, or used for another audience | Unauthorized repeated/cross-target action | Audience/resource binding, expiry, nonce/idempotency, revocation, replay tests | High |
| TM-08 | Registry metadata or ownership is poisoned | Consumer misrouting or trust in malicious capability | Authenticated writes, review, provenance, version pinning, integrity checks | High |
| TM-09 | Provider credential, passkey/recovery data, or key leaks in logs/artifacts | Account takeover or data compromise | Secret isolation, redaction, key custody, rotation, access audit | Critical |
| TM-10 | Dependency, workflow, or release artifact is compromised | Code execution or supply-chain compromise | Full-SHA action pins, dependency review, provenance, artifact integrity, secret scanning | High |
| TM-11 | Memory/context is over-collected, retained, or exported | Privacy loss and reduced user control | Data minimization, user-controlled memory lifecycle, explicit export/delete semantics | High |
| TM-12 | Resource exhaustion through expensive operations/retries | Availability degradation and cost amplification | Quotas, budgets, cancellation, bounded retries, backpressure, isolation | High |
| TM-13 | Audit logs capture secrets or excessive personal data | Secondary privacy breach | Structured event allowlist, redaction, retention/access controls | Medium |
| TM-14 | Accessibility alternative path skips security/consent checks | Unequal security or unauthorized action | Same policy enforcement across modalities; accessible consent and error recovery | High |
| TM-15 | Public repository visibility is mistaken for a license grant | Unauthorized reuse or unclear rights expectations | Explicit license notice, rights/third-party inventory, contribution terms, legal review | High |

Priority is a qualitative architecture triage, not a calculated likelihood score or measured residual-risk rating.

## 8. Required control architecture

### 8.1 Identity and authorization

- The requesting principal must remain identifiable through delegation.
- Each operation must bind principal, action, target resource, audience, purpose, contract version, and authorization result.
- Authorization must be evaluated at the enforcement point, not inferred from discovery, connection state, or client visibility.
- Failure to evaluate policy must deny protected operations.
- Revocation must invalidate affected grants within a documented and tested bound.
- A central account or Agent PRSL-AI must not become a prerequisite for ordinary independent product operation.

### 8.2 Data and privacy

- Classify data before cross-boundary disclosure.
- Send only fields required for the approved purpose.
- Do not transfer personal memory or identity context solely because an adapter is configured.
- Keep iMemory user-controlled.
- Keep credential-vault operations in iVaultManagement and separate from identity management.
- Define retention, export, correction, and deletion behavior at the owning system.

### 8.3 Provider and adapter isolation

- Provider-specific identifiers, credentials, SDKs, and protocol details remain inside the adapter boundary.
- Treat provider responses and retrieved content as untrusted input.
- Validate data against versioned contracts.
- Bound timeouts, retries, response sizes, and resource consumption.
- A provider cannot change the platform's authorization policy or claim ownership of a capability.

### 8.4 Build and release integrity

- Pin third-party workflow actions to immutable commit references where supported.
- Review dependencies and licenses.
- Scan for secrets and vulnerable dependencies.
- Record source revision, workflow, build inputs, and artifact digest.
- Separate documentation validation from product build and runtime security validation.

## 9. Verification plan

The companion [Threat Control Verification Matrix](threat-control-verification-matrix.md) defines testable evidence. At minimum, future implementations must test:

- Denial when authorization is absent, malformed, unavailable, expired, or revoked.
- Rejection of audience/resource substitution and replay.
- Isolation between independent product identities and memory stores.
- No disclosure when a connection exists but operation-level consent is absent.
- Rejection or safe handling of malformed and hostile provider output.
- Separation between identity APIs and credential-vault APIs.
- Redaction of secrets and personal data from logs.
- Bounded execution under timeout, retry, and resource exhaustion.
- Equivalent authorization behavior across accessible interaction modes.
- Dependency and artifact integrity checks.

Tests are requirements, not results. No runtime test result is claimed by this document.

## 10. Residual risk and acceptance

Residual risk cannot be quantitatively rated without deployment topology, concrete data flows, implementation details, environment controls, threat intelligence, and executed tests.

A risk acceptance record must identify the risk, affected asset, business/human impact, compensating controls, expiration/review date, and an authorized risk owner. No individual risk acceptance is created by this assessment.

## 11. Deployment-specific evidence still required

The following are the only inputs needed to extend this architecture assessment into environment-specific assurance:

- Exact product/service and release versions in scope.
- Deployment topology, trust zones, endpoints, and hosting configuration.
- Actual data-flow diagrams, data categories, storage locations, and retention.
- Identity provider, authorization enforcement points, key custody, and revocation configuration.
- Adapter/provider inventory and enabled integration scopes.
- CI/CD, dependency, artifact-signing, and secret-management configuration.
- Executed security, contract, privacy, and accessibility test evidence.
- Named control owners, incident-response route, monitoring coverage, and risk acceptance authority.

Until supplied, deployment-specific fields remain explicitly Not Assessed rather than guessed.

## 12. Related records

- [Security Boundaries](security-boundaries.md)
- [Threat Modeling Baseline](threat-model.md)
- [Identity and Authorization Contract](identity-and-authorization-contract.md)
- [Threat Control Verification Matrix](threat-control-verification-matrix.md)
- [iRiel credential-vault separation context](../architecture/platform-boundaries.md)
- [Documentation gap register](../governance/documentation-gap-register.md)

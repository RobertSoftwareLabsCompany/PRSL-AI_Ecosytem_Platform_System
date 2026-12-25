# Platform Boundaries

## 1. Platform responsibility

The PRSL-AI Ecosystem Platform provides shared technological foundations to systems that choose to integrate with it.

The platform is responsible for platform-level architecture, modular infrastructure, orchestration foundations, shared capabilities, integration contracts, interoperability standards, and platform security boundaries.

It does not absorb the internal product logic, identity, state, runtime, or lifecycle of independently maintained products.

## 2. Product boundaries

### Agent PRSL-AI

Agent PRSL-AI is an independent intelligent agent and platform ambassador. Its use of platform capabilities is governed by explicit interfaces and authorization.

The platform must not depend on the Agent for its own operation.

### iRiel AI

iRiel AI is an independent personal intelligence environment. It may reuse applicable platform foundations, contracts, schemas, and registries, while retaining its own identity, personal state, runtime, tests, and releases.

The Agent is not an internal dependency of iRiel AI.

### iApps and i.F.Ms

iApps are intelligent applications within the iRiel experience. i.F.Ms are the iRiel foundation-model domain. Neither is a generic platform module category.

## 3. Shared foundations

A shared foundation is appropriate only when its responsibility is genuinely cross-system and can be consumed through a documented boundary.

Sharing a specification, schema, registry, or library does not imply shared ownership of product state or internal behavior.

A shared component must have:

- A clearly stated responsibility.
- A documented interface or contract.
- An identified owner.
- Explicit compatibility and versioning expectations.
- A defined security and authorization boundary.
- Tests appropriate to its actual implementation.

These are documentation and engineering requirements. This document does not claim that all such artifacts already exist.

## 4. Adapter and provider boundary

The ecosystem is provider-agnostic.

External providers, services, models, and accounts are replaceable resources, not the owners of platform or product capabilities. Provider-specific details must remain behind adapters or equivalent integration boundaries.

The platform must not make a particular provider, vendor, account, cloud, or external service a universal architectural prerequisite.

A provider adapter does not gain authority over the identity, policies, memory, or lifecycle of the system using it.\n\n## 5. iRiel independence\n\niRiel AI retains ownership of its personal identity, memory, continuity, local state, product runtime, and internal orchestration. The platform may provide applicable shared foundations only through documented and authorized contracts. Agent PRSL-AI is not a mandatory intermediary for iRiel. Basic iRiel functionality must not require account creation or an external provider connection.\n\nThe following section numbers are intentionally shifted below.

## 6. Integration conditions

An integration must be:

1. Explicitly defined.
2. Optional by default unless a documented product requirement establishes otherwise.
3. Governed by a contract.
4. Authorized independently of capability discovery.
5. Bounded by the data and operations required for that integration.
6. Replaceable without transferring system identity or ownership to the provider.

## 7. Change control

A change to a shared platform contract can affect multiple independent systems. Such a change must identify:

- The contract being changed.
- The systems and versions potentially affected.
- Compatibility impact.
- Security and privacy impact.
- Migration or deprecation behavior.
- Validation evidence.

Product-specific changes should remain in the product's own specification and implementation records unless they alter a shared platform contract.

## 8. Non-goals

The platform boundary does not prescribe a specific cloud topology, server architecture, provider, model vendor, programming language, deployment vendor, or product runtime. Those decisions require separate, explicit specifications and must not be inferred from this document.

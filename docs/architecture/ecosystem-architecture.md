# Ecosystem Architecture

## 1. Purpose

The PRSL-AI Ecosystem is a human-centered technology ecosystem developed by Robert Software Labs (RSL). Its architecture separates institutional governance, shared platform foundations, and independently maintained products.

The architecture is modular. Shared foundations do not erase product identity, ownership, internal implementation, or lifecycle boundaries.

## 2. Canonical entities

### Robert Software Labs (RSL)

The organization responsible for institutional governance, research, engineering, architectural direction, and stewardship of the ecosystem.

RSL is the organizational layer. It is not the platform runtime and is not an intelligent agent.

### PRSL-AI Ecosystem Platform

The modular technology platform developed and governed by RSL.

Its architectural responsibilities include:

- Platform Core and shared architectural foundations.
- Modular infrastructure and reusable capabilities.
- Orchestration foundations.
- Integration interfaces and contracts.
- Interoperability standards and domain definitions.
- Platform-level security boundaries.
- Architectural versioning and evolution.

The platform is infrastructure and shared technology. It is not synonymous with Agent PRSL-AI or iRiel AI.

### Agent PRSL-AI — Powered by Robert Software Labs

An independent intelligent agent and platform ambassador.

The Agent has its own identity, capabilities, architecture, execution environment, and development lifecycle. It may consume platform capabilities through explicit, authorized contracts.

The Agent is not the Platform Core. The platform must not require the Agent to operate, and the Agent must be able to evolve independently of the platform.

### iRiel AI — System Software & Personal Intelligence Environment

An independently maintained personal intelligence environment within the broader RSL technology ecosystem.

Its identity, personal state, continuity, runtime, tests, and release lifecycle remain its own. It may share applicable foundations, contracts, schemas, and registries with the platform without becoming a subsystem of Agent PRSL-AI.

Its architectural priorities include:

- Human identity and autonomy.
- Personal intelligence continuity.
- Accessibility and inclusion.
- Privacy by Default.
- User-controlled memory.
- Provider independence.
- Modular intelligence capabilities.

### iApps

Intelligent applications integrated into the iRiel AI experience. Each iApp has a defined responsibility and modular boundary.

Examples documented at the product-description level include iProfile, iMemory, and iNext. Their mention here does not assert that each application is implemented or released.

### i.F.Ms

iRiel Foundation Models: the domain for foundation models and associated intelligence capabilities within the iRiel architecture.

i.F.Ms are not a generic application category.\n\n### iRiel orchestration boundary\n\nMaestro Resonance is part of iRiel's product-specific intelligence orchestration architecture. It is not a PRSL-AI Platform Core component. The platform may interoperate with iRiel through an explicit contract, but it does not take ownership of iRiel's internal orchestration, personal state, or intelligence runtime.

## 3. Logical architecture

```mermaid
flowchart TB
    RSL["Robert Software Labs<br/>Governance · Research · Engineering"]
    PLATFORM["PRSL-AI Ecosystem Platform<br/>Core · Infrastructure · Orchestration<br/>Shared Capabilities · Standards · Contracts"]

    AGENT["Agent PRSL-AI<br/>Powered by Robert Software Labs"]
    IRIEL["iRiel AI<br/>System Software & Personal Intelligence Environment"]
    IAPPS["iApps"]
    IFMS["i.F.Ms"]

    RSL --> PLATFORM
    PLATFORM -. "Optional, authorized contracts" .-> AGENT
    PLATFORM -. "Applicable shared foundations and contracts" .-> IRIEL
    IRIEL --> IAPPS
    IRIEL --> IFMS
```

This is a logical relationship diagram, not a deployment diagram. It does not assert that all integrations or components are currently implemented.

## 4. Separation of responsibilities

| Entity | Owns / governs | Does not become |
|---|---|---|
| RSL | Organization, governance, research, engineering, architectural stewardship | Platform runtime or Agent |
| PRSL-AI Ecosystem Platform | Shared platform foundations, infrastructure, orchestration, contracts, standards | Product-specific identity, internal product logic, or product lifecycle |
| Agent PRSL-AI | Its agent identity, capabilities, architecture, runtime, and lifecycle | Platform Core or mandatory dependency |
| iRiel AI | Personal environment, identity, continuity, personal state, runtime, and product lifecycle | Agent PRSL-AI or provider-specific application |
| iApps | Dedicated application responsibilities within the iRiel experience | Separate platform or model category |
| i.F.Ms | Foundation-model domain and associated intelligence capabilities | Generic iApps category |

## 5. Independence and interoperability

Independence and interoperability are complementary:

- Systems retain their own identity, responsibilities, state, and lifecycle.
- Shared foundations are consumed through defined interfaces.
- Integrations are optional unless a specific product contract explicitly states otherwise.
- No product should acquire ownership of another product's internal logic merely because it consumes a shared capability.
- Platform evolution must not silently impose product-specific implementation choices.

## 6. Explicit exclusions

The current architecture does not establish:

- A mandatory external provider, cloud service, server, or third-party runtime.
- A requirement for an external account to use the platform's basic capabilities.
- Agent PRSL-AI as a prerequisite for iRiel AI.
- iRiel AI as a child product or internal module of Agent PRSL-AI.
- An independent application category named rApps.
- Implementation status for components that are only described architecturally.

## 7. Status

The entity definitions and separation of responsibilities in this document are confirmed architectural direction. Detailed component specifications, executable contracts, and implementation status must be tracked separately. See [Dependency Rules](dependency-rules.md) and the [Component Catalog](component-catalog.md) for additional boundaries and status.

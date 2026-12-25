# Platform Component Responsibility Catalog

## 1. Purpose

This catalog describes the responsibility areas of the PRSL-AI Ecosystem Platform and distinguishes them from independent ecosystem products.

A catalog entry is not proof that a corresponding software module, service, or runtime has been implemented.

## 2. Platform responsibility areas

| Area | Intended responsibility | Status in this repository |
|---|---|---|
| Platform Core | Shared platform-level contracts, lifecycle boundaries, and foundational coordination | Architectural responsibility documented; implementation not verified |
| Modular infrastructure | Reusable platform infrastructure with explicit interfaces | Architectural responsibility documented; implementation not verified |
| Platform orchestration | Coordination of platform-owned operations across platform components | Scope requires detailed specification; implementation not verified |
| Integration contracts | Rules for authorized communication between independent systems | Principles documented; executable contract format not verified |
| Standards | Shared architectural standards and conformance definitions | Documentation entry point exists; normative catalog incomplete |
| Domain Registry | Domain identity, ownership, and discovery metadata | Purpose documented; schema and implementation not verified |
| Platform security boundaries | Platform-level trust, authorization, and data boundaries | Architectural requirements documented; enforcement not verified |

## 3. Independent ecosystem entities

| Entity | Responsibility owner | Platform relationship |
|---|---|---|
| Agent PRSL-AI | Agent PRSL-AI product | May consume platform capabilities through explicit contracts |
| iRiel AI | iRiel AI product | May consume applicable shared foundations through explicit contracts |
| iApps | iRiel AI product | Remain within the iRiel experience and product boundary |
| i.F.Ms | iRiel AI product | Remain the foundation-model domain within iRiel |

The platform catalog does not redefine these entities as platform modules.

## 4. Product-specific architecture exclusions

The following are not platform component definitions:

- iRiel's personal identity, memory, continuity, and local state.
- iRiel's iApps and i.F.Ms internals.
- Maestro Resonance, which belongs to iRiel's intelligence orchestration architecture.
- Agent PRSL-AI's private agent runtime and internal capabilities.
- Provider-specific model runtimes and credentials.

They may participate in authorized integrations, but their ownership remains with the respective product.

## 5. Required component specification

Before a platform responsibility area is treated as a concrete component, its specification must include:

- Stable identifier and canonical name.
- Purpose and explicit non-goals.
- Owning team or product authority.
- Inputs, outputs, and public interfaces.
- Dependencies and dependency direction.
- Data classification and privacy constraints.
- Authentication and authorization requirements.
- Failure modes and lifecycle behavior.
- Versioning and compatibility policy.
- Test and validation requirements.
- Implementation paths and evidence, once implemented.

## 6. Status interpretation

- **Architectural responsibility documented** means the responsibility is established in documentation.
- **Specification complete** requires an approved, testable contract.
- **Implemented** requires inspectable source code or configuration.
- **Tested** requires an executed test result.
- **Validated** requires evidence against explicit acceptance criteria.

Do not infer a higher status from a lower one.

# Standards

## Scope

The PRSL-AI Ecosystem Platform uses shared standards and domain definitions to support consistent architecture and interoperability across independent systems.

The canonical area label is **ADP Standards**. The expansion of ADP, the formally delegated authority, and institutional approval of the governance charter remain unconfirmed; this repository does not invent them.

## ADP governance

The proposed [ADP Standards Governance Charter](adp-standards-governance.md) defines the document taxonomy, normative language, lifecycle, metadata, review roles, conformance requirements, and change control. Its status remains Proposed until the RSL architecture authority explicitly approves it.

## Current standards and specifications

- [Domain Registry](domain-registry.md) — purpose, boundaries, and specification status.
- [Domain Registry specification](domain-registry-specification.md) — proposed record model and governance.
- [Domain Registry JSON Schema](domain-registry.schema.json) — proposed machine-readable structure.
- [Canonical Terminology](terminology.md) — controlled names and architectural vocabulary.
- [Accessibility and Inclusion Conformance](accessibility-and-inclusion-conformance.md) — proposed measurable baseline.
- [RSL AI-Agnostic and Provider-Agnostic Architecture Standard](provider-independence-standard.md) — proposed requirements for capability-first contracts, replaceable AI/non-AI implementations, provider isolation, privacy, portability, and conformance.
- [RSL Replaceable Adapter Contract Schema](provider-adapter-contract.schema.json) — proposed descriptor for deterministic, non-AI, AI, and hybrid adapters; contains no model identifier and grants no authorization.
- [Architecture Decision Records](../governance/architecture-decision-records.md) — approval lifecycle for changes that affect normative architecture.

## Standardization rule

A standard becomes normative only when its scope, terminology, requirements, version, ownership, and approval status are documented and the responsible authority has explicitly accepted it.

A proposed schema or convention remains non-normative until that approval exists. Publication, merge, directory placement, and successful documentation CI do not constitute approval.

## Required separation

Standards documentation distinguishes:

1. Architectural principles.
2. Normative requirements.
3. Interface and data contracts.
4. Registry records.
5. Implementation guidance.
6. Conformance profiles and evidence.
7. Decision records and approval history.

See the [assurance register](../governance/assurance-register.json) and [documentation gap register](../governance/documentation-gap-register.md) for current completion and approval status.

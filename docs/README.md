# PRSL-AI Ecosystem Platform Documentation

This directory contains the architectural, governance, standards, integration, security, and intellectual-property documentation for the PRSL-AI Ecosystem Platform.

## Documentation map

| Area | Purpose | Entry point |
|---|---|---|
| Institutional | Historical origins, institutional identity, and human-centered foundation | [History and Institutional Foundation](institutional/history-and-institutional-foundation.md) |
| Architecture | Ecosystem structure, responsibilities, and system boundaries | [Ecosystem Architecture](architecture/ecosystem-architecture.md) |
| Architecture | Platform ownership and product independence | [Platform Boundaries](architecture/platform-boundaries.md) |
| Architecture | Dependency direction and ownership rules | [Dependency Rules](architecture/dependency-rules.md) |
| Architecture | Executable capability contracts, resolution, adapters, and conformance boundaries | [Capability Runtime Architecture](architecture/capability-runtime.md) |
| Architecture | Platform responsibilities and component status | [Component Catalog](architecture/component-catalog.md) |
| Governance | Constitutional invariants and human-centered requirements | [Constitutional Principles](governance/constitutional-principles.md) |
| Governance | Decision and implementation status | [Decision Status](governance/decision-status.md) |
| Governance | ADR lifecycle and approval template | [Architecture Decision Records](governance/architecture-decision-records.md) |
| Governance | Machine-readable disposition of G-01, G-05, G-09, and G-10 | [Assurance Register](governance/assurance-register.json) |
| Governance | Prioritized documentation and specification gaps | [Documentation Gap Register](governance/documentation-gap-register.md) |
| Governance | Notion/GitHub authority and synchronization rules | [Source-of-Truth Governance](governance/documentation-governance-and-source-of-truth.md) |
| Standards | ADP governance, document taxonomy, lifecycle, and approval model | [ADP Standards Governance Charter](standards/adp-standards-governance.md) |
| Standards | Standards index and Domain Registry links | [Standards](standards/README.md) |
| Standards | Domain identity and metadata | [Domain Registry](standards/domain-registry.md) |
| Standards | Canonical names and architectural vocabulary | [Terminology](standards/terminology.md) |
| Standards | AI-agnostic capabilities, replaceable intelligence implementations, provider isolation, privacy, and conformance | [RSL AI-Agnostic and Provider-Agnostic Architecture Standard](standards/provider-independence-standard.md) |
| Standards | Machine-readable descriptor for deterministic, non-AI, AI, and hybrid adapters | [RSL Replaceable Adapter Contract Schema](standards/provider-adapter-contract.schema.json) |
| Integration | Contract-based and explicitly authorized integrations | [Integration Contracts](integration/integration-contracts.md) |
| Integration | Reusable specification template | [Contract Template](integration/contract-template.md) |
| Security | Security boundaries and authorization invariants | [Security Boundaries](security/security-boundaries.md) |
| Security | Threat scenarios and modeling method | [Threat Modeling Baseline](security/threat-model.md) |
| Security | Platform-specific architecture threat assessment | [Platform Architecture Threat Assessment](security/platform-architecture-threat-assessment.md) |
| Security | Threat-to-control mapping and required tests | [Threat Control Verification Matrix](security/threat-control-verification-matrix.md) |
| Legal / IP | Publication model, copyright, trademarks, and contribution rights | [Intellectual Property and Publication Policy](legal/intellectual-property-and-publication-policy.md) |
| Legal / IP | Third-party license and notice inventory | [Third-Party Materials Register](legal/third-party-materials-register.md) |

## Status discipline

- **Confirmed:** an architectural decision explicitly established for the ecosystem.
- **Proposed:** under review; not institutionally normative.
- **Specified:** testable requirements are documented.
- **Implemented:** inspectable code or configuration exists.
- **Validated:** relevant tests or review were executed and evidence is linked.
- **External approval pending:** the remaining decision requires an authorized institutional, rights-holder, or legal authority.

A confirmed architectural direction is not evidence of implementation. A proposed design is not a requirement until formally approved. A documentation test does not certify a product runtime.

## Notion alignment

The [Notion Architecture, Standards & Domain Registry hub](https://app.notion.com/p/441724bfc15d8120930cc3bceb832097) is the governance and architecture knowledge entry point. The [PRSL-AI Ecosystem Platform project record](https://app.notion.com/p/441724bfc15d81788ab8dab5ee15c902) links the project to its canonical GitHub repository and synchronized assurance status. GitHub remains the version-controlled technical source for specifications, contracts, schemas, and test evidence.

## Automated validation

Run locally from the repository root:

~~~bash
python3 -m unittest discover -s tests -v
python3 scripts/validate_docs.py
npm install --ignore-scripts --no-audit --no-fund
npm run typecheck
npm test
~~~

GitHub Actions runs the same checks on pushes, pull requests, and manual dispatch. The validator checks Markdown paths/anchors, JSON Schema document structure, assurance-register shape, required gap identifiers, and evidence paths. The TypeScript job type-checks and tests the capability-runtime prototype. These checks do not establish production deployment, live AI/provider conformance, runtime security certification, or full JSON Schema instance validation.

## Canonical identity

- **Organization:** Robert Software Labs (RSL)
- **Ecosystem:** PRSL-AI
- **Technology platform:** PRSL-AI Ecosystem Platform
- **Independent agent:** Agent PRSL-AI — Powered by Robert Software Labs
- **Personal intelligence environment:** iRiel AI — System Software & Personal Intelligence Environment
- **iRiel applications:** iApps
- **iRiel foundation models:** i.F.Ms

The terms identify distinct entities. See [Canonical Terminology](standards/terminology.md).

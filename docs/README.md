# PRSL-AI Ecosystem Platform Documentation

This directory contains the architectural, governance, standards, integration, and security documentation for the PRSL-AI Ecosystem Platform.

## Documentation map

| Area | Purpose | Entry point |
|---|---|---|
| Architecture | Ecosystem structure, responsibilities, and system boundaries | [Ecosystem Architecture](architecture/ecosystem-architecture.md) |
| Architecture | Platform ownership and product independence | [Platform Boundaries](architecture/platform-boundaries.md) |
| Architecture | Dependency direction and ownership rules | [Dependency Rules](architecture/dependency-rules.md) |
| Architecture | Platform responsibilities and component status | [Component Catalog](architecture/component-catalog.md) |
| Governance | Constitutional invariants and human-centered requirements | [Constitutional Principles](governance/constitutional-principles.md) |
| Governance | Distinguishes confirmed decisions from proposals and implementation status | [Decision Status](governance/decision-status.md) |
| Governance | Records architecture decisions and approval lifecycle | [Architecture Decision Records](governance/architecture-decision-records.md) |
| Governance | Prioritized documentation and specification gaps with closure criteria | [Documentation Gap Register](governance/documentation-gap-register.md) |
| Governance | Defines authority boundaries and synchronization between Notion and GitHub | [Documentation Governance and Source-of-Truth Alignment](governance/documentation-governance-and-source-of-truth.md) |
| Standards | ADP standards and Domain Registry scope | [Standards](standards/README.md) |
| Standards | Domain Registry purpose and open specification points | [Domain Registry](standards/domain-registry.md) |
| Standards | Canonical names and architectural vocabulary | [Terminology](standards/terminology.md) |
| Integration | Contract-based and explicitly authorized integrations | [Integration Contracts](integration/integration-contracts.md) |
| Integration | Reusable specification template; not an active contract | [Contract Template](integration/contract-template.md) |
| Security | Security boundaries and authorization invariants | [Security Boundaries](security/security-boundaries.md) |
| Security | Threat scenarios and security evidence expectations | [Threat Modeling Baseline](security/threat-model.md) |

## Status discipline

This repository distinguishes four different kinds of statements:

- **Confirmed** — an architectural decision explicitly established for the ecosystem.
- **Specified** — a decision documented with enough precision to be normative.
- **Implemented** — code or configuration exists in the repository.
- **Validated** — implementation has passed the relevant tests or review.

A confirmed architectural direction is not evidence that a corresponding software component has been implemented. A proposed design is not a requirement until formally approved.

## How to read this documentation

1. Start with [Ecosystem Architecture](architecture/ecosystem-architecture.md) for canonical entities and relationships.
2. Read [Platform Boundaries](architecture/platform-boundaries.md) and [Dependency Rules](architecture/dependency-rules.md) before defining dependencies.
3. Read [Constitutional Principles](governance/constitutional-principles.md) and [Canonical Terminology](standards/terminology.md) before changing normative language.
4. Use [Integration Contracts](integration/integration-contracts.md) and its [template](integration/contract-template.md) before specifying an integration.
5. Review [Security Boundaries](security/security-boundaries.md) and the [Threat Modeling Baseline](security/threat-model.md) for security changes.
6. Check the [Documentation Gap Register](governance/documentation-gap-register.md) for unresolved work and closure evidence.

## Notion alignment

The [Notion Architecture, Standards & Domain Registry hub](https://app.notion.com/p/441724bfc15d8120930cc3bceb832097) is the governance and architecture knowledge entry point. This repository remains the version-controlled technical source for its platform specifications, contracts, and implementation evidence. The [source-of-truth policy](governance/documentation-governance-and-source-of-truth.md) defines how records are synchronized and how conflicts are resolved.

## Automated validation

Run locally from the repository root:

~~~bash
python3 -m unittest discover -s tests -v
python3 scripts/validate_docs.py
~~~

GitHub Actions runs the same checks on pushes, pull requests, and manual dispatch. See [Documentation Validation](../.github/workflows/docs-validation.yml). The checks validate Markdown paths/anchors and JSON Schema document structure; they do not execute product builds or certify JSON Schema instance conformance.

## Scope

This repository is the public architectural and technical source for the PRSL-AI Ecosystem Platform and its documented ecosystem relationships.

It does not replace the product-specific source repositories, implementation records, release histories, or product-level specifications of independently maintained systems.

## Canonical identity

- **Organization:** Robert Software Labs (RSL)
- **Ecosystem:** PRSL-AI
- **Technology platform:** PRSL-AI Ecosystem Platform
- **Independent platform agent:** Agent PRSL-AI — Powered by Robert Software Labs
- **Personal intelligence environment:** iRiel AI — System Software & Personal Intelligence Environment
- **iRiel applications:** iApps
- **iRiel foundation models:** i.F.Ms

The terms above identify distinct entities. They must not be used interchangeably. See [Canonical Terminology](standards/terminology.md) for the controlled glossary.

## Architecture authority

Confirmed architectural constraints are documented in the architecture and governance sections. Proposed schemas, contracts, and components remain non-normative until explicitly approved. Use [Architecture Decision Records](governance/architecture-decision-records.md) for changes that affect system identity, boundaries, contracts, or constitutional invariants.

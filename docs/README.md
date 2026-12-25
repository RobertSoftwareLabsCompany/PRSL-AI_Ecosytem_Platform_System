# PRSL-AI Ecosystem Platform Documentation

This directory contains the architectural, governance, standards, integration, and security documentation for the PRSL-AI Ecosystem Platform.

## Documentation map

| Area | Purpose | Entry point |
|---|---|---|
| Architecture | Ecosystem structure, responsibilities, and system boundaries | [Ecosystem Architecture](architecture/ecosystem-architecture.md) |
| Architecture | Platform ownership and product independence | [Platform Boundaries](architecture/platform-boundaries.md) |\n| Architecture | Dependency direction and ownership rules | [Dependency Rules](architecture/dependency-rules.md) |\n| Architecture | Platform responsibilities and component status | [Component Catalog](architecture/component-catalog.md) |
| Governance | Constitutional invariants and human-centered requirements | [Constitutional Principles](governance/constitutional-principles.md) |
| Governance | Distinguishes confirmed decisions from proposals and implementation status | [Decision Status](governance/decision-status.md) |\n| Governance | Records architecture decisions and approval lifecycle | [Architecture Decision Records](governance/architecture-decision-records.md) |
| Standards | ADP standards and Domain Registry scope | [Standards](standards/README.md) |
| Standards | Domain Registry purpose and open specification points | [Domain Registry](standards/domain-registry.md) |\n| Standards | Canonical names and architectural vocabulary | [Terminology](standards/terminology.md) |
| Integration | Contract-based and explicitly authorized integrations | [Integration Contracts](integration/integration-contracts.md) |\n| Integration | Reusable specification template; not an active contract | [Contract Template](integration/contract-template.md) |
| Security | Security boundaries and authorization invariants | [Security Boundaries](security/security-boundaries.md) |\n| Security | Threat scenarios and security evidence expectations | [Threat Modeling Baseline](security/threat-model.md) |

## Status discipline

This repository distinguishes four different kinds of statements:

- **Confirmed** — an architectural decision explicitly established for the ecosystem.
- **Specified** — a decision documented with enough precision to be normative.
- **Implemented** — code or configuration exists in the repository.
- **Validated** — implementation has passed the relevant tests or review.

A confirmed architectural direction is not evidence that a corresponding software component has been implemented. A proposed design is not a requirement until formally approved.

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

The terms above identify distinct entities. They must not be used interchangeably. See [Canonical Terminology](standards/terminology.md) for the controlled glossary.\n\n## Architecture authority\n\nConfirmed architectural constraints are documented in the architecture and governance sections. Proposed schemas, contracts, and components remain non-normative until explicitly approved. Use [Architecture Decision Records](governance/architecture-decision-records.md) for changes that affect system identity, boundaries, contracts, or constitutional invariants.

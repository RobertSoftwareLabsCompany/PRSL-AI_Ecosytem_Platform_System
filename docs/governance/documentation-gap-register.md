# Documentation and Specification Gap Register

## 1. Purpose

This register is the operational view of what the PRSL-AI Ecosystem Platform repository documents, what remains unresolved, and what evidence is required before a gap can be marked closed.

It tracks documentation and architecture-specification readiness. It does not claim that software components, security controls, or operational processes are implemented.

## 2. Status definitions

| Status | Meaning |
|---|---|
| Closed — documentation | The documentation requirement is present and internally consistent; this does not imply implementation |
| Open — decision required | An authorized decision or missing source information is required |
| Open — specification | The scope is known, but a testable normative specification is incomplete |
| Open — implementation | A specification exists or is required, but implementation evidence is absent |
| Open — validation | Implementation or operation requires test, review, or runtime evidence |

## 3. Documented foundations

| Area | Current state | Evidence |
|---|---|---|
| Canonical entities and relationships | Documented | [Ecosystem Architecture](../architecture/ecosystem-architecture.md) |
| Ownership and dependency direction | Documented | [Dependency Rules](../architecture/dependency-rules.md) |
| Platform responsibility areas | Cataloged; implementation not verified | [Component Catalog](../architecture/component-catalog.md) |
| Constitutional invariant | Documented | [Constitutional Principles](constitutional-principles.md) |
| Decision and implementation status vocabulary | Documented | [Decision Status](decision-status.md) |
| ADR lifecycle and template | Documented; no accepted ADR series recorded | [Architecture Decision Records](architecture-decision-records.md) |
| Canonical terminology | Documented | [Terminology](../../standards/terminology.md) |
| Integration principles and contract template | Documented; no production contract/runtime asserted | [Integration Contracts](../../integration/integration-contracts.md) |
| Security boundaries and threat-modeling method | Documented; no completed product threat assessment asserted | [Security Boundaries](../../security/security-boundaries.md), [Threat Modeling Baseline](../../security/threat-model.md) |

## 4. Prioritized open gaps

### G-01 — ADP standards authority

- **Priority:** Critical
- **Status:** Open — decision required
- **Gap:** The canonical expansion of ADP, its authority, document taxonomy, normative lifecycle, and relationship to other standards have not been verified in this repository.
- **Required action:** Obtain the authoritative ADP definition and approved source material from the responsible architecture owner.
- **Closure evidence:** An accepted ADR or authoritative source reference, canonical terminology entry, standards index, and versioned normative structure.
- **Do not do:** Invent an expansion or publish an assumed standards hierarchy.

### G-02 — Platform Core specification

- **Priority:** Critical
- **Status:** Open — specification
- **Gap:** Platform Core is named as a platform responsibility, but its exact scope, components, interfaces, lifecycle, and non-goals are not yet a complete testable specification.
- **Required action:** Define the Platform Core boundary, responsibilities, public contracts, dependency rules, failure behavior, and acceptance criteria.
- **Closure evidence:** Approved specification, component/interface catalog, dependency view, and traceable acceptance criteria.
- **Do not do:** Treat the term or architecture diagram as evidence of an executable Core.

### G-03 — Domain Registry specification

- **Priority:** High
- **Status:** Open — specification
- **Gap:** Registry identifier format, record schema, ownership fields, lifecycle, validation, publication, and compatibility are unresolved.
- **Required action:** Specify the canonical record model and registry governance.
- **Closure evidence:** Accepted schema, sample records, validation rules, versioning policy, and conformance tests.

### G-04 — Identity, authentication, authorization, and policy boundaries

- **Priority:** Critical
- **Status:** Open — specification
- **Gap:** Security principles are documented, but no complete platform-level identity/authentication protocol, authorization model, permission representation, or policy enforcement contract is established here.
- **Required action:** Define which system owns each identity and authorization decision, the trust model, permission scope, revocation, expiry, and failure behavior.
- **Closure evidence:** Approved security specifications and positive/negative authorization test cases.
- **Boundary constraint:** Do not make Agent PRSL-AI, an external provider, or a central account a universal prerequisite for independent product operation.

### G-05 — Product-specific threat assessments and security evidence

- **Priority:** High
- **Status:** Open — validation
- **Gap:** A platform threat-modeling baseline exists, but there is no evidence here of completed threat assessments for deployed products, reviewed controls, security test runs, incident-response ownership, or certification.
- **Required action:** Conduct scoped threat assessments for actual deployment and data flows; assign control owners and record residual risks.
- **Closure evidence:** Dated threat model, reviewed trust-boundary/data-flow diagrams, control mapping, test results, residual-risk decisions, and incident-response ownership.

### G-06 — Accessibility and inclusion conformance criteria

- **Priority:** High
- **Status:** Open — specification
- **Gap:** Accessibility and inclusion are constitutional invariants, but this repository does not yet define measurable conformance criteria, supported interaction expectations, testing methods, or evidence requirements.
- **Required action:** Define applicable accessibility standards, product-neutral platform requirements, review checkpoints, and test evidence.
- **Closure evidence:** Approved accessibility standard, requirement-to-test mapping, and documented conformance results. Do not assume a specific legal or technical standard without an explicit scope decision.

### G-07 — Repository contribution and vulnerability reporting operations

- **Priority:** High
- **Status:** Closed — documentation baseline
- **Gap addressed:** A contributor workflow and repository-level vulnerability reporting policy are now documented.
- **Required action after publication:** Confirm that the organization has an actively monitored private reporting channel and assigned maintainers.
- **Closure evidence for operations:** Verified reporting route, responsible role, response expectations, and periodic review record.
- **Important:** Policy documents alone do not prove that a reporting channel is enabled or monitored.

### G-08 — Automated documentation validation

- **Priority:** Medium
- **Status:** Open — implementation
- **Gap:** Link and terminology checks have been performed manually, but no CI workflow has been verified that enforces Markdown link integrity, formatting, or documentation consistency on every change.
- **Required action:** Add a lightweight GitHub Actions workflow with pinned actions and deterministic checks.
- **Closure evidence:** Workflow file, pinned action references, successful run on the default branch, and documented local reproduction command.

### G-09 — License and public-repository terms review

- **Priority:** High
- **Status:** Open — decision required
- **Gap:** The repository uses a custom proprietary license while remaining publicly accessible. The interaction between the license text, GitHub public-repository terms, permitted viewing/forking, third-party materials, and contribution rights requires explicit legal review.
- **Required action:** Have the rights holder or qualified counsel review the license and publication model; define contribution terms and a verified contact channel.
- **Closure evidence:** Approved license text, documented publication/permission model, contribution terms, and legal approval record.
- **Do not do:** Treat a custom license identifier as proof of enforceability or compatibility with every repository use.

## 5. Explicit non-claims

Until evidence is recorded, this repository does not claim:

- A production Platform Core or orchestration runtime.
- A deployed integration gateway or provider adapter.
- A populated, machine-readable, normative Domain Registry.
- A complete authentication or authorization engine.
- A completed product-specific threat model or security certification.
- Automated accessibility conformance or security validation.
- A CI-enforced documentation quality gate.
- A legally reviewed and operational contribution/licensing program.

## 6. Closure rules

A gap may be marked closed only when its stated closure evidence is linked and reviewed.

- A decision gap closes with an explicit approved decision.
- A specification gap closes with an approved, testable specification.
- An implementation gap closes with inspectable source/configuration and a traceable commit.
- A validation gap closes with an executed test or review result and its evidence.
- A policy-documentation gap does not close an operational readiness gap.

Update this register whenever a material architecture decision, specification, implementation, or validation result changes an item's status.

## 7. Review metadata

- Register owner: Robert Software Labs architecture authority
- Last reviewed: 2026-12-25
- Review scope: Repository documentation and verified repository artifacts
- Review limitation: No deployment environment, external operational process, or product runtime was audited as part of this register.

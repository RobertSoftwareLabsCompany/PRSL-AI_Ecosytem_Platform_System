# ADP Standards Governance Charter

- **Record:** ADP-GOV-001
- **Status:** Proposed — requires confirmation by the RSL architecture authority
- **Scope:** ADP standards governance within the PRSL-AI Ecosystem Platform
- **Version:** 1.0.0
- **Canonical label:** ADP Standards
- **Expansion of ADP:** Not established by verified source material; intentionally unspecified

## 1. Purpose

This charter defines a complete, reviewable governance model for the ADP Standards area without assigning an unverified expansion to the acronym or claiming institutional approval that has not been recorded.

ADP Standards provide a controlled way to describe architecture principles, normative requirements, contracts, domain definitions, implementation guidance, and conformance evidence across independent systems in the PRSL-AI Ecosystem.

The charter is a proposed governance specification. It becomes institutionally authoritative only after explicit approval by the RSL architecture authority.

## 2. Architectural authority and boundaries

The following responsibilities are established from the current ecosystem architecture:

- **Robert Software Labs (RSL):** institutional governance, research, engineering, and architectural stewardship.
- **PRSL-AI Ecosystem Platform:** shared platform architecture, interoperability foundations, standards structures, contracts, and platform-level security boundaries.
- **Agent PRSL-AI — Powered by Robert Software Labs:** an independent agent; it is not the Platform or the standards authority by virtue of being an agent.
- **iRiel AI — System Software & Personal Intelligence Environment:** an independent personal intelligence environment with its own identity, state, runtime, memory, policies, and lifecycle.
- **Independent systems:** retain their own ownership and authorization boundaries when interoperating through explicit contracts.

ADP Standards do not transfer product ownership, runtime authority, personal identity, memory, or authorization to the Platform.

## 3. Standards document taxonomy

Every ADP-controlled record must identify exactly one primary document class:

| Class | Purpose | Normative effect |
|---|---|---|
| Principle | Constitutional or architectural invariant | Establishes a design constraint when accepted by the responsible authority |
| Standard | Cross-system requirement with measurable conformance criteria | Normative only when approved and versioned |
| Specification | Detailed behavior, component, protocol, or system requirements | Normative only when approved for its stated scope |
| Contract | Versioned interface, data, event, or capability agreement | Binds only participating systems and authorized scopes |
| Registry | Machine-readable or human-readable domain and ownership records | Descriptive until its schema and governance are approved |
| Implementation guidance | Non-binding examples, patterns, and engineering advice | Informative |
| Conformance profile | Testable subset of standards for a platform, product, or environment | Normative only when approved |
| Evidence record | Test, audit, review, or validation result | Evidence of the exact activity and scope recorded; never broader by implication |
| Decision record | Explicit decision, authority, rationale, and consequences | Normative only when status is Accepted |

A document must not mix a proposed design with an accepted requirement without labeling each section's status.

## 4. Normative language

Use the terms consistently:

- **MUST / MUST NOT:** mandatory requirement, only in an approved normative document.
- **SHOULD / SHOULD NOT:** recommended requirement with a documented rationale for deviations.
- **MAY:** permitted option.
- **PROPOSED:** under review and not yet normative.
- **INFORMATIVE:** explanatory material with no independent conformance obligation.

A document marked Proposed must not present its requirements as institutionally approved. Existing constitutional invariants remain the source constraints for proposals.

## 5. Lifecycle

| State | Entry criteria | Exit criteria |
|---|---|---|
| Proposed | Identified need, scope, authoring owner, and initial source material | Review request submitted |
| In Review | Scope, affected systems, alternatives, privacy, security, accessibility, and interoperability impacts documented | Review disposition recorded |
| Accepted | Explicit approval by the authority responsible for the scope | Published version and effective date recorded |
| Published | Approved artifact is versioned and discoverable | Superseded, deprecated, or withdrawn |
| Deprecated | Explicit decision, reason, impact, and migration guidance | End-of-support date or replacement recorded |
| Superseded | Accepted replacement is linked | Historical record retained |
| Withdrawn | Authority records why the record must no longer be applied | Historical record retained with withdrawal notice |

No status transition may be inferred from a merge, publication, directory name, CI pass, or discussion.

## 6. Required metadata

Every standard, specification, contract, registry schema, and conformance profile must include:

- Stable identifier and title.
- Version and status.
- Document class.
- Scope, exclusions, and affected systems.
- Responsible owner role.
- Approving authority and approval reference, when accepted.
- Effective date and review date.
- Normative references and dependencies.
- Accessibility and inclusion impact.
- Privacy and data impact.
- Security and threat-model references.
- Compatibility, migration, and deprecation rules.
- Conformance criteria and evidence locations.
- Change history.

A missing approval reference means the record is not Accepted.

## 7. Review and approval responsibilities

The proposed review workflow separates roles; one person may hold multiple roles only when the authority explicitly permits it:

1. **Author:** prepares the proposal and traces its sources.
2. **Domain owner:** verifies scope, interfaces, and cross-system impact.
3. **Security/privacy reviewer:** assesses trust boundaries, data handling, authorization, and residual risk.
4. **Accessibility and inclusion reviewer:** assesses human access, autonomy, and applicable conformance criteria.
5. **Architecture authority:** accepts, rejects, or returns the proposal.
6. **Maintainer:** publishes the approved version and keeps links and validation current.

The exact named authority, delegation, quorum, and exception power are not established here. They require explicit institutional confirmation.

## 8. Conformance and change control

A conformance claim must identify the exact standard version, implementation, environment, test method, result, date, and reviewer. A document validator is not a product conformance test.

Changes that affect identity, ownership, dependency direction, security/privacy authority, public contracts, or constitutional invariants require an ADR. Accepted records are changed through a superseding decision, not silent replacement.

The following invariants apply to all proposed standards:

- Accessibility and Inclusion with Privacy by Default.
- Human First. Privacy By Default. Technology Adapters.
- Discovery is not authorization.
- Connectivity is not consent.
- Capability availability is not permission.
- Provider resources are replaceable and do not own system capabilities or identity.
- Independent systems retain their identity, state, policy, and lifecycle.
- iApps is the canonical application term within iRiel.

## 9. Relationship to the Domain Registry

The Domain Registry is a controlled registry under the standards governance model. It records domain identity, ownership, lifecycle, dependencies, data classification, contract references, and provenance. Registry discovery does not grant invocation rights or data access.

The registry schema and publication rules remain proposed until the responsible authority accepts them and a steward is assigned.

## 10. Approval items that cannot be inferred

Only the following matters remain external institutional decisions for this charter:

- Confirm the exact expansion, if any, of ADP.
- Confirm the authority and any delegated approval roles.
- Approve this charter and its document taxonomy/lifecycle.
- Name or designate the standards steward and exception authority.

No technical author should invent these decisions. All other structure and review criteria are specified in this proposal.

## 11. Related records

- [Standards index](README.md)
- [Domain Registry specification](domain-registry-specification.md)
- [Canonical terminology](terminology.md)
- [Architecture Decision Records](../governance/architecture-decision-records.md)
- [Documentation gap register](../governance/documentation-gap-register.md)
- [Source-of-truth governance](../governance/documentation-governance-and-source-of-truth.md)

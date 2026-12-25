# Architecture Decision Records

## 1. Purpose

Architecture Decision Records (ADRs) preserve the reasoning and consequences behind decisions that affect the PRSL-AI Ecosystem Platform or its boundaries with independent systems.

ADRs make architectural change reviewable. They do not replace specifications, implementation records, or security reviews.

## 2. When an ADR is required

Create an ADR when a change affects one or more of the following:

- System identity, ownership, or responsibility boundaries.
- Platform Core or shared component boundaries.
- Public contracts, schemas, APIs, or registry formats.
- Dependency direction or provider isolation.
- Security, privacy, accessibility, or inclusion invariants.
- Compatibility, versioning, deprecation, or migration.
- Cross-product integration.
- A previously confirmed architectural decision.

Routine documentation corrections that do not alter architecture do not require a new ADR.

## 3. Status lifecycle

| Status | Meaning |
|---|---|
| Proposed | Under review; not normative |
| Accepted | Approved and normative within its stated scope |
| Rejected | Reviewed and not accepted |
| Superseded | Replaced by a later accepted decision |
| Deprecated | No longer recommended; migration guidance required |

Only an Accepted ADR establishes a new normative decision.

## 4. Required ADR fields

Each ADR must include:

- Identifier and title.
- Status and date.
- Decision owner or approving authority.
- Context and problem statement.
- Constraints and relevant existing decisions.
- Considered options.
- Decision and rationale.
- Positive and negative consequences.
- Security, privacy, accessibility, and inclusion impact.
- Affected systems and contracts.
- Implementation and validation requirements.
- Supersedes or superseded-by references, where applicable.

## 5. ADR template

Create new records under `docs/governance/decisions/` using the filename pattern `ADR-NNNN-short-title.md`.

\`\`\`markdown
# ADR-NNNN: Title

- Status: Proposed
- Date: YYYY-MM-DD
- Decision owner: [role or authority]
- Scope: [platform, agent, iRiel, or cross-system]

## Context

[Problem, constraints, and relevant confirmed decisions.]

## Options considered

1. [Option and trade-offs]
2. [Option and trade-offs]

## Decision

[One precise decision. Use normative language only after acceptance.]

## Consequences

### Positive
- [Outcome]

### Negative / trade-offs
- [Cost or limitation]

## Impact review

- Accessibility and inclusion:
- Privacy and data:
- Security and authorization:
- Provider independence:
- Compatibility and migration:

## Implementation and validation

- Required changes:
- Acceptance criteria:
- Tests and evidence:

## Related decisions

- [ADR or specification references]
~~~

### Current proposals

- [ADR-0001: Provider Independence and Replaceable Adapters](decisions/ADR-0001-provider-independence.md) — Proposed; approval pending.

## 6. Decision integrity

- Never mark an ADR Accepted without an explicit approval record.
- Never silently rewrite an accepted decision; supersede it with a new ADR.
- Keep proposed decisions visibly separate from current requirements.
- Link affected specifications and implementation changes.
- Record unresolved questions rather than inventing answers.

## 7. Current repository status

The repository contains a proposed ADR series. ADR-0001 is not accepted. The template and governance rules are established here; individual architectural decisions must be recorded and approved separately.

# Documentation Governance and Source-of-Truth Alignment

## 1. Purpose

This policy defines how the Robert Software Labs (RSL) Notion knowledge base and the PRSL-AI Ecosystem Platform GitHub repository remain aligned without duplicating responsibilities or creating competing sources of truth.

## 2. System responsibilities

### Notion — architecture knowledge and governance

The RSL Notion knowledge base is the working knowledge and governance layer for:
- Canonical architectural principles and approved decisions.
- Decision context, rationale, alternatives, consequences, and approval status.
- Architecture ownership, standards authority, and governance processes.
- Cross-system relationships and architecture maps.
- Open questions, risks, gap ownership, and review tracking.
- Navigation across RSL systems, repositories, and specifications.

Notion records the authoritative decision context and governance state. A proposal in Notion is not normative until its status and approval are explicit.

### GitHub — versioned technical specification and implementation evidence

The PRSL-AI Ecosystem Platform repository is the version-controlled technical source for:
- Normative platform architecture and technical specifications.
- Interfaces, schemas, contracts, terminology, and standards documents.
- Security, contribution, and repository policies.
- Source code and configuration when implementation is added.
- Change history, pull requests, commits, automated checks, and validation evidence.

A document or diagram in GitHub does not prove implementation. Implementation and validation status require inspectable code, configuration, tests, or review evidence.

## 3. Authority by information type

| Information | Primary authority | Required counterpart |
|---|---|---|
| Constitutional principles and approved architectural decisions | Notion decision/governance record | Versioned GitHub ADR or specification when technically applicable |
| Decision rationale, alternatives, approval, and review state | Notion | Link from the corresponding GitHub ADR |
| Normative technical requirements and contracts | GitHub versioned specification | Notion architecture index links to the exact file |
| Source code and configuration | Relevant GitHub product/platform repository | Notion implementation record links to commit or pull request |
| Test and validation evidence | CI run, test output, or review in the relevant repository | Notion record links to the evidence and records its scope |
| Cross-system architecture map and governance relationships | Notion | GitHub architecture overview links back to the Notion map |
| Open architecture/documentation gaps | Shared: Notion tracks governance and review; GitHub gap register tracks technical closure criteria | Each record links to its counterpart and uses the same identifier/status meaning |

No system may silently overwrite the other's authority. When records conflict, treat the affected item as unresolved, identify the conflicting versions, and obtain an explicit decision before changing normative content.

## 4. Change synchronization

1. Record a consequential architectural proposal in Notion with status Proposed.
2. Review scope, affected systems, rationale, accessibility and inclusion impact, privacy and security impact, and alternatives.
3. On explicit approval, update the Notion decision to Accepted and create or update the matching GitHub ADR/specification.
4. Link both records directly to each other. Include the ADR identifier, repository path, and commit or pull-request reference when available.
5. For implementation changes, link the relevant commit, pull request, tests, and validation result back to the Notion record.
6. If a technical change alters an approved contract or architectural boundary, reopen the relevant decision for review; do not let implementation silently redefine architecture.
7. Update the GitHub gap register and the corresponding Notion tracking record together when closure evidence changes a gap's status.

Routine editorial corrections may be made in the relevant system without an ADR, provided they do not change meaning, scope, authority, or normative requirements.

## 5. Status vocabulary

Use the same distinctions in both systems:
- Proposed — under discussion; not normative.
- Accepted — explicitly approved; normative within the stated scope.
- Specified — a sufficiently precise technical requirement is documented.
- Implemented — inspectable code or configuration exists.
- Validated — the relevant tests or review have been executed and evidence is linked.
- Deprecated / Superseded — no longer current; migration or replacement reference is required.

Do not infer Implemented or Validated from an accepted decision, a documentation page, a diagram, or a successful documentation-only check.

## 6. Scope and independence

This policy governs the relationship between the RSL Notion knowledge base and this PRSL-AI Ecosystem Platform repository. It does not make this repository the implementation source for independent products such as Agent PRSL-AI or iRiel AI. Their own repositories and product specifications remain authoritative for their implementation and release state.

Canonical names must remain consistent. Use only the canonical iApps terminology for applications integrated into the iRiel experience.

## 7. Current alignment references

- Notion governance hub: [04 — Architecture, Standards & Domain Registry](https://app.notion.com/p/441724bfc15d8120930cc3bceb832097)
- GitHub documentation index: [docs/README.md](../README.md)
- GitHub architecture overview: [repository README](../../README.md)
- Open technical/documentation gaps: [Documentation Gap Register](../governance/documentation-gap-register.md)

## 8. Review and change control

Review this policy whenever the RSL documentation hierarchy, repository ownership, approval authority, or source-of-truth boundaries change. Any change to the authority model itself requires explicit approval and synchronized updates in Notion and GitHub.
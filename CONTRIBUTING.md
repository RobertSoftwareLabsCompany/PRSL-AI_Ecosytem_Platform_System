# Contributing

## Scope

This repository is the architectural and documentation source for the PRSL-AI Ecosystem Platform. Contributions should improve the accuracy, consistency, traceability, and usability of that material.

This repository is not the implementation source for independent products such as iRiel AI or Agent PRSL-AI. Product-specific code and internal specifications belong in their respective repositories.

## Before proposing a change

1. Read the root [README](README.md) and [documentation index](docs/README.md).
2. Check the [canonical terminology](docs/standards/terminology.md).
3. Review the [dependency rules](docs/architecture/dependency-rules.md) and [decision status](docs/governance/decision-status.md).
4. Check the [documentation gap register](docs/governance/documentation-gap-register.md).
5. For changes affecting identity, ownership, contracts, security, privacy, accessibility, or compatibility, propose or update an ADR.

## Documentation requirements

- Write normative technical documentation in English (US).
- Use canonical entity names and capitalization.
- Use **must** only for approved normative requirements; label unresolved designs as Proposed.
- Distinguish confirmed decisions, specifications, implementations, tests, and validations.
- Do not describe a component as implemented without an inspectable repository path or direct evidence.
- Do not claim tests or security reviews passed unless the corresponding run or review can be inspected.
- Include purpose, scope, non-goals, ownership, dependencies, failure behavior, privacy/security impact, and validation criteria where relevant.
- Keep relative Markdown links valid.
- Do not introduce provider-specific dependencies into provider-neutral contracts.
- Do not add credentials, tokens, private personal data, or secrets.

## Pull request expectations

A pull request should state:

- What changed and why.
- Which documents or architectural decisions are affected.
- Whether the change is editorial, a clarification, a proposed design, or a normative change.
- Any new assumptions or unresolved questions.
- Validation performed, including exact commands or checks and their results.

Keep changes focused and provide enough context for an independent reviewer to verify them.

## Architecture decision control

Changes that alter canonical identity, system ownership, dependency direction, security/privacy authority, public contracts, or constitutional invariants require an ADR.

An ADR remains Proposed until the responsible authority explicitly accepts it. A documentation edit alone must not silently change an accepted architectural decision.

## License and contributions

This repository is subject to the [Robert Software Labs Proprietary License](License). Submitting a contribution does not automatically transfer copyright or grant rights beyond applicable written terms. Contributors must have the right to submit the material and must identify relevant third-party licenses.

If contribution ownership or licensing terms are unclear, request clarification before submitting material that cannot be independently licensed or redistributed.

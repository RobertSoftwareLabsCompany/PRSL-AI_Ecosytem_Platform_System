# Security Policy

## Scope

This policy applies to suspected security vulnerabilities in the PRSL-AI Ecosystem Platform repository and artifacts maintained in this repository.

Product-specific vulnerabilities in Agent PRSL-AI, iRiel AI, or other independent systems should be reported through the security process designated by the respective product owner.

## Reporting a vulnerability

Do not publish exploitable details, credentials, personal data, or proof-of-concept code for an unpatched vulnerability in a public issue, discussion, pull request, or commit.

Use GitHub's **Private vulnerability reporting** feature for this repository if it is enabled. If that option is unavailable, use a verified private communication channel published by Robert Software Labs. Do not send sensitive details to an address or account unless its ownership has been independently verified.

This repository does not currently assert that private vulnerability reporting is enabled or that a staffed security response channel is operational. That operational status must be confirmed by the repository owner.

## Include in a report

Provide only information needed to reproduce and assess the issue safely:

- Affected repository path, component, or revision.
- Impact and security boundary involved.
- Preconditions and a concise reproduction description.
- Potential confidentiality, integrity, availability, privacy, or autonomy impact.
- Any known mitigation.

Avoid including real user data, live credentials, or unnecessary exploit payloads.

## Response and disclosure

The repository owner should acknowledge receipt, assess severity and impact, coordinate remediation, and agree on a disclosure timeline with the reporter.

No response-time commitment or coordinated disclosure service level is claimed until the organization formally assigns an owner and adopts one.

## Security status

The existence of this policy is not evidence of a completed threat assessment, deployed security controls, active vulnerability monitoring, or security certification. See [Security Boundaries](docs/security/security-boundaries.md) and the [Threat Modeling Baseline](docs/security/threat-model.md).

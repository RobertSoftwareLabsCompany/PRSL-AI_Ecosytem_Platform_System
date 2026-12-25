# Identity and Authorization Contract

- Status: Proposed
- Version: 0.1.0
- Approval: Pending security and architecture authority review

## Purpose
Define a provider-neutral authorization boundary without creating a universal identity provider or taking identity ownership from independent products.

## Ownership
- The requesting system authenticates its own principal.
- The resource-owning system remains authoritative for access to its resources.
- The platform may validate a scoped assertion or delegated authorization contract for platform-owned operations.
- Agent PRSL-AI, iRiel AI, external providers, and central accounts are not universal prerequisites.
- An identity assertion is not authorization.

## Authorization request
A request identifies principal (subject and issuer), action, resource and owning system, exact audience, contract ID/version, minimized policy context, unique requestId, issuedAt, and expiresAt. Secrets must not be copied into logs or audit records.

## Decision response
Return decision (allow/deny), stable reasonCode, policyVersion, matching requestId, bounded obligations, and expiry where caching is permitted. Bind the decision to principal, action, resource, audience, contract, and expiry.

## Enforcement
1. Authenticate at the boundary that owns the identity.
2. Authorize every protected operation.
3. Apply least privilege and default deny.
4. Verify audience, resource, action, contract version, and expiry.
5. Reject malformed, expired, mismatched, or unverifiable assertions.
6. Support revocation and policy changes; cache only with bounded semantics.
7. Do not accept registry discovery or adapter installation as a grant.
8. Minimize attributes and cross-boundary data.
9. Keep secrets out of logs, traces, metrics, client bundles, and fixtures.
10. Record decisions with policy version and correlation ID without unnecessary personal data.

## Failure behavior
Revoked or expired grant, unknown issuer/audience, missing resource owner, contract mismatch, or unavailable evaluator results in denial of protected operations. Audit sink failure requires a separately approved fail-safe policy; authorization must never be silently bypassed.

## Conformance tests
No assertion denies; expired assertion denies; wrong audience denies; out-of-scope resource denies; version mismatch rejects; revoked grant denies; evaluator failure denies; registry presence grants nothing; audit output contains no secrets.

## Undecided
No authentication protocol, token format, cryptographic algorithm, key custody model, credential store, or identity provider is selected. Those require threat modeling, runtime context, interoperability requirements, and approval.

## Status
This is a testable logical contract proposal, not an implemented authentication or authorization engine.

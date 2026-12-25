# Cross-System Integration Contract Template

> Template only. This file is not an active integration contract and grants no access or authorization.

## 1. Contract metadata

- Contract ID: `[namespace.contract-name]`
- Version: `[major.minor.patch]`
- Status: Proposed
- Provider system: `[canonical system name]`
- Consumer system: `[canonical system name]`
- Contract owner: `[responsible authority]`
- Last updated: `[YYYY-MM-DD]`

## 2. Purpose and scope

Describe the single integration purpose and the user or system outcome it supports.

### Explicit non-goals

List operations, data, and responsibilities that this contract does not expose.

## 3. Capability definition

- Capability identifier:
- Operation:
- Preconditions:
- Expected result:
- Idempotency:
- Rate or resource limits, if applicable:

## 4. Data contract

For every field, define:

| Field | Type | Required | Classification | Purpose | Retention |
|---|---|---:|---|---|---|
| `[field]` | `[type]` | [yes/no] | [classification] | [purpose] | [duration or rule] |

Do not include personal data unless necessary for the documented purpose.

## 5. Authorization

- Authenticating principal:
- Authorization authority:
- Required permission or capability:
- Scope and resource constraints:
- User consent requirement:
- Revocation behavior:
- Expiration behavior:

Discovery, connectivity, and contract compatibility do not grant authorization.

## 6. Security and privacy

- Trust boundaries:
- Data minimization:
- Encryption requirements:
- Secret handling:
- Audit events:
- Abuse and threat considerations:
- Failure-safe behavior:

## 7. Protocol and errors

- Transport and protocol:
- Request format:
- Response format:
- Error codes:
- Retry behavior:
- Timeout behavior:
- Cancellation behavior:

## 8. Compatibility and lifecycle

- Versioning policy:
- Backward compatibility:
- Deprecation policy:
- Migration path:
- Support window:

## 9. Validation

- Schema validation:
- Contract tests:
- Authorization tests:
- Privacy tests:
- Accessibility impact, where user-facing:
- Compatibility tests:
- Evidence links:

## 10. Approval

- Provider approval:
- Consumer approval:
- Security review:
- Privacy review:
- Effective date:

A contract becomes active only after the responsible authorities approve it and its implementation passes the required validation.

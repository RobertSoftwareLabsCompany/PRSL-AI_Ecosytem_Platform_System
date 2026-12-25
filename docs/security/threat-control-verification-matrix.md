# Threat Control Verification Matrix

- **Record:** SEC-TM-VERIFY-001
- **Status:** Verification requirements specified; product execution not performed
- **Related assessment:** [Platform Architecture Threat Assessment](platform-architecture-threat-assessment.md)

## 1. Evidence rule

Each test below is a required verification case. A control is not marked implemented or validated until an executable test, result, environment, revision, date, and reviewer are linked. Documentation presence is not test evidence.

## 2. Control matrix

| Control ID | Threats | Required behavior | Minimum verification case | Evidence status |
|---|---|---|---|---|
| SEC-01 Authorization enforcement | TM-01, TM-02 | Protected operation requires a scoped positive decision | Submit without grant, with wrong principal, wrong target, and policy-evaluation failure; all deny | Not executed |
| SEC-02 Delegation binding | TM-02, TM-07 | Preserve original principal, audience, purpose, resource, and delegation | Substitute each binding field and replay an expired grant; reject | Not executed |
| SEC-03 Product isolation | TM-03 | Platform/Agent cannot read or mutate iRiel-owned identity, state, or memory without explicit contract authorization | Attempt cross-product read/write using a valid but unrelated system identity; deny | Not executed |
| SEC-04 Consent and minimization | TM-04, TM-11 | Connection alone does not authorize transfer; only approved fields cross | Enable connection but omit operation consent; verify zero payload disclosure; then verify allowlisted fields only | Not executed |
| SEC-05 Untrusted provider data | TM-05 | Provider output cannot become trusted instructions or bypass schema validation | Supply malformed, oversized, injected, and unexpected response fields; reject or safely isolate | Not executed |
| SEC-06 Credential-vault isolation | TM-06, TM-09 | Identity APIs do not expose vault item data or cryptographic internals | Exercise identity API and inspect responses/logs for vault item/key material; assert no exposure | Not executed |
| SEC-07 Revocation | TM-01, TM-07 | Revoked capability no longer authorizes protected operation | Revoke a grant and repeat the same request; deny within the documented revocation bound | Not executed |
| SEC-08 Registry integrity | TM-08 | Registry writes are authenticated, reviewed, versioned, and traceable | Attempt unauthorized write, owner substitution, and stale-version update; reject or flag | Not executed |
| SEC-09 Supply-chain integrity | TM-10 | Workflow dependencies and release inputs are traceable and immutable where supported | Verify action pin, dependency inventory, secret scan, source revision, and artifact digest | Partially evidenced: documentation workflow action pin only |
| SEC-10 Memory lifecycle | TM-11 | Memory capture, access, export, and deletion follow user control and owning-product policy | Test explicit opt-in, scoped read, export, correction, deletion, and post-deletion retrieval | Not executed |
| SEC-11 Resource governance | TM-12 | Expensive work is bounded and cancellable | Exercise concurrency, timeout, retry storm, oversized payload, and cancellation | Not executed |
| SEC-12 Audit minimization | TM-13 | Events are useful without recording secrets or unnecessary personal data | Inject canary secrets and personal data; verify redaction and retention/access rules | Not executed |
| SEC-13 Accessible security parity | TM-14 | Accessibility modes do not weaken consent or authorization | Repeat protected flows using keyboard, screen reader, and alternative input; compare policy decisions | Not executed |
| SEC-14 Publication and rights notices | TM-15 | Public repository states license scope and third-party exceptions clearly | Verify repository notices, third-party inventory, contribution terms, and approved license revision | Documentation added; legal review open |

## 3. Required evidence record

For each executed case, record:

- Control ID and test identifier.
- Product, component, version, environment, and source revision.
- Preconditions and test data classification.
- Exact test command or procedure.
- Expected and actual result.
- Pass/fail/blocked status.
- Evidence URI or CI run.
- Reviewer and execution date.
- Defect reference and remediation status, if applicable.

## 4. Status meanings

- **Not executed:** no test evidence supplied.
- **Partially evidenced:** only the exact evidence stated exists; it must not be generalized.
- **Passed:** executable evidence exists for the named revision and environment.
- **Failed:** test demonstrates the requirement is not met.
- **Blocked:** execution is impossible because a prerequisite or environment is missing.

## 5. Scope limitation

This matrix is a verification specification. It does not represent a penetration test, runtime security test, or product certification.

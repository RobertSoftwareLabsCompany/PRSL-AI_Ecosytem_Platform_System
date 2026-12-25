# Platform Core Specification

- Status: Proposed
- Version: 0.1.0
- Scope: PRSL-AI Ecosystem Platform only
- Approval: Pending RSL architecture authority review

## Purpose
Define a minimal platform-owned Core boundary without absorbing independent product identity, personal state, agent runtime, or provider-specific behavior. This is a proposal; no executable Core is claimed.

## Responsibilities
1. Load and validate platform configuration.
2. Resolve platform capability and contract metadata.
3. Enforce platform-owned policy decisions before invoking protected operations.
4. Dispatch only to registered platform modules through declared interfaces.
5. Manage module registration, readiness, shutdown, and failure isolation.
6. Emit structured operational events without secrets or unnecessary personal data.
7. Expose health and readiness for platform-owned components.

## Explicit non-goals
- Own Agent PRSL-AI identity, runtime, memory, or policies.
- Own iRiel AI identity, personal state, memory, continuity, runtime, iApps, i.F.Ms, or Maestro Resonance.
- Become a universal identity provider, credential vault, or account prerequisite.
- Require an external AI provider or model.
- Treat discovery, connectivity, or registration as authorization.
- Execute arbitrary code or dynamically load untrusted modules.
- Claim a production integration gateway from an interface definition.

## Logical interfaces

| Interface | Input | Output | Required behavior |
|---|---|---|---|
| ConfigurationProvider | Platform configuration | Immutable validated snapshot | Reject invalid critical settings |
| ModuleCatalog | Module descriptors | Registered metadata | Reject duplicate IDs and incompatible versions |
| PolicyEvaluator | Principal, action, resource, context | Allow/deny with reason | Default deny |
| CapabilityDispatcher | Authorized operation and typed payload | Typed result or declared error | Re-check authorization at invocation |
| LifecycleManager | Lifecycle command | State transition | Enforce legal transitions and bounded shutdown |
| EventSink | Structured event | Acknowledgement or bounded failure | Redact secrets and minimize personal data |
| HealthProvider | Component identity | Health/readiness | Report degraded dependencies accurately |

These are logical contracts; language bindings, wire formats, storage, and deployment topology remain undecided.

## Lifecycle
Proposed states: discovered, validated, registered, ready, degraded, stopping, stopped, failed. Discovery and registration never grant permission. Invocation requires readiness and operation-specific authorization.

## Failure behavior
- Unknown module or operation: stable not-found error.
- Invalid descriptor or version mismatch: reject registration.
- Missing policy decision or evaluator outage: deny protected operations.
- Timeout: bounded timeout error and cancellation where supported.
- Module crash: isolate failure; unrelated modules remain available where isolation permits.
- Shutdown: reject new work, drain bounded in-flight work, then stop.
- Event sink failure: do not leak secrets; surface degraded health.

## Security and privacy
Default deny; authenticate at the owning system boundary; authorize each operation; minimize payload fields; enforce purpose limitation; never log credentials or raw sensitive payloads; do not treat registry metadata as authority.

## Acceptance criteria
1. Duplicate module IDs are rejected.
2. Unsupported contract versions are rejected.
3. Modules cannot be invoked before readiness.
4. Missing or unavailable policy decisions deny protected operations.
5. Out-of-scope principal/action/resource combinations are denied.
6. Invalid lifecycle transitions are rejected.
7. Module failure does not mark unrelated healthy modules failed.
8. Sensitive fields are excluded from logs.
9. Shutdown rejects new work and uses a bounded drain.
10. iRiel and Agent product state remain outside Core ownership.

## Decisions required
Approving authority; library/process/service deployment form; descriptor schema; supported runtime; health and event contracts; threat model and isolation guarantees.

## Status
The responsibility boundary is specified as a proposal. Approval, executable implementation, tests, and runtime evidence remain open.

# Dependency and Ownership Rules

## 1. Purpose

This document defines how the PRSL-AI Ecosystem Platform relates to independent systems without absorbing their identity, internal architecture, or lifecycle.

It is a platform-level boundary specification. It does not prescribe the internal dependency graph of a product.

## 2. Architectural layers

| Layer | Entity | Authority |
|---|---|---|
| Institutional | Robert Software Labs (RSL) | Governance, research, engineering stewardship, and approval of ecosystem direction |
| Platform | PRSL-AI Ecosystem Platform | Shared platform foundations, platform contracts, standards, and platform security boundaries |
| Agent | Agent PRSL-AI — Powered by Robert Software Labs | Its own agent identity, capabilities, runtime, policies, and lifecycle |
| Personal environment | iRiel AI — System Software & Personal Intelligence Environment | Its own personal identity, state, continuity, runtime, and product lifecycle |
| Product applications | iApps | Their dedicated application responsibilities within iRiel AI |
| Intelligence domain | i.F.Ms | The foundation-model domain within iRiel AI |

These layers describe responsibility and ownership, not necessarily deployment, process boundaries, or a mandatory runtime call graph.

## 3. Dependency direction

The following rules apply:

1. A consumer may depend only on a documented interface exposed by the provider.
2. A dependency must not grant the consumer ownership of the provider's internal state or lifecycle.
3. A shared platform contract must not import product-specific implementation details.
4. Product-specific logic must remain within the product that owns it.
5. Cross-system dependencies require an explicit contract, a defined purpose, and scoped authorization.
6. A product must not require Agent PRSL-AI merely because both are part of the same ecosystem.
7. The platform must not require a particular external provider, model vendor, cloud, or user account as a universal prerequisite.

## 4. iRiel boundary

iRiel AI remains an independent personal intelligence environment.

Its product-specific architecture includes iApps and i.F.Ms. Product-specific orchestration, including Maestro Resonance, belongs to the iRiel architecture and must not be reclassified as a PRSL-AI Platform Core component.

The PRSL-AI Platform may interoperate with iRiel only through an explicitly defined and authorized boundary. Shared standards or contracts do not transfer iRiel identity, memory, personal state, or runtime ownership to the platform.

Basic iRiel functionality must not be made dependent on account creation or external provider connections. Any optional account, provider, or integration flow must remain an explicit user choice within the iRiel product boundary.

## 5. Agent boundary

Agent PRSL-AI is an independent intelligent agent and platform ambassador.

It may use platform capabilities through contracts. It is not the platform itself, does not own the platform's governance, and is not a required intermediary for iRiel.

## 6. Provider boundary

External providers are replaceable resources. Provider-specific SDKs, credentials, protocols, and identifiers must be isolated behind adapters.

A provider must not become the authority for:

- Ecosystem or product identity.
- Product capabilities and policy.
- Personal memory or continuity.
- Authorization decisions belonging to the consuming system.
- Product lifecycle and portability.

## 7. Forbidden dependency patterns

The following patterns violate these boundaries:

- A shared platform module importing private product implementation code.
- An agent becoming a mandatory runtime dependency of the platform or iRiel without an approved contract.
- A provider SDK becoming a domain-level public contract.
- A registry entry being treated as permission to call a capability.
- A shared database or storage service silently becoming the owner of independent product state.
- Product-specific orchestration being relabeled as a platform-wide component without an explicit architecture decision.

## 8. Review checklist

Before approving a dependency, answer:

- Which system owns the capability?
- Which system consumes it?
- What exact contract is used?
- What data and operations cross the boundary?
- Where is authorization decided?
- Can the dependency be disabled or replaced?
- Does failure of the dependency break unrelated basic functionality?
- Does the dependency expose personal data or provider-specific details?
- What compatibility and lifecycle guarantees apply?

## 9. Status

The ownership and independence rules in this document record confirmed architectural constraints. Concrete module graphs, deployment dependencies, and executable enforcement mechanisms require separate implementation evidence.

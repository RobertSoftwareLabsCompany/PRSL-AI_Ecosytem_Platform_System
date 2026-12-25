# Canonical Terminology

## 1. Purpose

This glossary defines the canonical names and meanings used by PRSL-AI Ecosystem Platform documentation. Use these terms consistently in architecture diagrams, specifications, APIs, repository names, and public descriptions.

## 2. Institutional and ecosystem entities

| Canonical term | Definition | Usage rule |
|---|---|---|
| Robert Software Labs (RSL) | The organization responsible for institutional governance, research, and engineering | Use for the organization, not the platform runtime |
| PRSL-AI Ecosystem | The broader human-centered technology ecosystem developed by RSL | Use for the ecosystem as a whole |
| PRSL-AI Ecosystem Platform | The modular technology platform within the PRSL-AI Ecosystem | Refer to it as the Platform or the PRSL-AI Ecosystem Platform |
| Agent PRSL-AI — Powered by Robert Software Labs | The independent intelligent agent and platform ambassador | Refer to it as the Agent or Agent PRSL-AI, not as the Platform |

## 3. iRiel entities

| Canonical term | Definition | Usage rule |
|---|---|---|
| iRiel AI — System Software & Personal Intelligence Environment | The independent personal intelligence environment | Retain the full product designation in formal product references |
| iApps | Intelligent applications integrated into the iRiel experience | Do not create an alternative application category |
| i.F.Ms | iRiel Foundation Models | Use for the foundation-model domain within iRiel |
| Maestro Resonance | iRiel intelligence orchestration architecture | Do not classify it as a PRSL-AI Platform component |

## 4. Core architectural terms

| Term | Definition |
|---|---|
| Capability | A function a system can provide under its own authority |
| Adapter | A boundary component that translates between an internal contract and an external technology |
| Provider | An external service, model, vendor, or technology that may be used as a replaceable resource |
| Contract | A versioned agreement defining an interface, behavior, data, errors, and authorization expectations |
| Domain | A bounded area of responsibility with an identified owner |
| Domain Registry | The architectural registry intended to describe domain identity and metadata |
| Discovery | Finding that a system, domain, or capability exists |
| Authorization | A decision granting a specific actor permission to perform a scoped operation |
| Interoperability | The ability of independent systems to exchange information or invoke capabilities through defined contracts |

## 5. Normative distinctions

These statements are not interchangeable:

- Discovery is not authorization.
- Connectivity is not consent.
- Capability availability is not permission.
- Public repository visibility is not a software license.
- Documentation is not implementation.
- Implementation is not validation.
- Shared standards do not imply shared product ownership.
- An adapter does not become the owner of the capability it exposes.

## 6. Naming and writing rules

- Use canonical capitalization and punctuation from this glossary.
- Do not use abbreviations as formal names unless they are defined here or in an approved specification.
- Do not reuse one entity's name for another entity.
- Use English (US) for normative technical documentation.
- Mark unresolved terminology as Proposed rather than presenting it as canonical.

## 7. Change control

Changes to canonical entity names or definitions require an accepted ADR and updates to affected documents. Search the repository for prior terms before changing a canonical name.

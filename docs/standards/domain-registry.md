# Domain Registry

## 1. Purpose

The Domain Registry is an architectural reference for domain definitions, ownership boundaries, and interoperability across the PRSL-AI Ecosystem.

Its role is to make domain responsibilities explicit and reduce ambiguity between independent systems and shared platform foundations.

## 2. Confirmed scope

The repository establishes the Domain Registry as part of the ecosystem's standards and interoperability architecture.

The registry is associated with the ADP standards area. The exact expansion of ADP and the registry's normative schema are not yet established by the verified repository content.

## 3. Registry boundaries

The Domain Registry must not be treated as:

- An authorization mechanism.
- A runtime service by implication.
- A substitute for integration contracts.
- Proof that a registered domain has an implementation.
- Permission to access another domain's data or operations.

Domain discovery and authorization are separate concerns.

## 4. Proposed specification

A proposed record schema and lifecycle are documented in [Domain Registry Specification](domain-registry-specification.md), with a machine-readable [JSON Schema](domain-registry.schema.json). Both remain Proposed until approved.

## 5. Specification required before normative use

The following items remain to be formally specified:

- Canonical domain identifier format.
- Required and optional registry fields.
- Domain owner and stewardship representation.
- Domain description and responsibility boundaries.
- Relationships and dependencies between domains.
- Versioning and compatibility rules.
- Registration, review, and deprecation lifecycle.
- Validation rules and conformance tests.
- Machine-readable representation and publication mechanism.

These are specification work items, not claims that the corresponding registry features already exist.

## 6. Registry record status

No domain entries are declared normative by this document. Existing names in ecosystem documentation are architectural entities, not automatically validated registry records.

A registry entry must be published only after its identifier, owner, scope, lifecycle, and status have been reviewed and approved.

# Domain Registry Specification

- Status: Proposed
- Version: 0.1.0
- Approval: Pending architecture authority review
- Schema: domain-registry.schema.json

## Purpose and security boundary
Define versioned metadata for bounded domains and accountable owners. Registry records support documentation and discovery only. A record is not an identity credential, authorization grant, endpoint trust assertion, or permission to invoke a capability.

## Record fields
Each record requires schemaVersion, domainId, name, description, owner, lifecycle, version, responsibilities, nonGoals, dependencies, dataClassifications, contracts, createdAt, updatedAt, and source.

- domainId: stable lowercase dot-separated identifier matching ^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$
- lifecycle: proposed, active, deprecated, or retired
- version: semantic version
- dependencies: domainId plus relationship (requires, uses, integrates-with) and optional versionRange
- dataClassifications: public, internal, confidential, restricted
- contracts: contractId and version
- timestamps: RFC 3339
- source: canonical source reference

## Lifecycle
Proposed records are not approved for shared discovery. Active records require approval. Deprecated records require a replacement/migration reference. Retired records are no longer published as active. Registry steward and publication process must be assigned before production use.

## Validation and compatibility
Validate each record against the versioned JSON Schema; reject unknown schema versions and duplicate IDs; require owner and source; resolve dependencies or explicitly mark them external; review schema changes as versioned contract changes. Do not infer authorization from registry metadata.

## Illustrative record
This example is not a real approved registry entry.

~~~json
{
  "schemaVersion": "0.1.0",
  "domainId": "example.platform.catalog",
  "name": "Example Platform Catalog",
  "description": "Illustrative domain record.",
  "owner": "example.authority",
  "lifecycle": "proposed",
  "version": "0.1.0",
  "responsibilities": ["Maintain illustrative catalog metadata."],
  "nonGoals": ["Granting access to capabilities."],
  "dependencies": [],
  "dataClassifications": ["public"],
  "contracts": [],
  "createdAt": "2026-12-25T00:00:00Z",
  "updatedAt": "2026-12-25T00:00:00Z",
  "source": "https://example.invalid/architecture"
}
~~~

## Open governance decisions
Assign registry steward; approve identifier namespace and ownership proof; decide publication review; define external dependency resolution; approve compatibility and deprecation windows.

## Status
The proposal and schema make record structure testable. They do not establish an approved production registry, populated domain entries, registry service, or authorization system.

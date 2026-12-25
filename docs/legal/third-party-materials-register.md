# Third-Party Materials Register

- **Status:** Inventory template published; repository-wide legal inventory not yet verified
- **Purpose:** Track all externally owned materials distributed, referenced, or incorporated in this repository.

## 1. Inventory rules

Record direct and transitive dependencies where applicable, copied code, code excerpts, images, fonts, icons, datasets, documentation excerpts, generated assets with external terms, and workflow actions.

A GitHub Action pin is a supply-chain reference, not a complete license inventory. The current documentation workflow pins `actions/checkout` to a full commit SHA; its upstream license and notice obligations must be included in the full inventory review.

Do not infer that no third-party material exists from an empty table.

## 2. Required fields

| Field | Required information |
|---|---|
| Material ID | Stable internal identifier |
| Name and version | Exact upstream project/asset and version or revision |
| Source | Canonical upstream URL |
| License | SPDX identifier or exact license name; use Unknown until verified |
| Location | Repository path and usage |
| Type | Dependency, code excerpt, image, font, dataset, documentation, action, or other |
| Modified | Whether the material was changed |
| Obligations | Attribution, notice, source disclosure, patent, copyleft, or other requirements |
| Compatibility | Review against RSL-PL 1.1 publication model |
| Evidence | License text, notice file, review record, or approval |
| Status | Unreviewed, Compatible, Restricted, Replaced, or Approved exception |

## 3. Current inventory state

No complete repository-wide third-party materials audit has been executed as part of this documentation change. Therefore, no item is marked Compatible or Approved solely on assumption.

| Material ID | Name/version | Location | License | Status |
|---|---|---|---|---|
| TPR-001 | `actions/checkout` v4.2.2, pinned commit `11bd71901bbe5b1630ceea73d27597364c9af683` | `.github/workflows/docs-validation.yml` | Not independently recorded in this register | Unreviewed |

The entry above is identified from the existing workflow configuration. It is not a complete inventory of its transitive dependencies or all materials in the repository.

## 4. Review procedure

1. Enumerate repository files and dependency manifests.
2. Identify copied, embedded, generated, and externally hosted assets.
3. Resolve exact versions/revisions and retrieve their license and notice files.
4. Record direct and transitive obligations.
5. Compare obligations with the intended proprietary/source-available distribution.
6. Escalate ambiguity or incompatibility to the rights holder/legal reviewer.
7. Add required notices or replace the material before release.
8. Re-run the inventory when dependencies or assets change.

## 5. Approval boundary

Engineering can enumerate materials and record their declared licenses. A legal reviewer or authorized rights holder must decide whether obligations are compatible with the repository's intended publication and licensing model.

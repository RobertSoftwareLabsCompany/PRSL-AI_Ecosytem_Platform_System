# Decision and Implementation Status

## 1. Purpose

This document establishes how architectural statements are classified in the PRSL-AI Ecosystem Platform repository. It prevents proposed designs from being mistaken for approved standards or completed implementations.

## 2. Status vocabulary

| Status | Meaning | Evidence required |
|---|---|---|
| Confirmed | Explicitly established architectural direction or constraint | A recorded user or institutional decision |
| Specified | Formally documented with scope, behavior, interfaces, and constraints | An approved specification |
| Implemented | Present in source code or configuration | Repository path and relevant implementation |
| Tested | Executed through an identified test process | Test command or run and its result |
| Validated | Reviewed against its acceptance criteria and relevant constraints | Validation record and evidence |
| Proposed | Candidate design not yet approved as normative | Explicit proposal record |
| Deprecated | Previously accepted item no longer current | Superseding decision and migration guidance |

A single item can have multiple statuses. For example, an architectural direction can be Confirmed while its implementation remains Proposed or not yet implemented.

## 3. Current confirmed architectural direction

The following are confirmed at the ecosystem architecture level:

- Robert Software Labs is the institutional governance, research, and engineering organization.
- PRSL-AI Ecosystem Platform is the modular technology platform.
- Agent PRSL-AI is an independent intelligent agent and platform ambassador.
- iRiel AI is an independent System Software & Personal Intelligence Environment.
- iApps are the current application designation within the iRiel experience.
- i.F.Ms identify the iRiel Foundation Models domain.
- Accessibility and Inclusion with Privacy by Default is the constitutional invariant.
- Human First. Privacy By Default. Technology Adapters. is the concise ecosystem principle.
- Systems retain their identities and lifecycles while interoperating through explicit contracts.
- External providers are replaceable resources, not architectural owners of system capabilities.
- Discovery of a capability does not itself authorize its use.

## 4. Items not established by this repository

Unless separately specified and evidenced, this repository does not claim that the following are implemented:

- Platform Core runtime or executable orchestration engine.
- A production integration gateway or service.
- A complete ADP specification.
- A machine-readable Domain Registry schema or populated registry.
- A complete authentication, authorization, or policy engine.
- A provider adapter implementation.
- A deployment topology or production infrastructure.
- A completed automated test or security validation suite.

## 5. Evidence requirements

Implementation claims must point to source paths, commits, test results, or validation records.

A README description, diagram, directory name, roadmap entry, or proposed specification is not sufficient evidence that software is implemented.

When evidence is unavailable, use wording such as "defined", "documented", "proposed", or "not yet verified" rather than "implemented", "available", or "validated".

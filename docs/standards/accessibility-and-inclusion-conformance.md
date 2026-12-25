# Accessibility and Inclusion Conformance

- Status: Proposed
- Version: 0.1.0
- Proposed web baseline: WCAG 2.2 Level AA
- Approval: Pending architecture authority and product-scope review

## Purpose and scope
Translate the constitutional invariant Accessibility and Inclusion with Privacy by Default into measurable criteria for platform-owned interfaces, documentation, and integration contracts. Apply to web interfaces and documentation; native and non-web interfaces require a platform-specific mapping. This proposal is not legal advice or a product certification.

## Perceivable
- Provide text alternatives for meaningful non-text content.
- Preserve semantic structure and reading order.
- Meet adopted text and non-text contrast targets.
- Never communicate state through color alone.
- Support text resizing and reflow without loss of functionality.

## Operable
- All interactive functionality is keyboard operable.
- Keyboard focus is visible and not obscured.
- Time-based content has appropriate pause, stop, or timing controls.
- Avoid single-modality interaction requirements.
- Expose accessible names, roles, states, and instructions.

## Understandable
- Identify page language and language changes.
- Use predictable navigation and consistent identification.
- Label form controls and provide actionable error descriptions.
- Explain irreversible or high-impact actions before confirmation.

## Robust
- Use semantic structures and interoperable accessibility semantics.
- Expose control names, roles, values, and states to assistive technology.
- Test representative browser, OS, keyboard, and screen-reader combinations.

## Inclusion and autonomy
- Do not require voice, vision, hearing, fine motor precision, or a single language where an equivalent path is feasible.
- Provide alternatives for time-sensitive and modality-specific interactions.
- Do not require account creation or external provider connection for unrelated basic functionality.
- Explain privacy, consent, and data-sharing consequences before action.
- Do not use assistive technology or accessibility preferences as tracking signals or grounds for capability denial.

## Verification matrix

| Area | Automated evidence | Manual evidence |
|---|---|---|
| Semantics | HTML/accessibility lint | Screen-reader landmark and heading review |
| Keyboard | Automated focus checks | Complete keyboard-only task walkthrough |
| Contrast | Contrast analyzer | Review focus, states, and non-text controls |
| Forms | Label/name checks | Error recovery and instructions |
| Zoom/reflow | Responsive viewport checks | 200% zoom and narrow viewport review |
| Assistive technology | Automated scan | Screen-reader and platform checks |
| Privacy | Static review of attributes/events | Verify preferences do not leak sensitive data |

Automated scans alone cannot establish conformance.

## Acceptance criteria
A web workflow is validated only after WCAG criteria are mapped, automated findings triaged, keyboard completion demonstrated, screen-reader controls reviewed, zoom/reflow and contrast tested, critical findings fixed or explicitly accepted, and environment/version/date evidence recorded.

## Open decisions
Confirm WCAG 2.2 AA as platform web baseline; identify native, voice, and non-web standards; assign accessibility reviewer and exception authority; define language and assistive-technology test matrix.

## Status
This is a measurable proposed baseline. No product has been tested or certified by this specification.

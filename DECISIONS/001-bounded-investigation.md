# 001: Make The Investigation Bounded And Inspectable

**Status:** Accepted
**Date:** July 12, 2026

## Context

An AI system can make incident investigation faster by gathering signals across product analytics, behavioral events, service health, and issue history. The product risk is not only an incorrect answer. It is an incorrect answer presented with enough confidence and automation that a user mistakes it for an operational decision.

The interface therefore needs to help a user answer four questions:

1. What is the agent allowed to do?
2. Which evidence supports or conflicts with its hypothesis?
3. What remains unknown?
4. Who owns the next action?

## Decision

The workbench uses a staged investigation with visible boundaries:

- The user chooses a scenario and sees the agent's read-only permission.
- The agent exposes its source plan before execution.
- Evidence is labeled as observation, contradiction, or unknown instead of flattened into a summary.
- Confidence is expressed as a band, not a precise percentage, when a source is unavailable.
- The agent drafts an escalation but cannot route it without explicit human approval.
- The reviewer can return to evidence or close without a diagnosis.

## Alternatives Considered

### Conversational answer only

Rejected because a prose response hides the sequence of evidence gathering, makes provenance harder to scan, and encourages the final claim to dominate missing evidence.

### Fully autonomous escalation

Rejected because the synthetic investigation has incomplete telemetry and because assigning operational ownership is an accountable human decision.

### Numeric confidence score

Rejected because a percentage would imply calibration the prototype does not possess. The qualitative band communicates useful direction without false precision.

## Consequences

- The interface is slower than a one-click answer, but the delay creates an inspectable trust boundary.
- Users can distinguish a failed source from a healthy result instead of assuming the agent filled the gap correctly.
- The system preserves a legitimate inconclusive outcome.
- Any production implementation would still need identity, authorization, source-level audit logs, evaluation data, and calibrated confidence behavior. This prototype does not claim those capabilities.

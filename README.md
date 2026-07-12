# AI Investigation Workbench

An interactive product study for bounded AI investigations, evidence-aware reasoning, and human approval.

**[Open the live workbench](https://kevinastuhuaman.github.io/ai-investigation-workbench/)**

![The workbench's human review state, showing an accountable owner, an impact range, an evidence-based diagnosis, and explicit review actions](public/assets/workbench-review.png)

## The Product Question

How should an AI agent investigate a high-stakes product incident when its evidence is incomplete and a human remains accountable for the next action?

The workbench makes the answer inspectable. Before execution, the user sees the agent's scope, approved sources, and permissions. During the investigation, the interface separates observations, inferences, contradictions, and unknowns. The agent can draft a handoff, but only a person can route it.

## Try The Flow

1. Choose one of three fictional commerce incidents.
2. Inspect the read-only plan before running it.
3. Review the evidence, including a failed source and a contradiction.
4. Evaluate the bounded hypothesis and its confidence band.
5. Approve the handoff, request more evidence, or close it as inconclusive.

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:4321/ai-investigation-workbench/`.

## Product Decisions

| Decision | Why it matters |
| --- | --- |
| Show the plan before execution | Users should understand what the agent will read and compute before it runs. |
| Use read-only permissions | The investigation cannot silently mutate a production system. |
| Separate evidence types | Observations, inferences, contradictions, and unknowns should not collapse into one confident answer. |
| Use a confidence band | Incomplete evidence does not justify false numerical precision. |
| Require human routing | The agent assembles evidence; an accountable person owns the operational action. |
| Preserve an inconclusive outcome | A trustworthy system must be able to stop without manufacturing certainty. |

The fuller rationale lives in [`DECISIONS/001-bounded-investigation.md`](DECISIONS/001-bounded-investigation.md).

## Verification

```bash
npm test
```

The test suite builds the static site and runs the complete approval path, inconclusive path, scenario switching, accessibility scan, and horizontal-overflow check in desktop and mobile Chromium.

## Public-Safe Boundary

This is an original interface built with fictional commerce data. It does not reproduce any employer's interface, source code, prompts, internal tools, architecture, customer data, transaction data, or visual assets. See [`IP-NOTICE.md`](IP-NOTICE.md).

## Stack

Astro, TypeScript, Lucide, Playwright, and axe-core. Original code is available under the MIT License.

## Author

Kevin Astuhuaman | [Portfolio](https://portfolio.kevinastuhuaman.com) | [GitHub](https://github.com/kevinastuhuaman) | [LinkedIn](https://www.linkedin.com/in/kevinastuhuaman/)

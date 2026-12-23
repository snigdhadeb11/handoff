# Handoff | Product brief and review

## Hypothesis
A café lead may assume an incoming colleague has seen an equipment issue simply because it was written down. Separating acceptance from completion should make uncertainty visible. This hypothesis needs field research.

## Roles and journey
Outgoing lead records a fault, owner and next action → incoming lead reviews urgent work → named owner accepts → owner completes or leaves it open → next shift reassesses it.

## Alternatives
[Connecteam's report template](https://au.connecteam.com/wp-content/uploads/2023/08/End-of-Shift-Report-Template.pdf) captures unfinished work and maintenance. [Trello](https://trello.com/en/guide/create-project) uses cards for individual work. Handoff narrows the workflow to an explicit acknowledgment at each shift boundary. A paper log can remain simpler where staff share no device.

## Priorities
|Priority|Requirement|Release check|
|---|---|---|
|P0|Clear responsibility|Every task has a title, action and assigned name.|
|P0|No implied acceptance|Block completion until acknowledgment. Editing resets it.|
|P0|Continuity|Carry only unfinished items forward with acknowledgment cleared.|
|P1|Portable handover|Show snapshot preview before replacing local data.|
|Later|Verified roles, conflict resolution and multi-location history|Validate whether file transfer is the main barrier first.|

## Proposed test
Use six fictional handovers with paired roles. Alternate a written checklist and Handoff, changing tasks between conditions. Ask who owns each unresolved task, what comes next and what still needs acknowledgment. Do not coach people through the interface.

Primary measure = urgent items correctly acknowledged by the intended owner within five minutes / urgent items handed over. Count distinct items per shift. Also record incorrectly closed tasks and median handover time. A facilitator verifies the person because prototype identities are simulated.

Record anonymous session ID, condition, urgency, assigned role, acceptance time, correct action and observed confusion. If a participant closes work merely to acknowledge it, change the labels before extending the workflow. If imported files overwrite newer work in testing, prioritize version conflicts ahead of analytics.

## Evidence and resume language
Seven automated checks cover the task model and file structure. No customer outcome is measured.

Designed and shipped a shift handover prototype with explicit task acceptance, carry-over rules and a pilot plan for measuring missed urgent work.

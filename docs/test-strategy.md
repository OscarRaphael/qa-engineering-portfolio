# Risk-based test strategy

Scope: ServeRest API and SauceDemo checkout. Demo environments only; no production data.

| Risk | Impact | Likelihood | Priority | Coverage |
|---|---|---|---|---|
| R1 Invalid authentication | High | Medium | P0 | Login negative and valid login |
| R2 Unauthorized product creation | High | Medium | P0 | Missing token and non-admin |
| R3 Duplicate user | High | Medium | P0 | User lifecycle |
| R4 Checkout regression | High | Medium | P0 | Web checkout |
| R5 Stock inconsistency | High | Medium | P0 | Cart cancellation (planned) |
| R6 Slow API | Medium | Medium | P1 | k6 thresholds |

Entry: environment reachable, contract reviewed, isolated test data. Exit: critical scenarios pass, no unresolved critical defects, evidence attached; exceptions require explicit risk acceptance.

## Exploratory charters
- Explore cart stock boundaries and cancellation for 30 minutes.
- Explore checkout validation and navigation for 30 minutes.
Record environment, observations, evidence and follow-up. These sessions are planned, not executed.

## Defect report template
Title; environment/build; severity and priority; preconditions; reproduction steps; expected/actual result; sanitized evidence; reproducibility.

## Traceability
R1 → login.cy.js; R2/R3 → lifecycle.cy.js; R4 → checkout.spec.ts; R6 → performance/serverest.js. R5 remains a coverage gap until implemented.

# BrewHub program progress

Single source of truth for the Kotlin and Spring Boot senior backend program. Updated by the mentor at the end of every session. Gate results are recorded only after Huy demonstrates them.

## Current position

- **Phase:** 0 — Logical thinking and problem decomposition
- **Module:** 0.3 — Decomposition and pseudocode (G1)
- **Next action:** Gate 2 katas for 0.3 (small katas, coffee domain).
- **Open BrewHub PRs:** none
- **Started:** 2026-12-12

Status values: `Not started` · `Learning` · `G1` (explain-back passed) · `G2` (katas passed) · `Verified` (used correctly in a merged BrewHub PR)

## Modules

| Module | Topic | Status | Last touched | Notes |
| --- | --- | --- | --- | --- |
| 0.1 | Reading code like a machine | G2 | 2026-12-16 | Gate 1 passed 2026-12-14. Gate 2 passed 2026-12-16: nested-call stack (1 blank fixed), loop with continue/break, debug off-by-one. Gate 3 waits for the first BrewHub PR (Phase 0 has no milestone). |
| 0.2 | Boolean logic and conditions | G2 | 2026-12-16 | Gate 1 and Gate 2 passed 2026-12-16 (truth tables, De Morgan, guard-clause refactor, debug kata). Gate 3 waits for the first BrewHub PR. |
| 0.3 | Decomposition and pseudocode | G1 | 2026-12-30 | Gate 1 passed 2026-12-30 (one prompt needed for the input/output step). Gate 2 katas next. |
| 0.4 | Edge cases and test thinking | Not started | | |
| 0.5 | Core data structures and complexity | Not started | | |
| 1.1 | Kotlin basics and null safety | Not started | | |
| 1.2 | Functions, lambdas, extensions, scope functions | Not started | | |
| 1.3 | Classes, objects and the OOP pillars | Not started | | |
| 1.4 | Interfaces, abstract classes, composition | Not started | | |
| 1.5 | Data, enum, sealed and value classes | Not started | | |
| 1.6 | Collections and functional style | Not started | | |
| 1.7 | Generics and error handling | Not started | | |
| 1.8 | Coroutines basics | Not started | | |
| 2.1 | SOLID principles | Not started | | |
| 2.2 | Creational patterns | Not started | | |
| 2.3 | Structural patterns | Not started | | |
| 2.4 | Behavioral patterns | Not started | | |
| 2.5 | Clean code and refactoring | Not started | | |
| 2.6 | Domain modelling (DDD-lite) | Not started | | |
| 3.1 | Dependency injection and bean lifecycle | Not started | | |
| 3.2 | Configuration and profiles | Not started | | |
| 3.3 | Spring MVC request lifecycle | Not started | | |
| 3.4 | REST API design | Not started | | |
| 3.5 | Error handling | Not started | | |
| 3.6 | AOP and proxies | Not started | | |
| 4.1 | SQL fundamentals | Not started | | |
| 4.2 | Schema design and normalization | Not started | | |
| 4.3 | Indexes and query performance | Not started | | |
| 4.4 | Transactions, isolation and locking | Not started | | |
| 4.5 | Migrations | Not started | | |
| 4.6 | JPA and Hibernate | Not started | | |
| 4.7 | @Transactional in Spring | Not started | | |
| 5.1 | Testing strategy | Not started | | |
| 5.2 | Spring Security | Not started | | |
| 5.3 | Authorization design (RBAC, multi-tenancy) | Not started | | |
| 5.4 | Application security (OWASP) | Not started | | |
| 5.5 | Real-time: WebSockets and SSE | Not started | | |
| 5.6 | Integrating external services | Not started | | |
| 6.1 | Distributed-systems fundamentals | Not started | | |
| 6.2 | Redis | Not started | | |
| 6.3 | Kafka fundamentals | Not started | | |
| 6.4 | Event-driven design with Kafka | Not started | | |
| 6.5 | Reliable messaging patterns | Not started | | |
| 6.6 | Resilience patterns | Not started | | |
| 6.7 | Concurrency on the JVM | Not started | | |
| 7.1 | Application architecture | Not started | | |
| 7.2 | Modular monolith vs microservices | Not started | | |
| 7.3 | System design method | Not started | | |
| 7.4 | Data architecture at scale | Not started | | |
| 7.5 | ADRs and RFCs | Not started | | |
| 8.1 | Containers | Not started | | |
| 8.2 | Kubernetes | Not started | | |
| 8.3 | CI/CD | Not started | | |
| 8.4 | Release strategies | Not started | | |
| 8.5 | Observability | Not started | | |
| 8.6 | Performance engineering | Not started | | |
| 8.7 | Incidents and on-call | Not started | | |

## Phase exams

| Phase | Result | Date | Notes |
| --- | --- | --- | --- |
| 0 | | | |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |

## BrewHub milestones

| Milestone | Phase | Status | Release tag | PRs |
| --- | --- | --- | --- | --- |
| M0 Domain core | 1 | Not started | | |
| M1 Patterned domain | 2 | Not started | | |
| M2 API v1 | 3 | Not started | | |
| M3 Persistence | 4 | Not started | | |
| M4 Secure and live | 5 | Not started | | |
| M5 Event-driven | 6 | Not started | | |
| M6 Architecture review | 7 | Not started | | |
| M7 v1.0 release | 8 | Not started | | |

## Watchlist

Recurring slips and weak spots, with the module they belong to. Blocking misunderstandings are marked **(blocking)** until re-tested.

- 0.1/0.2: "started and not yet returned" vs "declared and not yet run" for call-stack frames; came back as a recall error on 2026-12-16 and passed after a short kata. Recall the 0.1 card before any stack question. Passed a cold recall on 2026-12-30 after a two-week break (3 frames, returned function left out).
- 0.3: leaves out an input the function needs (`waitDrinks` without the barista count). Check: compute each function by hand using only its "input" column.
- 0.3: rounding direction; wrote "take the integer part" where the spec said round up. Fixed after a hand run with a remainder.
- 0.2: explaining De Morgan as algebraic "distribution"; the operator flips (`&&` to `||`), which algebra does not do. Applies it correctly in code.
- 0.2: writes `&` where Kotlin uses `&&`; skipped writing steps before a refactor kata (Huy asked to skip steps for small katas).

- 0.1: call stack snapshot (cleared 2026-12-13, passed a fresh 3-frame moment with no example). Residual slips: leaves out a frame's parameters; writes a line's future result as if it already ran (stopped AT a line means it has not run yet). Seen 3 times, still appeared in Gate 2 kata 1.
- 0.1: a function sees only its own frame; a parameter is a copy in a new frame (cleared 2026-12-13, explained correctly after correction).
- 0.1: reads code approximately instead of character by character (string template output, spaces, parameter names). Seen twice; fixed on the second try.
- 0.1: says "call" when a frame is created and "return" for the same thing; in recursion nothing returns, so each call keeps its frame.
- 0.1: says "reference" for a returned value; "callstack" for a frame.

## Session log

Newest first. One line per session: date, what was covered, result.

- 2026-12-30 — Recall of 0.1 and 0.2 cards passed. 0.3 taught (hand run, pseudocode, splitting into functions). Gate 1 passed; 0.3 is now G1.
- 2026-12-16 — 0.2 truth tables, De Morgan, guard clauses. Gate 1 and Gate 2 passed in one session; 0.2 is now G2.
- 2026-12-16 — 0.1 Gate 2 passed (3 katas: nested-call stack, loop with continue/break, debug off-by-one). 0.1 is now G2.
- 2026-12-14 — 0.1 Gate 1 explain-back: passed after one re-test (recursion fills the stack; first answer said it runs forever). Feedback from Huy noted: grade mechanism, not language trivia.
- 2026-12-13 — 0.1 trace tables, loops with continue/break, call stack. Trace 1 and 3 passed, call stack needed a worked example. Watchlist has two blocking items. Gate 1 not taken.
- 2026-12-12 — Program set up; BrewHub folder and progress tracking created. Earlier `kotlin-mastery` exercises are not counted toward gates.

# BrewHub program progress

Single source of truth for the Kotlin and Spring Boot senior backend program. Updated by the mentor at the end of every session. Gate results are recorded only after Huy demonstrates them.

## Current position

- **Phase:** 0 — Logical thinking and problem decomposition
- **Module:** 0.1 — Reading code like a machine (Learning)
- **Next action:** Re-test call-stack snapshot on a fresh moment with no example, then Gate 1 explain-back for 0.1
- **Open BrewHub PRs:** none
- **Started:** 2026-12-12

Status values: `Not started` · `Learning` · `G1` (explain-back passed) · `G2` (katas passed) · `Verified` (used correctly in a merged BrewHub PR)

## Modules

| Module | Topic | Status | Last touched | Notes |
| --- | --- | --- | --- | --- |
| 0.1 | Reading code like a machine | Learning | 2026-12-13 | Trace tables and loops passed. Call stack passed only after a worked example. Gate 1 not yet taken. |
| 0.2 | Boolean logic and conditions | Not started | | |
| 0.3 | Decomposition and pseudocode | Not started | | |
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

- **(blocking)** 0.1: call stack is a snapshot of calls started and not yet returned, not a history of all calls. Same mistake 3 times; passed only after a worked example. Re-test on a fresh moment with no example.
- **(blocking, cleared once re-tested)** 0.1: a function sees only its own frame's variables; a parameter is a copy in a new frame. Said "withOatMilk reads drinkPrice's frame", then answered correctly after correction.
- 0.1: reads code approximately instead of character by character (string template output, spaces, parameter names). Seen twice; fixed on the second try.
- 0.1: says "reference" for a returned value; "callstack" for a frame.

## Session log

Newest first. One line per session: date, what was covered, result.

- 2026-12-13 — 0.1 trace tables, loops with continue/break, call stack. Trace 1 and 3 passed, call stack needed a worked example. Watchlist has two blocking items. Gate 1 not taken.
- 2026-12-12 — Program set up; BrewHub folder and progress tracking created. Earlier `kotlin-mastery` exercises are not counted toward gates.

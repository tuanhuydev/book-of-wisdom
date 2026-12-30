# Gotcha cards — Phase 0: Logical thinking

One card per sub-topic, 3 to 6 lines, appended as modules clear. Plain words first, the precise term in parentheses.

## 0.1 Reading code like a machine

- The call stack is a photo of one moment, not a diary: it holds only calls that have started and not yet returned (active frames). A function that already returned is gone; one that has not been called yet is not there.
- Call = a new box goes on top (push a frame). Return = the top box comes off and its value goes into the box below (pop).
- Same name, different boxes: each call has its own copy of its variables (local scope per frame). A parameter is a copy of the value, so changing it never changes the caller's variable (pass by value).
- A loop condition is checked one more time than the body runs. `continue` skips the rest of this pass; `break` leaves the loop.
- Predict output character by character, including spaces and brackets; do not round it to "about right".
- Recursion without a stopping case never returns, so no frame is ever removed and the stack fills up (stack overflow). A `while (true)` loop runs forever too, but with one frame, so it does not.
- Why the stack is last-in, first-out: the caller waits for the callee's result, so the newest call must finish first (LIFO because of dependency, not just by definition).
- "Stopped at line X" means line X has not run yet: write only values that already exist, and use `?` for the rest. A parameter holds what was passed in (e.g. "L"), not what the function will return.
- Off-by-one in a loop: check the starting index and the stop condition against the first and last element before trusting the output.

## 0.2 Boolean logic and conditions

- `&&` needs both sides true (AND), `||` needs at least one (OR). So `false && false` is false; only `false || false` is false for OR. In Kotlin it is `&&`, not `&`.
- De Morgan: pull a `!` inside a bracket, flip each side and flip the operator. `!(a && b)` is `!a || !b`; `!(a || b)` is `!a && !b`. (Unlike algebra, the operator changes.)
- Guard clause: reject the bad cases first and `return` early, so the happy path stays flat. Order matters: the first guard that matches wins (closed beats queue full), and later guards can assume the earlier ones were false.
- Tests that don't cover an input hide ordering bugs; find an input where two guards are both true.

## 0.3 Decomposition and pseudocode

- Order of work: what goes in and out, run one example by hand, write the steps in plain words, split into functions, then code (inputs/outputs, worked example, pseudocode, decomposition).
- Each line of the hand run becomes one step. The order of steps can change the result: round then double is not double then round.
- Pick a hand-run number that leaves a remainder; a number that divides evenly hides rounding bugs. "Drop the remainder" rounds down, and `Int / Int` in Kotlin does that too; "round up" is a different rule.
- One function answers one question (single responsibility); a last function only combines the answers. When one rule changes, one function body changes.
- Missing-input check: compute the function by hand using only its parameters. If you have to look elsewhere, a parameter is missing.

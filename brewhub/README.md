# BrewHub

BrewHub is the capstone project of the Kotlin and Spring Boot senior backend program: a coffee chain platform where customers order ahead, baristas work a live queue, managers run stores, and the chain runs loyalty and flash sales.

It is built in 8 milestones (M0 to M7), one per program phase, and every milestone ships as a tagged release. The full program lives in the doc "Kotlin and Spring Boot senior backend program".

## Rules

- **No AI coding.** Every line of code in this folder is written by Huy. No Copilot, Cursor, AI autocomplete or pasted AI output. The mentor reviews, questions and grades, and never writes code here.
- **Scope.** The mentor works only inside `brewhub/` (plus the `brewhub.md` PR template). The other folders in this repo are separate tracks and are not touched.
- **Small tasks stay in chat.** Traces, katas and design drills are done inline in the chat. Their results are logged in `PROGRESS.md`, not committed as code.
- **BrewHub work goes through pull requests.** Every milestone change is a PR that gets a strict senior review before it merges.

## Folder layout

```
brewhub/
  README.md        this file
  MENTOR_INSTRUCTIONS.md  the Claude Project instructions for the mentor (paste into the Project)
  PROGRESS.md      single source of truth for where the program stands
  notes/           gotcha cards, one file per phase (gotcha-phase-0.md, ...)
  docs/            specs, RFCs and ADRs (from M1 onward)
  ...              the Gradle project itself, created by Huy as the first task of M0
```

## Session workflow

**At the start of every chat session, the mentor:**

1. Reads `brewhub/PROGRESS.md` on `main`.
2. Checks open pull requests whose branch starts with `brewhub/`.
3. Reads the last 10 commits touching `brewhub/`.
4. Tells Huy in 2 to 3 lines where things stand and what is next, then continues from there.

**At the end of every session, the mentor:**

1. Updates `PROGRESS.md`: module status, gate results, watchlist, a new session log line.
2. Appends any new gotcha card to `notes/gotcha-phase-N.md`.
3. Commits directly to `main`, touching only `brewhub/PROGRESS.md` and `brewhub/notes/`, with a message like `progress(brewhub): 0.2 Gate 2 passed`.

The commit history of `PROGRESS.md` is the full learning log. Gate results are only written by the mentor after Huy demonstrates them; self-reports never count.

## Pull request workflow

1. Branch from `main` as `brewhub/<milestone>-<short-topic>`, for example `brewhub/m0-loyalty-card`.
2. Keep each PR under about 400 changed lines.
3. Open the PR with the BrewHub template: add `?template=brewhub.md` to the compare URL, or copy `.github/PULL_REQUEST_TEMPLATE/brewhub.md` into the description.
4. Title format: `[BrewHub] M0: Loyalty card with invariants`.
5. Tell the mentor the PR number in chat. The mentor posts a review on GitHub. Each comment starts with `[Mentor]` and a label:
    - `blocking`: must be fixed before merge (wrong mechanism, bug, missing test, broken design rule)
    - `suggestion`: worth doing, your call with a reason
    - `nit`: style or naming, cheap to fix
6. Push fixes as new commits (no force-push during review), reply to each comment, and ask for a re-review.
7. When the mentor comments `[Mentor] Ready to merge`, Huy merges with a squash merge.

The mentor's comments are posted through Huy's GitHub account, so they show his name; the `[Mentor]` prefix marks them.

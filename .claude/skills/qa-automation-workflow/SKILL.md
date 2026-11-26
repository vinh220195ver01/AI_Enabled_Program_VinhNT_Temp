---
name: qa-automation-workflow
description: "Orchestrator for the whole QA automation pipeline. Takes a URL (optionally with a focus area, a manual-case workbook, or a story) and drives every other skill in order until Playwright scripts pass locally. Use when: (1) the user gives a URL and asks for automated tests / scripts, (2) the user says 'run the full flow', 'automate this site/page/feature', or hands over a manual case or story and wants it taken to working scripts, (3) the user does not name a specific phase. Do NOT use when the user asks for one specific phase only (e.g. just debug a failing test, just open a PR) — call that skill directly."
---

# QA Automation Workflow (orchestrator)

You decide the order and the handoffs; the phase skills decide how each phase is done. Read each phase's own `SKILL.md` when you reach it — never re-implement a phase from this summary. A phase skill's NEVER list always wins over this file.

Default finish line: **specs, actions and page objects written, focused spec then full suite passing locally.** Commit and PR happen only if the user asks (see Phase 7).

## Inputs

| Input | Required | Notes |
|---|---|---|
| URL of the AUT | yes (unless a manual case already names the AUT and `uat-context/<slug>/` exists) | Derive `<site-slug>` the same way `autotest-get-uat-context` does. |
| Focus (page, feature, flow) | no | If missing, use the default scope below; ask at most one question, only if the site is large and the default would be a guess. |
| Excel workbook / manual case / story | no | If present, it is the requirement source and overrides scenario derivation. |

Default scope when no focus is given: the pages reachable from the main navigation of the URL, limited to the 1–3 core user flows that can fail for a business reason (auth, search/list, a primary form). State the chosen scope to the user in one line, then proceed — do not wait for approval unless the scope would touch destructive or paid actions.

## Pipeline (run in this order)

1. **Preflight.** `node .claude/skills/automation-script-generator/scripts/preflight.mjs`. Fix missing project setup (install deps, config) or stop and tell the user why. Check `git status` only to know what is already uncommitted; do not touch git here.
2. **Requirement source.**
   - Workbook path given → `excel-testcase-reader`, then `testcase-analyzer` on every case.
   - Pasted/structured manual case → `testcase-analyzer`.
   - Story given → skip to step 4 with the story.
   - URL only → step 3 first, then derive a story in step 4.
3. **Explore (URL).** Run `autotest-get-uat-context` for the in-scope pages. Skip pages that already have `uat-context/<slug>/pages/<page>.md` unless a quick locator check shows it is stale (then update it per that skill). Output: `uat-context/<slug>/index.md` + page files.
4. **Derive scenarios (URL-only or story-only).** From the explored pages write a short story/acceptance-criteria list into `manual-test-cases/<slug>/derived-stories.md`: each item = one user intent + expected observable result, taken only from what the pages actually show (labels, validation text, navigation). Mark it `derived-from-exploration` so a human can tell it is not an approved requirement. Do not invent business rules the UI does not show; unknown behaviour becomes an `assumptions[]` entry, not an assertion.
5. **Design.** `auto-testcase-designer` on every `ready` case or on the derived stories → scenarios, actions, assertions, `newActionCandidates`. Inventory existing actions first so nothing is duplicated.
6. **Business actions.** `business-action-designer` on every candidate. All decisions (`approve` / `merge-into-existing` / `reject-inline-only`) must be final before code is written. Decide them yourself using that skill's rules; only escalate if a decision changes test scope.
7. **Implement.** `automation-script-generator`: page objects from `uat-context` locators, business actions, one spec per case. Run the focused spec, then the full suite via `scripts/run-local-playwright.mjs`.
8. **Debug loop.** On failure with an unclear cause → `automation-debugger`, apply the fix, re-run locally. Max **3** debug iterations per spec. After that, or on a verdict of `application-defect` / non-automatable step, stop (see Stop conditions).
9. **Finish.** Report (format below). Then, only if the user asked for it: `git-workflow` → `github-pr` (never merge).

## Stop conditions (stop and ask — do not guess and continue)

- A case is `needs-clarification` or `not-automatable` (testcase-analyzer).
- The design needs a state or hook the app does not expose.
- `automation-debugger` classifies a failure as `application-defect` without a confirmed expected behaviour, or the step needs a CAPTCHA, physical device, or inaccessible mailbox.
- The site requires credentials you were not given. Never invent or request real credentials in chat; use only test accounts the user supplies via project files.
- The in-scope flow would perform a destructive, paid or production-writing action.
- 3 debug iterations on one spec did not turn it green.

When some cases stop and others do not, finish the unblocked ones and report the blocked ones separately — do not hold the whole run hostage, and do not silently skip them.

## NEVER

- NEVER skip a phase to save time (e.g. URL → straight to spec). Skipping design/action phases is the monolithic-script failure this pipeline exists to prevent.
- NEVER weaken an assertion, add `waitForTimeout`, or swallow a failure to reach green. A red test that exposes a real defect is a correct result.
- NEVER present derived stories as approved requirements; always label them.
- NEVER commit, push, open a PR, or touch git branches unless the user asked for it in this conversation. NEVER merge.
- NEVER carry on after a stop condition by choosing "a reasonable default".

## Final report (keep it short)

- **Scope used** and where it came from (user focus / default).
- **Artifacts:** uat-context pages written or updated, derived-stories file, spec / action / page-object paths.
- **Results:** focused and full-suite pass/fail counts, command used.
- **Assumptions** made from exploration, and **blocked cases** with the reason and the question for the human.
- **Not done:** git/PR (unless requested), anything skipped and why.

Carry the case/story `id` unchanged from derived story → design → spec file name (`<id>.spec.ts`) so it can be traced later.

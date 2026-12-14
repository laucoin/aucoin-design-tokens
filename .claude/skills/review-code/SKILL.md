---
name: review-code
description: Single AI review of a diff on the four axes of CLAUDE.md for this token repository, each finding citing its rule. Runs only after the automated checks are green. Use before opening any pull request, or when the user asks for a review.
---

# Review the code

## Scope

- `git diff main...HEAD`. Generated files (`dart/`, `css/`) are only checked for being up to date, never read line by
  line.
- Run the automated checks first. Red checks: stop, no review.

## Checks

Each check: `pass`, `fail` or `n/a`, with the file and line that proves it. No evidence = `fail`.

| Id  | Axis          | Check                                                                                     |
| --- | ------------- | ----------------------------------------------------------------------------------------- |
| N1  | Naming        | Lowercase English dot path; semantic tokens say what they are for, not how they look      |
| N2  | Naming        | Semantic tokens alias primitives; no raw value at the semantic level                      |
| X1  | Accessibility | Every new or changed text/background pair meets WCAG AA in light and in dark; ratio given |
| X2  | Accessibility | Every semantic colour has a light and a dark value                                        |
| V1  | Versions      | The bump announced in the PR matches the change (major: removed or renamed token)         |
| K1  | Simplicity    | Every new token or build option answers the need of the issue (YAGNI)                     |
| K2  | Simplicity    | Standard Style Dictionary transforms and formats unless none fits                         |
| K3  | Simplicity    | No hard-coded colour, size or duration outside `tokens/`; no comment, no dead code        |

## Output

One line per axis (`ok` or number of findings), then one row per `fail`: id, file:line, the rule it breaks, the fix.
Severity: blocker if it breaks a rule of `CLAUDE.md`, nit otherwise.

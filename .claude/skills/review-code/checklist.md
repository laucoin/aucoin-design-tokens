# Review checklist

Every check has an id. The reviewer answers each one: `pass`, `fail` or `n/a`, with the file and line that proves it. A
check answered without evidence counts as `fail`. "Tool" means a blocking automated check already enforces it: the
reviewer only confirms the check ran green.

## N. Naming and structure

| Id  | Check                                                                                         | How to verify                                    | Rule      |
| --- | --------------------------------------------------------------------------------------------- | ------------------------------------------------ | --------- |
| N1  | Lowercase English dot path; semantic tokens say what they are for, not how they look          | Read each new or renamed token                   | CLAUDE.md |
| N2  | Semantic tokens alias primitives; no raw value at the semantic level                          | Read the `$value` of each semantic token touched | CLAUDE.md |
| N3  | W3C format (`$value`, `$type`, `$description`), one family per file, `$description` in French | Read each touched file of `tokens/`              | CLAUDE.md |

## X. Accessibility

| Id  | Check                                                                        | How to verify                                           | Rule      |
| --- | ---------------------------------------------------------------------------- | ------------------------------------------------------- | --------- |
| X1  | Every new or changed text/background pair meets WCAG AA in light and in dark | Tool: `pnpm test`. The ratio is given in the review     | CLAUDE.md |
| X2  | Every new text/background pair is added to `test/contrast.test.mjs`          | Compare new semantic colours with the pairs of the test | CLAUDE.md |
| X3  | Every semantic colour has a light and a dark value                           | Compare `light.json` and `dark.json`                    | CLAUDE.md |
| X4  | Animations live inside `@media (prefers-reduced-motion: no-preference)`      | Read each touched animation                             | CLAUDE.md |

## C. Characters

| Id  | Check                                                                                                             | How to verify                               | Rule      |
| --- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------- |
| C1  | No hex value, only aliases of semantic tokens; moving parts keep a stable `id` prefixed with the character's name | Tool: `pnpm test`                           | CLAUDE.md |
| C2  | Role, movement and example line live in `site-src/characters.json`                                                | Read the entry of each touched character    | CLAUDE.md |
| C3  | A gesture lasts a whole fraction of its `motion.duration.character.*` cycle                                       | Compare each touched gesture with its cycle | CLAUDE.md |

## V. Versions and generated files

| Id  | Check                                                                                                              | How to verify                   | Rule      |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------- | --------- |
| V1  | The type of the PR title matches the change: `!` token removed or renamed, `feat` token added, `fix` value changed | Compare token names with `main` | CLAUDE.md |
| V2  | Generated files are up to date and never edited by hand                                                            | Tool: `pnpm check:generated`    | CLAUDE.md |
| V3  | Token sources and generated output are in separate commits                                                         | `git log --stat main..HEAD`     | CLAUDE.md |

## G. Security

| Id  | Check                                     | How to verify                                   | Rule      |
| --- | ----------------------------------------- | ----------------------------------------------- | --------- |
| G1  | No secret or token of a service committed | Grep `secret`, `_authToken`, `ghp_` in the diff | CLAUDE.md |

## S. Simplicity

| Id  | Check                                                                                     | How to verify                                      | Rule      |
| --- | ----------------------------------------------------------------------------------------- | -------------------------------------------------- | --------- |
| S1  | Every new token, build option or dependency answers the need of the issue (YAGNI)         | Map each one to the issue                          | CLAUDE.md |
| S2  | Standard Style Dictionary transforms and formats unless none fits                         | Read each custom transform or format               | CLAUDE.md |
| S3  | No hard-coded colour, size or duration outside `tokens/`                                  | Grep `#`, `px`, `ms` in touched hand-written files | CLAUDE.md |
| S4  | No magic value, no dead or commented-out code, no comment outside the allowed French ones | Grep `//`, `/*`, `<!--` in the diff                | CLAUDE.md |
| S5  | Formatting                                                                                | Tool: `pnpm format:check`                          | CLAUDE.md |

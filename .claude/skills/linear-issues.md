# Linear Issue Creation

Use this skill when creating issues in Linear for the Mori project.

## Workspace context

- **Team:** Lucidsoftworks (ID: `5bc8c41d-75c2-43de-bb78-d113efb2cc01`)
- **Project:** Mori v1.0 Launch (ID: `a1d14313-80f6-4c9d-b3e7-aa72465b5ef9`)

## Available labels

| Label | Color | Use for |
|-------|-------|---------|
| Bug | #EB5757 | Defects, broken behavior |
| Improvement | #4EA7FC | Enhancements to existing features |
| Feature | #BB87FC | Net-new functionality |
| QA | #F2C94C | Testing and quality assurance tasks |
| App Store | #27AE60 | App Store metadata and submission |
| iOS | #999999 | iOS platform-specific |
| Android | #6FCF97 | Android platform-specific |
| Web | #4ECDC4 | Web platform-specific |
| Performance | #EB5757 | Optimization and profiling |
| UX | #F2994A | User experience and interaction |
| UI | #BB6BD9 | Visual design, layout, styling |
| Accessibility | #219653 | A11y and screen reader support |
| Infrastructure | #828282 | Build config, CI/CD, EAS, tooling |
| Release | #27AE60 | Release management and submissions |
| Documentation | #BDBDBD | Docs and developer guides |
| Security | #EB5757 | Security, privacy, compliance |

## Statuses

- **Backlog** — not yet prioritized
- **Todo** — prioritized, ready to work
- **In Progress** — actively being worked on
- **Done** — completed
- **Canceled** — won't do
- **Duplicate** — duplicate of another issue

## Rules

1. **Don't duplicate label info in titles.** If an issue has the `QA` label, don't prefix the title with "QA:". Same for `Bug`, `Feature`, etc. The label communicates the type — the title should describe the work.
2. **Always assign a project** when creating issues for Mori.
3. **Always assign at least one label** — use the most specific labels that apply. Combine freely (e.g., `QA` + `iOS` for iOS-specific testing).
4. **Set priority:**
   - 1 = Urgent (blocking launch)
   - 2 = High (must do before release)
   - 3 = Medium (should do)
   - 4 = Low (nice to have)
5. **Set state** to `Todo` for new work, `Backlog` for things that aren't prioritized yet.
6. **Write descriptions in markdown** with clear sections: what to do, steps/details, expected result or acceptance criteria.
7. **Use `blocks`/`blockedBy`** to express dependencies between issues when relevant.
8. **Don't duplicate parent context in sub-issue titles.** If a sub-issue lives under a parent like "Design and build landing page", don't prefix the child title with "Landing page —". The hierarchy already provides the context — the title should just describe the specific work.
9. **Use parent/child structure for large features.** Create a parent issue for the overall effort, then break it into sub-issues using `parentId`. This keeps the board clean and lets you track progress at both levels.
10. **Express dependencies as linked relations, not prose.** If an issue is blocked by another, use `blockedBy`/`blocks` fields — never write "Blockers" or "Dependencies" sections in the description body. Linear tracks these as first-class relationships with visible status on the issue. Describing them in text is redundant and goes stale.

---
name: interface-fieldbook
description: Find and adapt bilingual UI design prompts from Interface Fieldbook, or audit an existing page's task flow, responsive behavior, interaction states, keyboard focus, and motion using reproducible evidence. 适用于 UI 模式检索、前端实现指导和真实页面交互审计。
license: MIT
---

# Interface Fieldbook

Translate a design request into relevant UI patterns and implementation guidance. Use the catalog when a concrete pattern, prompt, or behavior reference helps the task. For an existing page review, connect observed task friction to concrete repairs and a repeatable retest.

## Find patterns

From the installed skill directory, run [the search script](scripts/find-prompts.py) with a pattern name, an everyday name such as "hamburger menu", or a short description from the request. It searches the bundled [catalog snapshot](references/catalog.json) offline and returns matching entries as JSON, best match first.

```bash
python3 scripts/find-prompts.py "磨砂玻璃" --lang zh --limit 3
python3 scripts/find-prompts.py "spring press" --category button-motion --lang en --limit 3
python3 scripts/find-prompts.py --list-categories
```

For a broad brief, search the main layout, component, and motion needs separately. If a precise query has no match, try the other language, a common synonym, or the category. Use the [public text index](https://daemonx666.github.io/interface-fieldbook/prompts.html) if shell tools are unavailable.

## Apply the result

- For a reference request, provide the best matching term, its implementation prompt, and its source link. If the user asks for an exact quote, keep it separate from any adapted wording.
- For a design brief, adapt a small set of relevant prompts to the target screen, existing components, and available design tokens. For interactive patterns, specify the trigger, visible states, and applicable keyboard, touch, and reduced-motion behavior.
- For multi-screen or end-to-end flow requests, use the [scenario recipes](https://daemonx666.github.io/interface-fieldbook/#recipes) as complementary briefs and adapt relevant patterns to each step.
- For an implementation request, use the matches as reference material and follow the project's existing framework and conventions. Verify the requested behavior in that project.
- Link to `sourceUrl` for the prompt and `demoUrl` for the specimen. The catalog recipes are implementation prompts. Specimens demonstrate representative behaviors and sometimes share visual components.

## Audit an existing page

Read [the page audit reference](references/page-audit.md) for the evidence workflow, coverage matrix, and report example. Start from the user's task and success condition; ask only when the target page or intended task cannot be determined.

- Use the available browser or existing Playwright environment for a live page. For a repository, inspect the relevant route and components and use its documented local preview when available. For screenshots, review visible hierarchy and states while marking interaction behavior unchecked. Do not install a new browser or dependency merely to run this skill.
- Exercise the task on desktop and a narrow viewport, checking keyboard order and visible focus, transient UI dismissal and focus return, touch alternatives, relevant states, and `prefers-reduced-motion`. Record which inputs are real or emulated and which checks were unavailable.
- Distinguish **observed** runtime evidence, **code-supported** findings, **visual-only** findings, and **unchecked** behavior. A screenshot, a selector existing, or an event handler in source does not establish working keyboard behavior or accessibility compliance.
- Report reproducible steps, expected versus actual behavior, task impact, evidence location, a concrete repair, and an explicit retest. Use offline pattern search to attach relevant Fieldbook `sourceUrl` links; patterns support repair guidance, not proof that a page passes.
- Prioritize barriers to task completion and recovery before decorative refinements. An audit request authorizes a report; implement repairs when the user requests them, following the implementation path above.

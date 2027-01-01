# Evidence-based page audit

Use this workflow for a real page, local frontend, or screenshots. It is a focused UI and interaction review, not a certification or a substitute for assistive-technology testing.

## Choose evidence you can actually obtain

| Input | Useful work | Limits to state |
| --- | --- | --- |
| Live URL or open page | Reproduce the task with the available browser, inspect rendered semantics if supported, and capture states and input sequences. | Report browser, viewport, route, and access limits. Stay within the authorized task; leave purchases, messages, account changes, and other consequential submissions unexecuted unless explicitly authorized for the audit. |
| Repository | Locate the route, components, styles, state transitions, and tests. Use the project's documented preview and existing browser or Playwright setup when available. | Source supports implementation claims, not runtime outcomes. If the page cannot run, give code-supported findings with file/line references and leave runtime checks unchecked. |
| Screenshot or design image | Review visible hierarchy, labels, affordances, clipping, density, and the shown states. | State image dimensions and the state shown. Tab order, semantics, accessible names, focus return, motion, hidden states, and task completion remain unchecked. Do not infer accessibility compliance or precise contrast from an image. |

Prefer tools already available in the environment and the project's own launch instructions. A browser helper is optional; no particular automation API is required. Do not add dependencies or arbitrary installs to make this audit work. If a required capability is missing, document it and continue the checks that are possible. Do not upload page contents, screenshots, or account data to external analyzers.

## Set a reproducible baseline

Record the target route, user goal, starting state and success condition, browser, viewport in CSS pixels, input mode, and motion preference. For local code include the revision or relevant changed files. Use minimal evidence without secrets or personal data.

Choose a task that can finish safely, such as "open filters, select a category, apply, and clear it." If the final operation has side effects outside the requested scope, stop before it and mark the final outcome unchecked. Use existing test fixtures or an authorized local environment for error and success paths.

Keep an explicit coverage matrix. Use **observed**, **code-supported**, **visual-only**, **unchecked** (with a reason), or **not applicable** (with a reason). Observed results may be a pass or a failure. Do not collapse everything into a score or an unqualified "accessible."

## Walk the task and interaction states

| Pass | What to reproduce and record |
| --- | --- |
| Desktop task | Follow the main path from the baseline. Can the user find the action, understand progress, finish, and verify the outcome? Record blocked steps, misleading labels, unexpected resets, and recovery cost. Distinguish task friction from stylistic preferences. |
| Keyboard | Start from a known focus location. Use Tab and Shift+Tab; record the actual meaningful sequence, skipped controls, hidden focus stops, off-screen focus, or loss of visible focus. Activate appropriate controls with Enter or Space; use component-appropriate arrow keys. Compare reading and focus order with the visual layout. Do not use positive tabindex as a repair for structural order problems. |
| Transient UI | Open menus, popovers, dialogs, and sheets by keyboard as well as pointer when supported. Record initial focus, how Tab behaves, Escape and explicit-close behavior, any appropriate outside dismissal, and focus after dismissal. Modal dialogs contain focus and return it to the trigger or a logical fallback if the trigger is gone; nonmodal popovers need not trap focus. Do not prescribe outside dismissal for every surface. Check that closing or applying preserves the intended task state. |
| Mobile layout | Repeat the task at a recorded narrow viewport. Check reflow, clipped actions, sticky layers, scroll reachability, content order, and overlays against the visible viewport. A resized desktop window tests layout, not a real mobile browser. Note any untested device or virtual-keyboard behavior. |
| Touch | Use real touch or an available touch emulation mode and label which. Check targets, adjacent-action errors, tap alternatives to hover, and alternatives to drag or swipe. A desktop click or a small viewport alone is not touch evidence. Leave real-device behavior unchecked when only emulation is available. |
| Motion | Repeat the affected action with the default preference and `prefers-reduced-motion: reduce`, using an available emulation capability or authorized local setting. Record that the preference is active and compare actual feedback, visibility, and completion. Nonessential movement should reduce without removing necessary state feedback. A media query in source is only code-supported evidence. Restore settings changed for the audit. |
| States and recovery | Inspect applicable hover, focus, active, selected, expanded, disabled, loading, empty, error, and success states. Check progress feedback, repeat activation, retained input, error association, retry, and dismissal. Reach states through safe interactions or existing local fixtures; do not fabricate runtime evidence by editing the DOM. List states that cannot be reached. |

For a long page, apply these passes to the agreed task and representative components rather than claiming exhaustive coverage. A screenshot can support the visible state of a focus ring; only interaction evidence can establish its appearance during the tested keyboard sequence. A DOM or accessibility-tree snapshot can support semantics, but does not replace keyboard or screen-reader behavior checks.

## Turn evidence into repairs

Search the bundled catalog for the observed component or failure, rather than picking decorative patterns first:

```bash
python3 scripts/find-prompts.py "visible focus" --lang en --limit 2
python3 scripts/find-prompts.py "dialog focus management" --lang en --limit 2
python3 scripts/find-prompts.py "reduced motion" --lang en --limit 2
python3 scripts/find-prompts.py "touch targets" --lang en --limit 2
```

Attach the returned `sourceUrl` to each relevant finding or group of findings. Use `demoUrl` only as a behavior illustration. Fieldbook recommendations are supporting design references, not normative compliance criteria or evidence about the audited page. If no entry fits, state the repair directly without forcing a match.

Prioritize by demonstrated effect: a blocked main action, lost work, or inability to recover comes before a slower task, which comes before visual polish. Give the exact behavioral change and where to make it when code is available. Prefer existing components and tokens. Explain any uncertainty as a specific missing check.

For each repair, specify the starting state, input sequence, and expected outcome to retest. Only label a repair verified after repeating the affected scenario; include relevant desktop, narrow, keyboard, touch, or reduced-motion variants. If implementation was not requested, deliver the repair plan and retest steps without changing code.

## Report shape

Keep the result compact and useful to the person making the change:

1. **Task result:** completed, blocked at a named step, or unverified; identify the most important barrier.
2. **Scope and coverage:** target, baseline, environment, inputs and preferences tested, and unchecked areas with reasons.
3. **Findings:** task impact and priority; evidence status; reproduction; expected / actual; evidence link or local path; concrete repair; retest; relevant Fieldbook source.
4. **Verification:** distinguish proposed repairs from changes actually made and retested. Include remaining limits.

### Worked example — fictional exercise, not a result from a real page

Exercise: "Audit an item-list filter dialog. Open filters, apply 'In stock', then reopen and cancel without changing the filter."

Baseline: local fixture `/items`, desktop Chromium 1280 × 800, keyboard, default motion. Narrow layout checked at 390 × 844 with touch emulation. No real device or screen reader available.

Task result: applying the filter completed. Reopening and cancelling lost keyboard position.

Coverage:

| Area | Evidence / result |
| --- | --- |
| Desktop and keyboard task | Observed: apply succeeds; dismissing the dialog loses focus. |
| Narrow layout / emulated touch | Observed in emulation: primary action visible and tappable; real device unchecked. |
| Reduced motion | Unchecked: the available browser interface could not set or verify the preference. |
| Loading and error | Unchecked: fixture supplied no pending or failed response state. |
| Accessibility compliance | No compliance conclusion; screen-reader behavior unchecked. |

Finding F1 — high priority, **observed**: closing Filters drops focus to the document body, interrupting keyboard recovery.

- Reproduce: load `/items` → Tab to Filters → Enter → Tab to Cancel → Enter → press Tab.
- Expected: after Cancel, focus returns to Filters; the next Tab follows the page's logical order.
- Actual: focus becomes `body`; the next Tab starts at the header instead of continuing from Filters.
- Evidence: hypothetical focus log `Filters → Cancel → body`; an actual audit would attach the recorded log or state captures and the precise route. The screenshots alone would not prove this sequence.
- Repair: save the opener when opening the dialog and restore focus on close, using the project's dialog primitive. If the opener is removed, focus a logical visible fallback.
- Retest: repeat Cancel and Escape from the same baseline; verify initial modal focus, modal containment, and return to Filters. Repeat the affected narrow-layout task; retain the applied filter.
- Fieldbook: [Dialog focus management](https://daemonx666.github.io/interface-fieldbook/prompts.html#dialog-focus-management) and [Visible focus](https://daemonx666.github.io/interface-fieldbook/prompts.html#visible-focus).
- Verification: proposed repair only; no code change or retest claimed.

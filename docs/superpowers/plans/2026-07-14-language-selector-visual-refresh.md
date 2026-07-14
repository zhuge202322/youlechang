# Language Selector Visual Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the solid-blue language dropdown with a white menu whose options turn light blue on hover or keyboard focus, while keeping a distinct active-language state.

**Architecture:** Keep the existing React component and locale navigation unchanged. Add a source-level regression test for the shared CSS contract, then update only the language selector rules in `app/globals.css` and verify the real control in the running Next.js site.

**Tech Stack:** Next.js 16, React 19, next-intl, CSS, Node test runner, Playwright browser QA

---

### Task 1: Refresh the shared language selector

**Files:**
- Modify: `tests/i18n/ui-integration.test.mjs`
- Modify: `app/globals.css`

- [x] **Step 1: Write the failing style regression test**

Add a test that reads `app/globals.css` and asserts that menu buttons use a transparent default background, hover and focus-visible use a light blue background, and the active option has a separate `aria-current` rule.

```js
test("language menu separates default, hover, and active states", async () => {
  const css = await source("app/globals.css");

  assert.match(css, /\.language-menu button\{[^}]*background:transparent/);
  assert.match(css, /\.language-menu button:hover,\.language-menu button:focus-visible\{[^}]*background:var\(--blue-soft\)/);
  assert.match(css, /\.language-menu button\[aria-current="true"\]\{[^}]*background:#e3f3fa/);
});
```

- [x] **Step 2: Run the focused test and verify it fails**

Run: `node --test tests/i18n/ui-integration.test.mjs`

Expected: FAIL because the current `.language-menu button` rule assigns `var(--blue-soft)` to every option and has no distinct hover or active rule.

- [x] **Step 3: Implement the minimal visual refresh**

Update the language selector CSS so the trigger has clear open/focus states, the popover is a compact white 210px surface with an 8px radius, default options are transparent, hover/focus is light blue, and `aria-current="true"` is a separate pale-blue selected state. Add a short entrance animation and disable it under `prefers-reduced-motion`.

- [x] **Step 4: Run focused and full automated checks**

Run:

```powershell
node --test tests/i18n/ui-integration.test.mjs
pnpm test
pnpm lint
pnpm exec tsc --noEmit
```

Expected: all commands exit successfully; the full test suite reports zero failures.

- [x] **Step 5: Verify the rendered control**

At `http://localhost:3002/`, open the selector at 1440x900 and 390x844. Confirm four visible options, white default rows, hover/focus light blue, active pale blue with a check, no clipping or horizontal overflow, and successful navigation to a translated locale.

- [x] **Step 6: Commit the implementation**

```powershell
git add -- app/globals.css tests/i18n/ui-integration.test.mjs docs/superpowers/plans/2026-07-14-language-selector-visual-refresh.md
git commit -m "style: refine language selector menu"
```

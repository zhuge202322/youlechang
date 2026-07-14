# SafeFun Language Selector Visual Refresh

## Goal

Replace the current heavy blue language dropdown with a compact, polished popover that matches SafeFun's white, blue, and yellow brand system while preserving the existing multilingual routing and accessibility behavior.

## Scope

- Keep the existing four locales, native language names, path preservation, query preservation, and hash preservation unchanged.
- Restyle only the language trigger and dropdown in the shared header.
- Support desktop and mobile header layouts without changing navigation structure.
- Preserve the current button semantics, localized accessible labels, expanded state, active-language state, and Escape-key behavior.

## Visual Design

### Trigger

- Retain the Lucide Languages and ChevronDown icons plus the active locale code on desktop.
- Use a white surface, a subtle blue-gray border, dark text, and a compact 44px minimum touch target.
- Use a restrained yellow focus/open accent that matches existing SafeFun actions.
- Rotate the chevron when the popover is open without changing layout dimensions.

### Popover

- Use a 210px white surface aligned to the right edge of the trigger.
- Use an 8px radius, a thin blue-gray border, and a soft two-level shadow for separation from page content.
- Add a small directional pointer toward the trigger.
- Keep spacing on an 8px rhythm and avoid nested cards or decorative gradients.
- Use a short opacity-and-translate entrance transition and respect `prefers-reduced-motion`.

### Language Options

- Give each option a stable 44px minimum height and 8px radius.
- Default options use a white background and dark text.
- Hover and keyboard-focus states use a light blue surface and a visible focus outline.
- The active language uses a pale blue surface, blue text, and the existing check icon; selection is not communicated by color alone.
- Keep native names exactly as `English`, `Français`, `Español`, and `Русский`, matching the translation catalogs.

## Responsive Behavior

- At widths below 900px, keep the trigger icon-only as in the current header while preserving its accessible label.
- Keep the popover within the viewport with right alignment and a width constrained by the mobile gutter.
- Maintain 44px touch targets and avoid horizontal overflow at 375px and 390px widths.

## Interaction And Accessibility

- Retain `aria-expanded`, `aria-controls`, localized labels, and `aria-current`.
- Keep Escape closing the popover and returning focus to the trigger.
- Add clear `:focus-visible`, hover, pressed, and open states.
- Do not use flags because languages do not map reliably to a single country.

## Verification

- Run the existing multilingual tests, ESLint, and TypeScript checks.
- Verify the open menu visually at desktop width and at 390px mobile width.
- Confirm all four options are visible, the active state is clear, Escape works, and each locale still navigates correctly.
- Check for clipping, overlap, horizontal overflow, and browser console errors.

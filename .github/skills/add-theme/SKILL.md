---
name: add-theme
description: Add a selectable visual theme to this Next.js personal grid site. Use when asked to create, implement, or update a theme/style in the grid, picker, or modal.
---

# Add a theme

Implement the requested theme in the repository; do not stop at describing the changes. Preserve existing styles and behavior unless the request explicitly asks to change them.

## Standard implementation

For a typical theme request, make sensible visual decisions and implement it without asking follow-up questions. First inspect the current theme/rendering code so changes fit the latest project structure.

1. Add a unique kebab-case style ID and picker title/description to `styleChoices` in `app/page.js`.
2. Define a theme template in `app/page.js` when the theme needs its own colors, font, grid dimensions, or aspect ratio. Keep all CSS custom properties required by `themeStyle` available, preferably by spreading a neighboring template or `siteConfig.template`.
3. Add a branch for the new style ID in the `template` selection inside `HomePage`.
4. Add theme-specific rendering only when needed. For per-cell colors or icons, update the relevant helpers such as `getCellColor` or `SampleIcon`; use existing `data-style` and cell IDs rather than duplicating the page.
5. Add theme rules in `app/page.module.css` under `.site[data-style='<style-id>']`. Scope selectors to the theme so existing styles remain unchanged.
6. Add a picker preview class in `app/styles/style-picker.module.css`, then connect it to the preview-class selection in `app/page.js`. A generic preview is acceptable only if it represents the requested theme adequately.
7. Check theme-specific modal/card behavior and responsive/accessibility states. Reuse existing classes where possible; add dedicated modal classes only if the visual design requires them.
8. Validate with the available checks (at minimum run `npm run build` when feasible) and summarize the files changed and any remaining caveats.

## When to ask questions

Ask concise, targeted questions before implementing only when the request is advanced and a missing decision would materially change the architecture or visual result. Examples include:

- replacing the 3×3 grid with a different structure or dynamic layout;
- introducing new interaction patterns, animation behavior, or navigation;
- requiring custom illustrations, licensed assets, or assets that have not been supplied;
- specifying a theme reference that is ambiguous or has conflicting requirements;
- requiring a substantial change to how the existing cards or content data are modeled.

When asking, identify the unresolved choices and offer practical defaults. Do not block routine palette, typography, spacing, shape, or picker-preview changes on clarification. If the user has already answered the advanced design questions, implement directly.

## Theme quality checklist

- The style is selectable both from the initial picker and the in-page style switcher (both use `styleChoices`).
- The new ID is handled by template selection, and theme-specific rendering has a safe fallback for other IDs/cells.
- Colors and text remain legible; focus, hover, and small-screen behavior remain usable.
- Existing themes continue to use their prior CSS and behavior.
- The theme preview resembles the full theme, and no unrelated content in `data/site.config.js` is overwritten.

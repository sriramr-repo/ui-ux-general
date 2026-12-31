# Design rules, the arsenal

Working name ui-ux-general. General UI and UX for React, solid surfaces, zero runtime dependencies. Rules below seed the pack and every component is audited against them.

## Sources

- Reel 1, Jishad Hussain, @jishad_designer, Dec 28, 2026, Operly AI agent dashboard redlines and safe checkpoint rules. https://www.instagram.com/reel/DhgHJy8ISgy/
- Reel 2, Omar Farook, @buildwithomar, Nov 27, 2026, running a dashboard through Unslop and three style directions. https://www.instagram.com/reel/DgQ7Xy7gIH8/
- Unslop skill by Damir Sokolovsky, @heydamir, CC BY 4.0, credit kept here with link back. https://github.com/heydamir/unslop

Patterns only. Zero copied code, assets, or branding from any source. Product names from the reels stay out of the pack.

## Reel 1 rules, safe checkpoints and redlines

1. Logs are easy. Safe checkpoints are the real design work.
2. Pause too rarely and users lose trust. Pause too often and automation loses its point.
3. Hard pause plus preview before anything external or irreversible.
4. Smooth autonomous mid-workflow steps unless confidence drops.
5. Show the queue. Actions handled, actions waiting, and approval counts stay visible in the header summary and navigation badges.
6. Show the split. Automatic work and human approved work get separate numbers, so trust has a receipt.
7. Pause control stays reachable. Agent state and a pause button sit in the header at all times.
8. Approval rows carry impact and due time, so review order is obvious.

Redline numbers from the reel, adopted as tokens:

| Element | Value |
|---|---|
| Canvas | 1440 |
| Sidebar | 248 |
| Top bar | 52 |
| Page header | 98 |
| Button height | 32 |
| Button radius | 8 |
| Button padding x | 12 |
| Icon | 16 |
| Icon gap | 6 |
| Status pill height | 22 |
| Status pill radius | 6 |
| Status dot | 6 |
| Icon button | 28 |
| Avatar | 32 |
| Card gap | 12 |
| Section space | 64 |

## Reel 2 rules, unslop passes and style directions

Audit first. List every sign of slop with where it lives, before editing anything. If the screen is already good, say so and suggest two or three small refinements.

Set direction in five lines, drawn from the product: product, character, world, moments, signature. Stop for a human steer before the passes.

Fix in nine passes, in order: spacing, color, icons, copy, type, layout, details, visuals, motion.

Pass rules:

- Spacing. 4px grid, equal sizes for equal things, smaller space inside groups than between them, no one-off values.
- Color. One tinted neutral ramp, three text roles, one accent used rarely, no hue to hue gradients, no glows, no colored shadows, no gradient text.
- Icons. Line icons from one set, one size, one stroke. Emoji never act as icons.
- Copy. Sentence case, short labels, no exclamation marks, no greeting headlines, no hype words, changes say what they compare to.
- Type. Weights 400 and 500, 600 at most. Separate levels by size. Tabular numbers everywhere numbers line up.
- Layout. Keep sections and order, real app proportions for dashboards, one primary action per view.
- Details. Nested radii, inner radius equals outer minus padding. Keycaps for shortcuts. One accent per chart. Stat cards are just numbers.
- Visuals. Show the product, skip glossy blobs.
- Motion. Smooth, transform and opacity, reduced motion honored.

Three style directions ship as themes:

- Field Guide. Tactile print, grainy paper, flat bold colors, sharp corners, cool grey ground, flat white cards with textured edges, three flat accents. Personality first.
- Notebook. Warm editorial, black on white, serif headings and numbers, hand drawn ink accents, orange highlights, margin insights. Clarity first.
- Hover. Instrument and avionics dark, monospace readouts, one bold signal orange, super flat. Precision first.

## Pack standards

- Spacing scale 4, 8, 12, 16, 20, 32, section 64. Inside padding bigger than outside gap, card padding 20 against gap 12.
- One accent per view marks the primary action, selection, or the one number that matters.
- Sentence case labels, weights 400 and 500, tabular numbers.
- Solid surfaces with subtle depth, hairline borders, small neutral shadows.
- Light, dark, field-guide, notebook, and hover themes from one token set.
- Keyboard complete, focus visible, reduced motion honored, forced colors basics.
- Zero em dashes in code, copy, and docs. Zero runtime dependencies.

## Team workspace, from the Dashboard V22 reel

Source: Arastoo, @code.xr, reel Dec 31, 2026, https://www.instagram.com/reel/Dhn-jxzzE0B/ Source website https://codexrui.com/ paid premium source code, patterns only.

- Splash sequence: black title card with one signal accent, deep green loading with animated mark, then the light working dashboard.
- Collaboration hero first, member stack with overflow count, one primary action.
- Trend stats lift exactly 5px on hover, padding 24, radius 16, label 14px white at 60 percent, value 24px bold white, delta 14px emerald 400 with 16px arrow and 4px gap, gradient icon tile. Values read from the code panel visible in the reel, spring style overshoot curve 300ms stands in for the library spring, no transition was visible in the panel.
- Time tracker, notifications, media list, weekly focus, profile summary, saved collections as working pairs and grids.
- Workspace cards keep solid surfaces and the six spacing numbers, card padding 20 against gap 12, one accent, signal orange reserved. The trend stat card is the one effect exception, dark glass with the exact visible values above, effect fidelity wins there.

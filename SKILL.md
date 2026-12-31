---
name: ui-ux-principles
description: Use when building, auditing, or polishing any user interface. Spacing, color, type, motion, layout, interaction, data, AI interface, auth, accessibility, engineering, and process rules with concrete numbers, audit checklists, and anti-patterns.
---

# UI and UX principles

A reusable arsenal distilled from building a 133 component pack release by release, plus the source reels below. Solid surfaces, reading first, one accent, six spacing numbers, smooth motion, keyboard complete, verified on three viewports before anything ships.

## Sources

- Jishad Hussain, @jishad_designer. Reel, Dec 28, 2026: https://www.instagram.com/reel/DhgHJy8ISgy/ Contributed safe checkpoint rules for AI agents and dashboard redline numbers (sidebar 248, top bar 52, page header 98, button 32 by radius 8, status pill 22, icon 16, avatar 32). Source website: no product site found for the dashboard in the reel, the reel is the source. Creator profile and portfolio: https://www.instagram.com/jishad_designer/ and https://contra.com/jishad_hussain_miruiv6g/work (verified, UI and UX designer portfolio).
- Omar Farook, @buildwithomar. Reel, Nov 27, 2026: https://www.instagram.com/reel/DgQ7Xy7gIH8/ Contributed the audit then direction then nine passes workflow in practice and three style directions, Field Guide, Notebook, and Hover. Creator site and product: https://granular.build/deal/ (verified, Granular by Omar Farook, paid Pro plans named on the page) and profile https://www.instagram.com/buildwithomar/
- Unslop skill by Damir Sokolovsky, @heydamir, CC BY 4.0, credit kept with link back: https://github.com/heydamir/unslop Contributed the slop signs audit, five line direction, and nine pass order with pass rules. Free skill, optional paid designer review named in its README.

- Arastoo, @code.xr. Reel, Dec 31, 2026: https://www.instagram.com/reel/Dhn-jxzzE0B/ Contributed team workspace dashboard patterns: title splash into deep green loading, collaboration hero with member stack, trend stat cards with hover lift, time tracker, notifications, media list, weekly focus, profile summary, saved collections grid. Source website: https://codexrui.com/ (verified, paid premium source code, named as paid) and profile https://www.instagram.com/code.xr/

Patterns only from every source. Zero copied code, assets, or branding.

## Spacing system

- Six numbers only: 4, 8, 12, 16, 20, 32, plus 64 for section rhythm. Tokens first, every padding, gap, and margin snaps to the scale.
- Audit test: write down every gap used. A list longer than 6 numbers gets cut before touching color.
- Inside padding bigger than outside gap, so each card reads as one group. Card padding 20 against card gap 12, compact card padding 16 against gap 12.
- Fixed heights: row 40, dense row 32, control 40, small control 32, badge 22 to 24, sidebar 248, rail 72, top bar 52, page header 98.
- Icons 16 standard, 20 large, icon gap 6 inside buttons, 8 inline. Avatar 24 small, 32 standard.
- Equal sizes for equal things. Sibling cards share one padding, list rows share one height and one gap.
- Demo and page rhythm: shell inset 32 desktop, 20 mobile, section gap 32, grid gap 12, hero 64 top and 32 bottom.
- Smaller space inside groups than between groups, always. Grouping comes from the ratio, never from borders or color alone.

## Team workspace patterns

- Splash earns its second: title card, deep field loading with one animated mark and one signal bar, then the working surface. Never a spinner on a blank page.
- Collaboration hero carries one message, one member stack with overflow count, one primary action. People are the decoration.
- Trend stat card: dark glass surface, padding 24, radius 16, label 14px white at 60 percent, value 24px bold white tabular, delta 14px emerald 400 with 16px arrow and 4px gap, gradient icon tile right. Hover lift exactly 5px on a spring style overshoot curve, 300ms, shadow deepens. Values read from the code panel visible in the source reel, no transition was visible there, the curve stands in for a library spring with zero runtime dependencies.
- Time tracker shows a tabular clock, goal progress, running state pill, start pause reset. State is visible before it is pretty.
- Notifications: unread dot in signal color, title medium, detail muted, time right aligned and quiet. Mark all read sits in the card head.
- Media list rows: fixed thumbnail, play mark, title one line, meta muted, duration tabular right. Whole row is the button.
- Weekly focus: checklist with progress and done count in the head. Checking updates progress in place.
- Profile summary: avatar, name, role, one action, about in muted text, metric tiles with tabular values.
- Saved collections: cover mosaic, title, item count, save toggle with pressed state. Grid snaps auto-fit, zero orphans.
- Dashboard rhythm: hero first, stats row, working pairs, collections last. Same numbers everywhere, card padding 20 against gap 12.

## Color discipline

- One tinted neutral ramp builds background, surfaces, borders, and text. Three text roles only: primary, secondary, muted.
- One accent, used rarely. It marks the primary action, the selection, or the one number that matters.
- One job per color, consistent across sidebar, card, and chart. Primary and selected, success and live, information and answered, attention, destructive. Same meaning on every surface.
- One colored border per view. Hover shifts background and shadow, border stays neutral.
- Distinct accent per section, same background across sections. No soft tint washes per tab.
- No hue to hue gradients, no glows, no colored shadows, no gradient text. Depth from surface steps, hairline borders, small neutral shadows.
- Accent contrast at least 4.5 to 1 for text on accent and accent as text.
- One accent per chart. Extra series go neutral until one earns color.

## Typography and reading

- Reading first, decoration second. Text stays legible over every background state.
- One font scale across phone, tablet, and desktop. Symmetry and font ratio are priorities, nothing lopsided.
- Weights 400 and 500, 600 at most. Hierarchy through size, weight, and spacing, never extra bold shouting.
- Sentence case labels. No wide tracked uppercase labels, no greeting headlines, no exclamation marks, no hype words.
- Body line height 1.5 to 1.65. Short labels, changes say what they compare to.
- Tabular numbers everywhere numbers line up. One number format per surface, deltas carry their comparison label.
- Stat cards are just numbers. Label, value, delta with its basis, nothing else competing.

## Motion

- Smooth as butter is the standard. Transform and opacity only, compositor friendly, zero layout thrash.
- Durations 180, 320, 560ms. Spring settle for arrivals, glide curves for travel, linear() spring tokens with overshoot where character helps.
- Tab indicator and content slide in the same direction. Direction carries meaning, keep it consistent.
- Overlays grow from their trigger and fold back into it. Menus, popovers, and selects keep spatial continuity with the control that spawned them.
- Morphing states animate measured height, so cards glide between modes instead of jumping. Fields fade and rise in.
- Entrances materialize with scale and opacity together, exits reverse the path.
- Press feedback on every control: slight squash, tint shift, or lift, released with spring settle.
- Drag lifts with scale and slight rotation, target highlights, drop settles with a spring. Keyboard alternative reaches the same state.
- Scroll edge fade where content passes under bars. Navbar shrinks on scroll down, returns on scroll up, focus inside force expands it.
- Reduced motion honored everywhere: morphs become fades, physics becomes static layout, feedback stays.

## Layout

- Snap fit automatically. Auto-fit grids with zero orphans at desktop, tablet, and mobile widths.
- Container queries make components slot aware. A card adapts in sidebar, grid, or modal from its own width.
- Concentric radius: nested radius equals outer radius minus padding, floored at 8. Radius scale 6, 8, 12, pill.
- Squircle corners as progressive enhancement behind supports queries, border radius fallback elsewhere.
- Scroll snap for boards and carousels, mandatory on the axis that matters, smooth behavior, settle flush.
- Real app proportions for dashboards. Sidebar 248, top bar 52, header 98, content columns sized by the work, approval queue full width under the fold.
- Zero horizontal overflow at 1440, 900, and 390 widths, verified, never assumed.
- Sticky chrome never eats the reading screen. Refresh keeps the reader place.

## Interaction patterns

- Command palette with fuzzy filter, keyboard first, recent and grouped results, Escape returns focus.
- Morphing menu and select from trigger bounds, staggered item fade, typeahead, arrows, focus trap.
- Sheet with detents at 40, 70, 100 percent heights, velocity flick dismiss, inner scroll handoff at full height.
- Search morph: round button springs open to a field, cancel splits off as its own pill, text holds it open, focus returns on cancel.
- Adaptive sidebar collapses 248 to a 72 rail, badges become dots, labels return on expand, snap widths.
- Tab bar with name pill: active item expands its label, highlight stretches during travel and snaps on arrival, press deformation.
- Hold to confirm and slide to confirm guard destructive and high value actions, threshold near 85 percent, keyboard alternative included.
- Copy pill morphs to a confirmation state, clipboard fallback included.
- Elastic slider stretches with drag velocity, lensing thumb variant magnifies the track, step snap flush.
- Merge droplet async button: idle, working, done states melt through one another, label crossfades.
- Solid at rest, alive on touch. Controls read calm until pressed, then respond with light, lift, or swell at restrained strength.
- Micro-interactions set: tap to copy, hold to delete with progress fill, slide to pay, voice waveform, radial share bloom, cart stepper, theme switch with eclipse morph.
- Gravity physics restrained: draggable pills fall and settle, hero and empty states only, reduced motion static.
- Number ticker rolls odometer digits for KPI changes. Stacking cards deck on scroll for deal and customer lists.
- Keycaps for shortcuts, short placeholders, one primary action per view.

## Data and product patterns

- Pipeline board drag and drop across stages, live totals follow the move, keyboard back and advance buttons reach the same state.
- KPI tiles: label, tabular value, delta with basis, sparkline draw on entry.
- Quota ring with percent, target, and pace state. Streaks, milestone badges with rarity, leaderboard podium and rankings, points feed for gamification.
- Charts carry a data table toggle, text summary, and keyboard crosshair steps. Heatmap, radar, live streaming line, gauge, funnel, donut, revenue with average line and hover values.
- Gantt drag and resize bars with snap settle, today marker, milestones, day month quarter zoom, one dataset switching Gantt, board, calendar, and table views.
- Map chrome as adapter: marker popups, route progress, cluster pills, and controls as composable surfaces over any map engine, zero dependency core holds.
- Calendar with event dots, agenda list, month and week views, arrow key day movement.
- Invoices with pending, paid, overdue states and due emphasis. Filter bar with search, chips, select, sort, clear, and a designed empty state.
- Activity feed, task list with check settle, customer cards with stage and history, deal cards with hot state.
- Approval queue table: action, app, workflow, impact, due, review, approve. Bulk selection with a footer action.

## AI interface patterns

- Safe checkpoints are the design work. Hard pause plus preview before anything external or irreversible. Autonomous mid-workflow steps unless confidence drops.
- Pause too rarely and users lose trust. Pause too often and automation loses its point. Tune the line per action risk.
- Show the split: automatic actions and human approved actions as separate numbers. Show the queue count in header and navigation.
- Agent state always visible, pause control always reachable, running count as a status pill.
- Prompt input with model picker, Enter to send, attachments with drag drop and paste, slash commands, mentions, follow up suggestion chips.
- Chat bubbles user and assistant, typing indicator, streaming text with caret fade, citation chips, tool call cards, reasoning grouped with tool calls.
- Branch picker for edited messages. Approval card with approve, edit, reject. Elicitation form mid tool call when the agent needs one answer.
- Agent status and folding agent panel: rail to workspace, automations list, live voice call card.
- Voice orb states idle, listening, thinking, talking, live waveform, voice button states, conversation bar. State reads at a glance from color and motion together.

## Auth patterns

- Shells: wave header with curved overlapping sheet, split story panel beside form, centered card over background. One primary pill button, social tiles below a divider.
- Login, signup, forgot, verify, success as morphing states of one card, measured height animation, fields fade and rise.
- Delegate pattern: five async methods, log in, sign up, social provider, send reset code, verify reset code, each returning null or an error string. Card owns validation, loading, shake, success. Network and tokens live behind the delegate.
- Password field with show and hide, four bar strength meter with labels, error and hint wiring.
- Feedback discipline: inline field errors, shake on failed submit, loading on the button, drawn check on success, social buttons with loading state.

## Accessibility

- Contrast 4.5 to 1 minimum, adaptive tint and ink hold it over busy backgrounds, hysteresis so boundary cases hold steady.
- Prefers contrast thickens tint and borders. Forced colors abandons decoration for system colors and real borders.
- Reduced motion and reduced transparency honored, surfaces toggle for manual control in every browser.
- Two-tone focus ring survives busy backgrounds and high contrast overrides. Focus visible on every interactive element.
- Keyboard complete every interaction: drag has buttons, slide has arrows, sheet has Escape, menus have arrows and typeahead, charts have crosshair steps.
- Focus trap inside overlays, focus returns to trigger on close. Aria wiring on tabs, accordion, switch, slider, menu, dialog, live regions for toasts and agent state.
- Touch targets 40 minimum, dense 32 reserved for pointer fine data surfaces. Status never carried by color alone, dot plus label plus text.

## Engineering

- Zero runtime dependencies. React peer only, system font stacks, inline SVG icons one set 16px stroke 1.5.
- Tokens first: spacing, radius, color ramp, text roles, accent, semantic tones, elevation, motion curves, blur and shadow budgets where effects cost.
- Rendering tiers with graceful fallback: feature detect, ship the rich tier and the calm tier, each tier gets its own floors so nothing turns unreadable.
- Performance budgets: cap expensive effects per breakpoint, pause off-screen animation, shared resources per size class, one layout read per frame, contain on heavy surfaces.
- Export count honesty: count from grep, consistent across package, README, demo, and llms.txt. Recipes counted as recipes, never as components.
- llms.txt with component index and props summary, agent skill file, recipes library of copy ready compositions.
- Verification discipline: typecheck and production build clean, headless click-through of every tab and interaction, zero console errors, zero overflow at 1440x1050, 900x1100, 390x844, screenshots viewed by eye, defects fixed and reshot.
- Publish read-back: remote version, count, and head SHA confirmed after every push. Partial results stated plainly.

## Process

- Audit before build. Name every sign with where it lives, then set direction in five lines: product, character, world, moments, signature. Stop for a human steer.
- Nine passes in order: spacing, color, icons, copy, type, layout, details, visuals, motion. Later passes never undo earlier ones.
- Ranked picks with effort and wow factor before building. Build what the owner taps, sequence foundations first.
- One agent per wave, parallel, clear file ownership, shared files integrated by the coordinator. Parallel tasks never run one by one in the main thread.
- Patterns only, zero copied code, assets, or branding. Paid sources named as paid, inspiration stays pattern level.
- Scope locked to the named surface. Adjacent surfaces stay untouched until named. A quality standard for one build stays inside it.
- If the screen is already good, say so, suggest two or three small refinements, change nothing for its own sake.

## Audit checklist

- Spacing values list at or under 6 numbers, all on the 4px grid, inside bigger than outside.
- One neutral ramp, three text roles, one accent rarely, zero gradients, glows, colored shadows, gradient text.
- Icons one line set, 16px, one stroke, zero emoji as icons.
- Copy sentence case, zero exclamation, zero hype, short labels, deltas labeled.
- Type weights 400 and 500, tabular numbers, one format per surface.
- One primary action, real proportions, nested radii, keycaps, stat cards just numbers.
- Checkpoints: external and irreversible actions hard pause with preview, confidence threshold stated, queue visible, pause reachable.
- Keyboard path for every pointer interaction, focus trap and return, aria wiring, contrast measured.
- Motion transform and opacity, durations on scale, reduced motion path tested.
- Three viewports rendered and viewed, zero overflow, zero console errors, counts honest.

## Anti-patterns

- Purple gradients, glowing cards, emoji labels, shouty uppercase, extra bold headings.
- One-off spacing values, equal padding and gap collapsing groups, implicit row heights drifting with content.
- Accent everywhere, colored border on every hover, semantic color changing meaning between surfaces.
- Greeting headlines, exclamation copy, hype words, unverifiable claims, invented data.
- Fade only overlays with no spatial relationship to their trigger. Height jumps between modes.
- Logs with no checkpoints, automation with no pause, approval queues with no impact or due order.
- Charts with no data table, drag with no keyboard path, status by color alone.
- Counts inflated by recipes, screenshots never viewed, publish claimed without read-back.

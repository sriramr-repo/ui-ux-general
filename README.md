# ui-ux-general

A general UI and UX component pack for React. Solid surfaces, safe AI checkpoints, redline spacing discipline, light and dark themes plus three style directions, zero runtime dependencies.

Working name. Renaming later is a search and replace across package name, folder, and repo.

**62 components**, version 0.2.1, MIT license, React 18 or newer.

## Principles skill

[SKILL.md](SKILL.md) is the reusable arsenal: spacing, color, type, motion, layout, interaction, data, AI interface, auth, accessibility, engineering, and process rules with concrete numbers, audit checklists, and anti-patterns. [docs/design-rules.md](docs/design-rules.md) codifies the seed reel rules.

## Sources

- Jishad Hussain, @jishad_designer, reel Dec 28, 2026: https://www.instagram.com/reel/DhgHJy8ISgy/ Safe checkpoint rules and dashboard redlines. No product site found for the dashboard in the reel, the reel is the source. Portfolio: https://contra.com/jishad_hussain_miruiv6g/work
- Omar Farook, @buildwithomar, reel Nov 27, 2026: https://www.instagram.com/reel/DgQ7Xy7gIH8/ Audit, direction, nine passes in practice, three style directions. Creator site: https://granular.build/deal/ (paid Pro plans named there)
- Unslop by Damir Sokolovsky, @heydamir, CC BY 4.0 with credit and link back: https://github.com/heydamir/unslop
- Arastoo, @code.xr, reel Dec 31, 2026: https://www.instagram.com/reel/Dhn-jxzzE0B/ Team workspace dashboard patterns, splash, collaboration hero, trend stats, time tracking, notifications, media list, weekly focus, profile, saved collections. Source site: https://codexrui.com/ (paid premium source code, named as paid)

Patterns only. Zero copied code, assets, or branding.

## Install

```bash
npm install ui-ux-general
```

```tsx
import { Button, CheckpointCard, ApprovalQueue } from "ui-ux-general";
import "ui-ux-general/ui.css";
import "ui-ux-general/checkpoint.css";
import "ui-ux-general/workspace.css";
```

Themes: set `data-theme` on the root element to `dark`, `field-guide`, `notebook`, or `hover`. Light is the default.

## Rules the pack enforces

- Six spacing numbers: 4, 8, 12, 16, 20, 32, section 64. Inside padding bigger than outside gap, card padding 20 against gap 12.
- Redlines: sidebar 248, top bar 52, page header 98, button 32 high radius 8 icon 16 padding 12 gap 6, status pill 22 high dot 6, avatar 32.
- One neutral ramp, three text roles, one accent rarely, one colored border per view, no gradients, glows, or gradient text.
- Sentence case, weights 400 and 500, tabular numbers, stat cards just numbers, keycaps for shortcuts.
- Safe checkpoints: hard pause plus preview before anything external or irreversible, autonomous steps unless confidence drops, queue and split numbers visible, pause always reachable.
- Audit, five line direction, nine passes in order: spacing, color, icons, copy, type, layout, details, visuals, motion.
- Keyboard complete, focus visible, reduced motion honored, contrast 4.5 to 1.

## Components

Primitives: Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, Chip, Divider, Drawer, DropdownMenu, Field, IconButton, Input, Keycap, Modal, Pagination, Progress, RadioGroup, Select, Skeleton, Slider, Spinner, Stat, Switch, Table, Tabs, Textarea, Toast, ToastStack, Tooltip.

Checkpoint and dashboard: ActivityBars, AgentBar, ApprovalQueue, AuditList, CheckpointCard, CheckpointIcon, ConfidenceMeter, ConnectedAppCard, DirectionCard, EmptyState, MetricCard, PageHeader, PassList, Redline, RunList, Sidebar, StatusPill, StyleDirectionCard, TopBar.

Team workspace: ActivityFeed, CollectionGrid, FocusWeekCard, MediaList, NotificationList, ProfileSummaryCard, SavedCollectionCard, TeamHeroCard, TimeTrackerCard, TrendStatCard, WorkspaceSplash.

## Style directions

- Field Guide. Tactile print, grainy paper, flat bold colors, sharp corners.
- Notebook. Warm editorial, serif headings and numbers, ink accents, orange highlights.
- Hover. Instrument dark, monospace readouts, one signal orange, super flat.

## Demo

```bash
npm install
npm run dev
```

Sections: Dashboard, Workspace, Checkpoints, Rules, Primitives, Forms, Overlays, Data. Theme picker in the header.

## License

MIT. Unslop rules credited under CC BY 4.0 to Damir Sokolovsky, link above.

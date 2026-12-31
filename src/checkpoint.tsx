import { useId, useMemo, useState } from "react";
import type { ReactNode } from "react";

/* Wave B: agent dashboard, safe checkpoints, and unslop audit patterns.
   Standalone by design. Styling lives in checkpoint.css and reads the
   shared --ux-* tokens with fallbacks, so this file has no runtime
   dependency on the primitives wave. */

export type StatusTone = "success" | "info" | "warning" | "danger" | "neutral";

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/* Inline line icons, 16px, stroke only. No emoji, no icon font. */
const ICON_PATHS: Record<string, ReactNode> = {
  pause: (
    <>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </>
  ),
  play: <path d="M8 5.5v13l10-6.5z" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  edit: (
    <>
      <path d="M14.5 5.5 18.5 9.5 9 19H5v-4z" />
      <path d="m13 7 4 4" />
    </>
  ),
  eye: (
    <>
      <path d="M3 12c2.4-4 5.4-6 9-6s6.6 2 9 6c-2.4 4-5.4 6-9 6s-6.6-2-9-6z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v5c0 4.6 3 7.8 7 9.5 4-1.7 7-4.9 7-9.5V6z" />
      <path d="m9 11.5 2.2 2.2L15.5 9.5" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 21 20H3z" />
      <path d="M12 10v4.5" />
      <path d="M12 17.4h.01" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </>
  ),
  undo: (
    <>
      <path d="M8.5 6 4 10.5 8.5 15" />
      <path d="M4 10.5h9a6 6 0 0 1 0 12h-3" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="m12 15 4-5" />
      <path d="M4 19h16" />
    </>
  ),
  dot: <circle cx="12" cy="12" r="3" />,
  inbox: (
    <>
      <path d="M4 13 6.5 5h11L20 13v6H4z" />
      <path d="M4 13h5l1.5 2h3L15 13h5" />
    </>
  ),
};

export type CheckpointIconName = keyof typeof ICON_PATHS;

export function CheckpointIcon({
  name,
  size = 16,
}: {
  name: CheckpointIconName;
  size?: number;
}) {
  return (
    <svg
      className="ux-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* StatusPill                                                          */
/* ------------------------------------------------------------------ */

export interface StatusPillProps {
  tone?: StatusTone;
  /** Show the 6px state dot. Defaults to true. */
  dot?: boolean;
  /** Pulse the dot for a live state. Honors reduced motion. */
  live?: boolean;
  children: ReactNode;
  className?: string;
}

export function StatusPill({
  tone = "neutral",
  dot = true,
  live = false,
  children,
  className,
}: StatusPillProps) {
  return (
    <span className={cx("ux-status-pill", `ux-tone-${tone}`, className)}>
      {dot ? (
        <span className={cx("ux-status-dot", live && "ux-status-dot-live")} aria-hidden="true" />
      ) : null}
      <span className="ux-status-pill-label">{children}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

export interface SidebarItem {
  label: string;
  count?: number;
  active?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
}

export interface SidebarSection {
  label: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  brand: ReactNode;
  user?: { name: string; role?: string };
  sections: SidebarSection[];
  footer?: ReactNode;
  /** Force the 64px rail at any width. Under 900px the rail applies by CSS. */
  collapsed?: boolean;
  onSelect?: (item: SidebarItem, section: SidebarSection) => void;
  className?: string;
  ariaLabel?: string;
}

export function Sidebar({
  brand,
  user,
  sections,
  footer,
  collapsed = false,
  onSelect,
  className,
  ariaLabel = "Primary",
}: SidebarProps) {
  return (
    <aside className={cx("ux-sidebar", collapsed && "ux-sidebar-collapsed", className)}>
      <div className="ux-sidebar-brand">{brand}</div>
      <nav className="ux-sidebar-nav" aria-label={ariaLabel}>
        {sections.map((section) => (
          <div className="ux-sidebar-section" key={section.label}>
            <p className="ux-sidebar-section-label">{section.label}</p>
            <ul className="ux-sidebar-list">
              {section.items.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className={cx("ux-sidebar-item", item.active && "ux-sidebar-item-active")}
                    aria-current={item.active ? "page" : undefined}
                    title={item.label}
                    onClick={() => {
                      item.onClick?.();
                      onSelect?.(item, section);
                    }}
                  >
                    <span className="ux-sidebar-item-icon" aria-hidden="true">
                      {item.icon ?? <CheckpointIcon name="dot" />}
                    </span>
                    <span className="ux-sidebar-item-label">{item.label}</span>
                    {typeof item.count === "number" ? (
                      <span className="ux-sidebar-item-count">{item.count}</span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      {footer ? <div className="ux-sidebar-footer">{footer}</div> : null}
      {user ? (
        <div className="ux-sidebar-user">
          <span className="ux-avatar" aria-hidden="true">
            {initials(user.name)}
          </span>
          <span className="ux-sidebar-user-text">
            <span className="ux-sidebar-user-name">{user.name}</span>
            {user.role ? <span className="ux-sidebar-user-role">{user.role}</span> : null}
          </span>
        </div>
      ) : null}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* TopBar                                                              */
/* ------------------------------------------------------------------ */

export interface TopBarProps {
  title: ReactNode;
  /** Breadcrumb trail shown before the title, for example ["Operations", "Runs"]. */
  breadcrumb?: string[];
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  /** Right aligned actions, for example an AgentBar or buttons. */
  actions?: ReactNode;
  /** Agent status node, usually a StatusPill. Rendered before actions. */
  agentStatus?: ReactNode;
  className?: string;
}

export function TopBar({
  title,
  breadcrumb,
  searchPlaceholder = "Search runs, workflows, apps",
  onSearch,
  actions,
  agentStatus,
  className,
}: TopBarProps) {
  const searchId = useId();
  return (
    <header className={cx("ux-topbar", className)}>
      <div className="ux-topbar-title">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav className="ux-topbar-breadcrumb" aria-label="Breadcrumb">
            {breadcrumb.map((crumb) => (
              <span className="ux-topbar-crumb" key={crumb}>
                {crumb}
                <span className="ux-topbar-crumb-sep" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </nav>
        ) : null}
        <span className="ux-topbar-heading">{title}</span>
      </div>
      <div className="ux-topbar-search">
        <CheckpointIcon name="search" />
        <label className="ux-visually-hidden" htmlFor={searchId}>
          Search
        </label>
        <input
          id={searchId}
          type="search"
          placeholder={searchPlaceholder}
          onChange={(event) => onSearch?.(event.target.value)}
        />
        <kbd className="ux-kbd" aria-hidden="true">
          /
        </kbd>
      </div>
      <div className="ux-topbar-actions">
        {agentStatus}
        {actions}
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* PageHeader                                                          */
/* ------------------------------------------------------------------ */

export interface PageHeaderProps {
  title: ReactNode;
  /** One or two sentence summary. Greeting plus handled and waiting counts fit here. */
  summary?: ReactNode;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ title, summary, eyebrow, actions, className }: PageHeaderProps) {
  return (
    <div className={cx("ux-page-header", className)}>
      <div className="ux-page-header-text">
        {eyebrow ? <p className="ux-eyebrow">{eyebrow}</p> : null}
        <h1 className="ux-page-header-title">{title}</h1>
        {summary ? <p className="ux-page-header-summary">{summary}</p> : null}
      </div>
      {actions ? <div className="ux-page-header-actions">{actions}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MetricCard                                                          */
/* ------------------------------------------------------------------ */

export interface MetricBreakdownItem {
  label: string;
  value: ReactNode;
  tone?: StatusTone;
}

export interface MetricCardProps {
  label: string;
  value: ReactNode;
  /** Small line under the value, for example a period or comparison. */
  detail?: ReactNode;
  breakdown?: MetricBreakdownItem[];
  className?: string;
}

export function MetricCard({ label, value, detail, breakdown, className }: MetricCardProps) {
  return (
    <section className={cx("ux-card", "ux-metric-card", className)} aria-label={label}>
      <p className="ux-metric-label">{label}</p>
      <p className="ux-metric-value">{value}</p>
      {detail ? <p className="ux-metric-detail">{detail}</p> : null}
      {breakdown && breakdown.length > 0 ? (
        <dl className="ux-metric-breakdown">
          {breakdown.map((item) => (
            <div className="ux-metric-breakdown-row" key={item.label}>
              <dt>
                <span
                  className={cx("ux-status-dot", `ux-tone-${item.tone ?? "neutral"}`)}
                  aria-hidden="true"
                />
                {item.label}
              </dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ConnectedAppCard                                                    */
/* ------------------------------------------------------------------ */

export interface ConnectedAppCardProps {
  name: string;
  detail?: string;
  metric?: ReactNode;
  metricLabel?: string;
  /** Connection state. A string renders as a neutral pill. */
  status?: StatusTone | string;
  statusLabel?: string;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

const TONES: StatusTone[] = ["success", "info", "warning", "danger", "neutral"];

export function ConnectedAppCard({
  name,
  detail,
  metric,
  metricLabel,
  status = "success",
  statusLabel,
  icon,
  onClick,
  className,
}: ConnectedAppCardProps) {
  const tone: StatusTone = TONES.includes(status as StatusTone) ? (status as StatusTone) : "neutral";
  const label = statusLabel ?? (typeof status === "string" && tone === "neutral" && status !== "neutral" ? status : tone === "success" ? "Connected" : tone);
  const body = (
    <>
      <span className="ux-app-tile" aria-hidden="true">
        {icon ?? initials(name)}
      </span>
      <span className="ux-app-text">
        <span className="ux-app-name">{name}</span>
        {detail ? <span className="ux-app-detail">{detail}</span> : null}
      </span>
      <span className="ux-app-metric">
        {metric !== undefined ? <span className="ux-app-metric-value">{metric}</span> : null}
        {metricLabel ? <span className="ux-app-metric-label">{metricLabel}</span> : null}
        <StatusPill tone={tone}>{label}</StatusPill>
      </span>
    </>
  );
  if (onClick) {
    return (
      <button type="button" className={cx("ux-card", "ux-app-card", "ux-app-card-button", className)} onClick={onClick}>
        {body}
      </button>
    );
  }
  return <section className={cx("ux-card", "ux-app-card", className)}>{body}</section>;
}

/* ------------------------------------------------------------------ */
/* RunList                                                             */
/* ------------------------------------------------------------------ */

export type RunState = "running" | "waiting" | "done" | "escalated";

export interface RunItem {
  id?: string;
  title: string;
  detail?: string;
  state: RunState;
  meta?: string;
  /** 0 to 100. Shown for running runs. */
  progress?: number;
}

export interface RunListProps {
  runs: RunItem[];
  title?: string;
  onSelect?: (run: RunItem) => void;
  className?: string;
}

const RUN_STATE_META: Record<RunState, { label: string; tone: StatusTone }> = {
  running: { label: "Running", tone: "info" },
  waiting: { label: "Waiting for approval", tone: "warning" },
  done: { label: "Done", tone: "success" },
  escalated: { label: "Escalated", tone: "danger" },
};

export function RunList({ runs, title, onSelect, className }: RunListProps) {
  return (
    <section className={cx("ux-card", "ux-run-list", className)} aria-label={title ?? "Live runs"}>
      {title ? (
        <div className="ux-card-header">
          <h2 className="ux-card-title">{title}</h2>
          <span className="ux-card-header-meta">{runs.length} runs</span>
        </div>
      ) : null}
      {runs.length === 0 ? (
        <EmptyState title="No runs yet" message="Runs appear here as the agent picks up work." />
      ) : (
        <ul className="ux-run-items">
          {runs.map((run, index) => {
            const meta = RUN_STATE_META[run.state];
            const progress = clamp(run.progress ?? 0, 0, 100);
            const inner = (
              <>
                <span
                  className={cx(
                    "ux-status-dot",
                    `ux-tone-${meta.tone}`,
                    run.state === "running" && "ux-status-dot-live",
                  )}
                  aria-hidden="true"
                />
                <span className="ux-run-text">
                  <span className="ux-run-title">{run.title}</span>
                  {run.detail ? <span className="ux-run-detail">{run.detail}</span> : null}
                  {run.state === "running" ? (
                    <span
                      className="ux-progress"
                      role="progressbar"
                      aria-valuenow={Math.round(progress)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${run.title} progress`}
                    >
                      <span className="ux-progress-fill" style={{ width: `${progress}%` }} />
                    </span>
                  ) : null}
                </span>
                <span className="ux-run-side">
                  <StatusPill tone={meta.tone}>{meta.label}</StatusPill>
                  {run.meta ? <span className="ux-run-meta">{run.meta}</span> : null}
                </span>
              </>
            );
            return (
              <li key={run.id ?? `${run.title}-${index}`}>
                {onSelect ? (
                  <button type="button" className="ux-run-item ux-run-item-button" onClick={() => onSelect(run)}>
                    {inner}
                  </button>
                ) : (
                  <div className="ux-run-item">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ApprovalQueue                                                       */
/* ------------------------------------------------------------------ */

export interface ApprovalItem {
  id: string;
  action: string;
  app: string;
  workflow: string;
  impact: string;
  impactTone?: StatusTone;
  due: string;
}

export interface ApprovalQueueProps {
  items: ApprovalItem[];
  title?: string;
  onApprove?: (id: string) => void;
  onReview?: (id: string) => void;
  /** Called with every selected id when the bulk approve button is used. */
  onApproveSelected?: (ids: string[]) => void;
  className?: string;
}

export function ApprovalQueue({
  items,
  title = "Approval queue",
  onApprove,
  onReview,
  onApproveSelected,
  className,
}: ApprovalQueueProps) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const selectedCount = items.filter((item) => selected.has(item.id)).length;
  const allSelected = items.length > 0 && selectedCount === items.length;

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected(allSelected ? new Set() : new Set(items.map((item) => item.id)));
  };

  return (
    <section className={cx("ux-card", "ux-approval-queue", className)} aria-label={title}>
      <div className="ux-card-header">
        <h2 className="ux-card-title">{title}</h2>
        <span className="ux-card-header-meta">
          {selectedCount > 0 ? `${selectedCount} selected` : `${items.length} waiting`}
        </span>
      </div>
      {items.length === 0 ? (
        <EmptyState
          title="Queue is clear"
          message="Nothing is waiting for approval. The agent keeps working inside its checkpoints."
        />
      ) : (
        <>
          <div className="ux-table-wrap">
            <table className="ux-table">
              <thead>
                <tr>
                  <th scope="col" className="ux-table-check">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      aria-label="Select all approvals"
                    />
                  </th>
                  <th scope="col">Action</th>
                  <th scope="col">App</th>
                  <th scope="col">Workflow</th>
                  <th scope="col">Impact</th>
                  <th scope="col">Due</th>
                  <th scope="col">
                    <span className="ux-visually-hidden">Decision</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className={selected.has(item.id) ? "ux-table-row-selected" : undefined}>
                    <td className="ux-table-check">
                      <input
                        type="checkbox"
                        checked={selected.has(item.id)}
                        onChange={() => toggle(item.id)}
                        aria-label={`Select ${item.action}`}
                      />
                    </td>
                    <td className="ux-table-primary">{item.action}</td>
                    <td>{item.app}</td>
                    <td>{item.workflow}</td>
                    <td>
                      <StatusPill tone={item.impactTone ?? "neutral"} dot={false}>
                        {item.impact}
                      </StatusPill>
                    </td>
                    <td className="ux-table-numeric">{item.due}</td>
                    <td>
                      <span className="ux-table-actions">
                        <button type="button" className="ux-btn ux-btn-ghost" onClick={() => onReview?.(item.id)}>
                          <CheckpointIcon name="eye" />
                          Review
                        </button>
                        <button type="button" className="ux-btn ux-btn-primary" onClick={() => onApprove?.(item.id)}>
                          <CheckpointIcon name="check" />
                          Approve
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {selectedCount > 0 ? (
            <div className="ux-approval-footer">
              <span className="ux-approval-footer-text">
                {selectedCount} {selectedCount === 1 ? "action" : "actions"} selected
              </span>
              <button type="button" className="ux-btn ux-btn-ghost" onClick={() => setSelected(new Set())}>
                Clear
              </button>
              <button
                type="button"
                className="ux-btn ux-btn-primary"
                onClick={() => {
                  const ids = items.filter((item) => selected.has(item.id)).map((item) => item.id);
                  if (onApproveSelected) onApproveSelected(ids);
                  else ids.forEach((id) => onApprove?.(id));
                  setSelected(new Set());
                }}
              >
                <CheckpointIcon name="check" />
                Approve selected
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ConfidenceMeter                                                     */
/* ------------------------------------------------------------------ */

export interface ConfidenceMeterProps {
  /** 0 to 100. */
  value: number;
  /** Below this value the meter shifts tone and the run should pause. */
  threshold?: number;
  label?: string;
  className?: string;
}

export function ConfidenceMeter({
  value,
  threshold = 70,
  label = "Confidence",
  className,
}: ConfidenceMeterProps) {
  const safeValue = clamp(value, 0, 100);
  const safeThreshold = clamp(threshold, 0, 100);
  const under = safeValue < safeThreshold;
  return (
    <div className={cx("ux-confidence", under && "ux-confidence-under", className)}>
      <div className="ux-confidence-head">
        <span className="ux-confidence-label">{label}</span>
        <span className="ux-confidence-value">
          {Math.round(safeValue)}%
          <span className="ux-confidence-threshold-note">pause under {Math.round(safeThreshold)}%</span>
        </span>
      </div>
      <div
        className="ux-confidence-track"
        role="meter"
        aria-label={label}
        aria-valuenow={Math.round(safeValue)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${Math.round(safeValue)} percent, pause threshold ${Math.round(safeThreshold)} percent`}
      >
        <span className="ux-confidence-fill" style={{ width: `${safeValue}%` }} />
        <span
          className="ux-confidence-marker"
          style={{ left: `${safeThreshold}%` }}
          aria-hidden="true"
        />
      </div>
      {under ? (
        <p className="ux-confidence-note">Under the threshold, so this step pauses for review.</p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CheckpointCard                                                      */
/* ------------------------------------------------------------------ */

export type CheckpointReason = "external" | "irreversible" | "confidence";

export interface CheckpointPreviewLine {
  label: string;
  before?: ReactNode;
  after: ReactNode;
}

export interface CheckpointCardProps {
  title: string;
  reason: CheckpointReason;
  /** Why the agent stopped, in one plain sentence. */
  detail?: string;
  preview: CheckpointPreviewLine[];
  /** 0 to 100. */
  confidence: number;
  threshold?: number;
  approveLabel?: string;
  rejectLabel?: string;
  editLabel?: string;
  /** Require ticking a reviewed box before approve enables. */
  requireReviewConfirm?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  onEdit?: () => void;
  className?: string;
}

const REASON_META: Record<CheckpointReason, { label: string; icon: CheckpointIconName; fallback: string }> = {
  external: {
    label: "Leaves the workspace",
    icon: "external",
    fallback: "This step sends something outside, so it pauses for a preview first.",
  },
  irreversible: {
    label: "Cannot be undone",
    icon: "undo",
    fallback: "This step cannot be reversed, so it pauses for a preview first.",
  },
  confidence: {
    label: "Confidence dropped",
    icon: "gauge",
    fallback: "Confidence fell under the threshold mid workflow, so this step pauses.",
  },
};

export function CheckpointCard({
  title,
  reason,
  detail,
  preview,
  confidence,
  threshold = 70,
  approveLabel = "Approve and continue",
  rejectLabel = "Reject",
  editLabel = "Edit first",
  requireReviewConfirm = false,
  onApprove,
  onReject,
  onEdit,
  className,
}: CheckpointCardProps) {
  const [reviewed, setReviewed] = useState(false);
  const meta = REASON_META[reason];
  const approveDisabled = requireReviewConfirm && !reviewed;
  return (
    <section className={cx("ux-card", "ux-checkpoint-card", className)} aria-label={`Checkpoint: ${title}`}>
      <div className="ux-checkpoint-banner">
        <span className="ux-checkpoint-banner-icon" aria-hidden="true">
          <CheckpointIcon name="pause" />
        </span>
        <span className="ux-checkpoint-banner-text">
          <span className="ux-checkpoint-banner-title">Paused at a checkpoint</span>
          <span className="ux-checkpoint-banner-detail">{detail ?? meta.fallback}</span>
        </span>
        <StatusPill tone="warning">
          <CheckpointIcon name={meta.icon} />
          {meta.label}
        </StatusPill>
      </div>

      <h2 className="ux-checkpoint-title">{title}</h2>

      <div className="ux-checkpoint-preview" aria-label="Preview of what will happen">
        <p className="ux-checkpoint-preview-label">Preview before anything runs</p>
        <dl className="ux-preview-lines">
          {preview.map((line) => (
            <div className="ux-preview-line" key={line.label}>
              <dt>{line.label}</dt>
              <dd>
                {line.before !== undefined ? (
                  <>
                    <span className="ux-preview-before">{line.before}</span>
                    <span className="ux-preview-arrow" aria-hidden="true">
                      to
                    </span>
                  </>
                ) : null}
                <span className="ux-preview-after">{line.after}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ConfidenceMeter value={confidence} threshold={threshold} />

      {requireReviewConfirm ? (
        <label className="ux-checkpoint-confirm">
          <input
            type="checkbox"
            checked={reviewed}
            onChange={(event) => setReviewed(event.target.checked)}
          />
          I reviewed the preview above
        </label>
      ) : null}

      <div className="ux-checkpoint-actions">
        <button type="button" className="ux-btn ux-btn-danger-ghost" onClick={onReject}>
          <CheckpointIcon name="x" />
          {rejectLabel}
        </button>
        {onEdit ? (
          <button type="button" className="ux-btn ux-btn-secondary" onClick={onEdit}>
            <CheckpointIcon name="edit" />
            {editLabel}
          </button>
        ) : null}
        <button
          type="button"
          className="ux-btn ux-btn-primary"
          disabled={approveDisabled}
          onClick={onApprove}
        >
          <CheckpointIcon name="check" />
          {approveLabel}
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* AgentBar                                                            */
/* ------------------------------------------------------------------ */

export interface AgentBarProps {
  active?: boolean;
  runningCount?: number;
  paused?: boolean;
  onPauseToggle?: () => void;
  onNewWorkflow?: () => void;
  className?: string;
}

export function AgentBar({
  active = true,
  runningCount = 0,
  paused = false,
  onPauseToggle,
  onNewWorkflow,
  className,
}: AgentBarProps) {
  const status = paused ? "Agent paused" : active ? "Agent active" : "Agent idle";
  return (
    <div className={cx("ux-agent-bar", className)}>
      <StatusPill tone={paused ? "warning" : active ? "success" : "neutral"} live={active && !paused}>
        {status}
        {runningCount > 0 ? `, ${runningCount} running` : ""}
      </StatusPill>
      <button
        type="button"
        className="ux-btn ux-btn-secondary ux-btn-pause"
        onClick={onPauseToggle}
        aria-pressed={paused}
      >
        <CheckpointIcon name={paused ? "play" : "pause"} />
        {paused ? "Resume agent" : "Pause agent"}
      </button>
      <button type="button" className="ux-btn ux-btn-primary" onClick={onNewWorkflow}>
        <CheckpointIcon name="plus" />
        New workflow
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ActivityBars                                                        */
/* ------------------------------------------------------------------ */

export interface ActivityStat {
  label: string;
  value: ReactNode;
}

export interface ActivityBarsProps {
  data: number[];
  labels?: string[];
  stats?: ActivityStat[];
  title?: string;
  /** Unit read out for screen readers, for example "actions". */
  unit?: string;
  className?: string;
}

export function ActivityBars({
  data,
  labels,
  stats,
  title = "Actions by day",
  unit = "actions",
  className,
}: ActivityBarsProps) {
  const max = useMemo(() => Math.max(1, ...data), [data]);
  const summary = data
    .map((value, index) => `${labels?.[index] ?? `Day ${index + 1}`}: ${value} ${unit}`)
    .join(", ");
  return (
    <section className={cx("ux-card", "ux-activity", className)} aria-label={title}>
      <div className="ux-card-header">
        <h2 className="ux-card-title">{title}</h2>
      </div>
      <div className="ux-activity-chart" role="img" aria-label={summary}>
        {data.map((value, index) => (
          <div className="ux-activity-column" key={`${labels?.[index] ?? index}-${index}`}>
            <span className="ux-activity-value">{value}</span>
            <span className="ux-activity-track">
              <span
                className="ux-activity-bar"
                style={{ height: `${Math.max(4, (value / max) * 100)}%` }}
              />
            </span>
            <span className="ux-activity-label">{labels?.[index] ?? ""}</span>
          </div>
        ))}
      </div>
      {stats && stats.length > 0 ? (
        <dl className="ux-activity-stats">
          {stats.map((stat) => (
            <div className="ux-activity-stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Redline                                                             */
/* ------------------------------------------------------------------ */

export interface RedlineProps {
  label: string;
  /** Dimension callout, for example "248" or "52 high". */
  dimension?: string;
  children: ReactNode;
  className?: string;
}

export function Redline({ label, dimension, children, className }: RedlineProps) {
  return (
    <figure className={cx("ux-redline", className)}>
      <span className="ux-redline-tag">{label}</span>
      <div className="ux-redline-body">{children}</div>
      {dimension ? (
        <figcaption className="ux-redline-dimension">
          <span className="ux-redline-line" aria-hidden="true" />
          <span className="ux-redline-dimension-value">{dimension}</span>
          <span className="ux-redline-line" aria-hidden="true" />
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* DirectionCard                                                       */
/* ------------------------------------------------------------------ */

export interface DirectionCardProps {
  product: string;
  character: string;
  world: string;
  moments: string;
  signature: string;
  title?: string;
  className?: string;
}

export function DirectionCard({
  product,
  character,
  world,
  moments,
  signature,
  title = "Direction in five lines",
  className,
}: DirectionCardProps) {
  const lines: Array<[string, string]> = [
    ["Product", product],
    ["Character", character],
    ["World", world],
    ["Moments", moments],
    ["Signature", signature],
  ];
  return (
    <section className={cx("ux-card", "ux-direction-card", className)} aria-label={title}>
      <div className="ux-card-header">
        <h2 className="ux-card-title">{title}</h2>
      </div>
      <dl className="ux-direction-lines">
        {lines.map(([label, value]) => (
          <div className="ux-direction-line" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* AuditList                                                           */
/* ------------------------------------------------------------------ */

export type AuditSeverity = "high" | "medium" | "low";

export interface AuditItem {
  sign: string;
  where: string;
  severity: AuditSeverity;
  fixed: boolean;
}

export interface AuditListProps {
  items: AuditItem[];
  title?: string;
  onToggle?: (index: number, item: AuditItem) => void;
  className?: string;
}

const SEVERITY_TONE: Record<AuditSeverity, StatusTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

export function AuditList({ items, title = "Slop audit", onToggle, className }: AuditListProps) {
  const [local, setLocal] = useState<AuditItem[] | null>(null);
  const shown = local ?? items;
  const fixedCount = shown.filter((item) => item.fixed).length;

  const toggle = (index: number) => {
    const next = shown.map((item, i) => (i === index ? { ...item, fixed: !item.fixed } : item));
    setLocal(next);
    onToggle?.(index, next[index] as AuditItem);
  };

  return (
    <section className={cx("ux-card", "ux-audit-list", className)} aria-label={title}>
      <div className="ux-card-header">
        <h2 className="ux-card-title">{title}</h2>
        <span className="ux-card-header-meta">
          {fixedCount} of {shown.length} fixed
        </span>
      </div>
      <div
        className="ux-progress ux-audit-progress"
        role="progressbar"
        aria-valuenow={shown.length ? Math.round((fixedCount / shown.length) * 100) : 100}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Audit fixes complete"
      >
        <span
          className="ux-progress-fill"
          style={{ width: `${shown.length ? (fixedCount / shown.length) * 100 : 100}%` }}
        />
      </div>
      <ul className="ux-audit-items">
        {shown.map((item, index) => (
          <li key={`${item.sign}-${index}`}>
            <label className={cx("ux-audit-item", item.fixed && "ux-audit-item-fixed")}>
              <input
                type="checkbox"
                checked={item.fixed}
                onChange={() => toggle(index)}
                aria-label={`Mark fixed: ${item.sign}`}
              />
              <span className="ux-audit-text">
                <span className="ux-audit-sign">{item.sign}</span>
                <span className="ux-audit-where">{item.where}</span>
              </span>
              <StatusPill tone={item.fixed ? "success" : SEVERITY_TONE[item.severity]} dot={false}>
                {item.fixed ? "Fixed" : item.severity}
              </StatusPill>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PassList                                                            */
/* ------------------------------------------------------------------ */

export const DEFAULT_PASSES = [
  "Spacing",
  "Color",
  "Icons",
  "Copy",
  "Type",
  "Layout",
  "Details",
  "Visuals",
  "Motion",
] as const;

export interface PassListProps {
  passes?: readonly string[];
  /** Index of the pass in progress. */
  activeIndex?: number;
  /** Last completed index, inclusive. Use -1 when nothing is done. */
  doneThrough?: number;
  onSelect?: (index: number, pass: string) => void;
  title?: string;
  className?: string;
}

export function PassList({
  passes = DEFAULT_PASSES,
  activeIndex = 0,
  doneThrough = -1,
  onSelect,
  title = "Nine passes, in order",
  className,
}: PassListProps) {
  return (
    <section className={cx("ux-card", "ux-pass-list", className)} aria-label={title}>
      <div className="ux-card-header">
        <h2 className="ux-card-title">{title}</h2>
        <span className="ux-card-header-meta">
          {clamp(doneThrough + 1, 0, passes.length)} of {passes.length} done
        </span>
      </div>
      <ol className="ux-pass-items">
        {passes.map((pass, index) => {
          const state = index <= doneThrough ? "done" : index === activeIndex ? "active" : "todo";
          const inner = (
            <>
              <span className="ux-pass-index" aria-hidden="true">
                {state === "done" ? <CheckpointIcon name="check" /> : index + 1}
              </span>
              <span className="ux-pass-name">{pass}</span>
              <span className="ux-pass-state">
                {state === "done" ? "Done" : state === "active" ? "In progress" : "Queued"}
              </span>
            </>
          );
          return (
            <li key={pass}>
              {onSelect ? (
                <button
                  type="button"
                  className={cx("ux-pass-item", `ux-pass-item-${state}`)}
                  aria-current={state === "active" ? "step" : undefined}
                  onClick={() => onSelect(index, pass)}
                >
                  {inner}
                </button>
              ) : (
                <div
                  className={cx("ux-pass-item", `ux-pass-item-${state}`)}
                  aria-current={state === "active" ? "step" : undefined}
                >
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* StyleDirectionCard                                                  */
/* ------------------------------------------------------------------ */

export interface StyleDirectionCardProps {
  name: string;
  description: string;
  swatches: string[];
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function StyleDirectionCard({
  name,
  description,
  swatches,
  selected = false,
  onSelect,
  className,
}: StyleDirectionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cx("ux-card", "ux-style-card", selected && "ux-style-card-selected", className)}
      onClick={onSelect}
    >
      <span className="ux-style-swatches" aria-hidden="true">
        {swatches.map((swatch) => (
          <span className="ux-style-swatch" key={swatch} style={{ background: swatch }} />
        ))}
      </span>
      <span className="ux-style-head">
        <span className="ux-style-name">{name}</span>
        {selected ? (
          <StatusPill tone="success">
            <CheckpointIcon name="check" />
            Selected
          </StatusPill>
        ) : null}
      </span>
      <span className="ux-style-description">{description}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* EmptyState                                                          */
/* ------------------------------------------------------------------ */

export interface EmptyStateProps {
  title: string;
  message?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, message, action, className }: EmptyStateProps) {
  return (
    <div className={cx("ux-empty-state", className)}>
      <span className="ux-empty-icon" aria-hidden="true">
        <CheckpointIcon name="inbox" />
      </span>
      <p className="ux-empty-title">{title}</p>
      {message ? <p className="ux-empty-message">{message}</p> : null}
      {action ? <div className="ux-empty-action">{action}</div> : null}
    </div>
  );
}

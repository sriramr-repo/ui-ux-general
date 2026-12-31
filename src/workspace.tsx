import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Avatar, Badge, Button, Card, Checkbox, Progress } from "./components";

/*
  Team workspace set. Patterns from a dashboard showcase reel, rebuilt
  original on solid surfaces: splash, collaboration hero, trend stats,
  time tracking, notifications, media list, weekly focus, profile,
  activity, saved collections. Pair with workspace.css. Prefix: ux-
*/

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------------------------------------------------------- splash */

export type WorkspaceSplashProps = {
  brand: string;
  title: string;
  subtitle?: string;
  state?: "title" | "loading" | "ready";
  className?: string;
};

export function WorkspaceSplash({ brand, title, subtitle, state = "loading", className }: WorkspaceSplashProps) {
  return (
    <div className={cx("ux-splash", `ux-splash--${state}`, className)} role="status" aria-label={`${brand} ${state}`}>
      <span className="ux-splash-mark" aria-hidden="true">{brand.slice(0, 1)}</span>
      <p className="ux-splash-title">{title}</p>
      {subtitle ? <p className="ux-splash-subtitle">{subtitle}</p> : null}
      {state === "loading" ? <span className="ux-splash-bar" aria-hidden="true"><span /></span> : null}
    </div>
  );
}

/* ---------------------------------------------------------- team hero */

export type TeamHeroCardProps = {
  title: string;
  message: string;
  members: string[];
  memberCount?: number;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function TeamHeroCard({ title, message, members, memberCount, actionLabel, onAction, className }: TeamHeroCardProps) {
  const extra = memberCount !== undefined ? Math.max(memberCount - members.length, 0) : 0;
  return (
    <section className={cx("ux-team-hero", className)}>
      <div className="ux-team-hero-copy">
        <h3>{title}</h3>
        <p>{message}</p>
        {actionLabel ? <Button variant="primary" onClick={onAction}>{actionLabel}</Button> : null}
      </div>
      <div className="ux-member-stack" aria-label={`${memberCount ?? members.length} members`}>
        {members.map((name) => <Avatar key={name} name={name} size={32} />)}
        {extra > 0 ? <span className="ux-member-more">+{extra}</span> : null}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- trend stat */

export type TrendStatCardProps = {
  label: string;
  value: string;
  change: string;
  direction?: "up" | "down";
  icon?: ReactNode;
  gradient?: string;
  className?: string;
};

export function TrendStatCard({ label, value, change, direction = "up", icon, gradient, className }: TrendStatCardProps) {
  return (
    <article
      className={cx("ux-trend-stat", className)}
      style={gradient ? ({ "--ux-trend-gradient": gradient } as CSSProperties) : undefined}
    >
      <div className="ux-trend-stat-head">
        <div className="ux-trend-stat-copy">
          <p className="ux-trend-stat-label">{label}</p>
          <p className="ux-trend-stat-value">{value}</p>
          <p className={cx("ux-trend-stat-change", direction === "down" && "is-down")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" /><path d="M8 7h9v9" />
            </svg>
            {change}
          </p>
        </div>
        {icon ? <span className="ux-trend-stat-icon" aria-hidden="true">{icon}</span> : null}
      </div>
    </article>
  );
}

/* ---------------------------------------------------------- time tracker */

export type TimeTrackerCardProps = {
  label?: string;
  initialSeconds?: number;
  goalHours?: number;
  className?: string;
};

export function TimeTrackerCard({ label = "Time tracked today", initialSeconds = 0, goalHours = 8, className }: TimeTrackerCardProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const hours = seconds / 3600;
  const hh = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <Card title={label} className={className} action={<Badge tone={running ? "success" : "neutral"} dot>{running ? "Running" : "Paused"}</Badge>}>
      <p className="ux-time-clock" aria-live="off">{hh}:{mm}:{ss}</p>
      <Progress label={`${hours.toFixed(1)}h of ${goalHours}h goal`} value={Math.min((hours / goalHours) * 100, 100)} showValue />
      <div className="ux-inline-actions">
        <Button variant="primary" onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</Button>
        <Button onClick={() => { setRunning(false); setSeconds(0); }}>Reset</Button>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------- notifications */

export type NotificationItem = { id: string; title: string; detail?: string; time: string; unread?: boolean };
export type NotificationListProps = {
  title?: string;
  items: NotificationItem[];
  onMarkAllRead?: () => void;
  className?: string;
};

export function NotificationList({ title = "Notifications", items, onMarkAllRead, className }: NotificationListProps) {
  const unread = items.filter((i) => i.unread).length;
  return (
    <Card title={title} className={className} action={unread > 0 ? <Button variant="ghost" onClick={onMarkAllRead}>Mark all read</Button> : undefined}>
      <ul className="ux-notification-list">
        {items.map((item) => (
          <li key={item.id} className={cx(item.unread && "is-unread")}>
            <span className="ux-notification-dot" aria-hidden="true" />
            <div>
              <p className="ux-notification-title">{item.title}</p>
              {item.detail ? <p className="ux-notification-detail">{item.detail}</p> : null}
            </div>
            <time>{item.time}</time>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------------------------------------------------- media list */

export type MediaItem = { id: string; title: string; meta: string; duration?: string; tone?: string };
export type MediaListProps = { title?: string; items: MediaItem[]; onSelect?: (id: string) => void; className?: string };

export function MediaList({ title = "Last videos", items, onSelect, className }: MediaListProps) {
  return (
    <Card title={title} className={className}>
      <ul className="ux-media-list">
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => onSelect?.(item.id)}>
              <span className="ux-media-thumb" style={item.tone ? { background: item.tone } : undefined} aria-hidden="true">
                <span className="ux-media-play" />
              </span>
              <span className="ux-media-copy">
                <span className="ux-media-title">{item.title}</span>
                <span className="ux-media-meta">{item.meta}</span>
              </span>
              {item.duration ? <span className="ux-media-duration">{item.duration}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ---------------------------------------------------------- focus week */

export type FocusItem = { id: string; label: string; done?: boolean };
export type FocusWeekCardProps = { title?: string; items: FocusItem[]; className?: string };

export function FocusWeekCard({ title = "Focus this week", items: initial, className }: FocusWeekCardProps) {
  const [items, setItems] = useState(initial);
  const done = items.filter((i) => i.done).length;
  return (
    <Card title={title} className={className} action={<Badge tone="accent">{done}/{items.length}</Badge>}>
      <Progress label="Weekly focus" value={items.length ? (done / items.length) * 100 : 0} showValue />
      <div className="ux-focus-list">
        {items.map((item) => (
          <Checkbox
            key={item.id}
            label={item.label}
            checked={Boolean(item.done)}
            onChange={(e) => setItems(items.map((i) => i.id === item.id ? { ...i, done: e.target.checked } : i))}
          />
        ))}
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------- profile */

export type ProfileSummaryCardProps = {
  name: string;
  role: string;
  about?: string;
  metrics: Array<{ label: string; value: string }>;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function ProfileSummaryCard({ name, role, about, metrics, actionLabel, onAction, className }: ProfileSummaryCardProps) {
  return (
    <section className={cx("ux-profile-summary", className)}>
      <div className="ux-profile-head">
        <Avatar name={name} size={40} />
        <div>
          <h3>{name}</h3>
          <p>{role}</p>
        </div>
        {actionLabel ? <Button onClick={onAction}>{actionLabel}</Button> : null}
      </div>
      {about ? <p className="ux-profile-about">{about}</p> : null}
      <dl className="ux-profile-metrics">
        {metrics.map((m) => (
          <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------- activity feed */

export type ActivityItem = { id: string; actor: string; action: string; time: string };
export type ActivityFeedProps = { title?: string; items: ActivityItem[]; className?: string };

export function ActivityFeed({ title = "Recent activity", items, className }: ActivityFeedProps) {
  return (
    <Card title={title} className={className}>
      <ol className="ux-activity-feed">
        {items.map((item) => (
          <li key={item.id}>
            <Avatar name={item.actor} size={24} />
            <p><strong>{item.actor}</strong> {item.action}</p>
            <time>{item.time}</time>
          </li>
        ))}
      </ol>
    </Card>
  );
}

/* ---------------------------------------------------------- collections */

export type SavedCollectionCardProps = {
  title: string;
  count: number;
  detail?: string;
  tone?: string;
  saved?: boolean;
  onToggleSave?: () => void;
  className?: string;
};

export function SavedCollectionCard({ title, count, detail, tone, saved = true, onToggleSave, className }: SavedCollectionCardProps) {
  return (
    <article className={cx("ux-collection-card", className)}>
      <div className="ux-collection-cover" style={tone ? { background: tone } : undefined} aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="ux-collection-copy">
        <h4>{title}</h4>
        <p>{count} items{detail ? ` · ${detail}` : ""}</p>
      </div>
      <Button variant={saved ? "secondary" : "primary"} onClick={onToggleSave} aria-pressed={saved}>
        {saved ? "Saved" : "Save"}
      </Button>
    </article>
  );
}

export type CollectionGridProps = { title?: string; children: ReactNode; className?: string };

export function CollectionGrid({ title = "Saved for later", children, className }: CollectionGridProps) {
  return (
    <section className={cx("ux-collection-grid-wrap", className)}>
      <h3 className="ux-collection-grid-title">{title}</h3>
      <div className="ux-collection-grid">{children}</div>
    </section>
  );
}

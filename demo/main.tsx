import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Accordion, ActivityBars, AgentBar, Alert, ApprovalQueue, AuditList, Avatar, Badge,
  Breadcrumb, Button, Card, Checkbox, CheckpointCard, Chip, ConfidenceMeter,
  ConnectedAppCard, DirectionCard, Divider, Drawer, DropdownMenu, EmptyState, IconButton,
  Input, Keycap, MetricCard, Modal, PageHeader, Pagination, PassList, Progress, RadioGroup,
  Redline, RunList, Select, Sidebar, Skeleton, Slider, Spinner, Stat, StatusPill,
  StyleDirectionCard, Switch, Table, Tabs, Textarea, ToastStack, Tooltip, TopBar,
  ActivityFeed, CollectionGrid, FocusWeekCard, MediaList, NotificationList,
  ProfileSummaryCard, SavedCollectionCard, TeamHeroCard, TimeTrackerCard,
  TrendStatCard, WorkspaceSplash,
} from "../src/index";
import "../src/ui.css";
import "../src/checkpoint.css";
import "../src/workspace.css";
import "./demo.css";

type Theme = "light" | "dark" | "field-guide" | "notebook" | "hover";
const THEMES: Array<{ id: Theme; label: string }> = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "field-guide", label: "Field Guide" },
  { id: "notebook", label: "Notebook" },
  { id: "hover", label: "Hover" },
];
const SECTIONS = ["Dashboard", "Workspace", "Checkpoints", "Rules", "Primitives", "Forms", "Overlays", "Data"] as const;
type Section = (typeof SECTIONS)[number];

const APPROVALS = [
  { id: "a1", action: "Send renewal quote to Northwind", app: "Mail", workflow: "Renewal follow-up", impact: "Client-facing", impactTone: "warning" as const, due: "in 2h" },
  { id: "a2", action: "Issue invoice INV-2041", app: "Billing", workflow: "Month-end billing", impact: "Irreversible", impactTone: "danger" as const, due: "today" },
  { id: "a3", action: "Update 18 deal records from call notes", app: "CRM", workflow: "CRM sync", impact: "Internal", impactTone: "neutral" as const, due: "tomorrow" },
];

const STAT_ICONS = {
  bag: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7 5 3H2" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>),
  users: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" /><path d="M16 5.5a3.5 3.5 0 0 1 0 5.6M18.5 15.4c1.7.7 2.5 2.2 2.5 4.6" /></svg>),
  dollar: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 6.5c-.8-1.2-2.6-2-5-2-3 0-5 1.6-5 3.8 0 5.4 10 3.2 10 7.4 0 2.2-2.2 3.8-5 3.8-2.6 0-4.5-1-5.3-2.4" /></svg>),
  refund: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>),
};

function App() {
  const [theme, setTheme] = useState<Theme>("light");
  const [section, setSection] = useState<Section>(() => {
    const fromHash = window.location.hash.replace("#", "").toLowerCase();
    return SECTIONS.find((s) => s.toLowerCase() === fromHash) ?? "Dashboard";
  });
  const [paused, setPaused] = useState(false);
  const [approvals, setApprovals] = useState(APPROVALS);
  const [checkpoint, setCheckpoint] = useState<"pending" | "approved" | "rejected">("pending");
  const [confidence, setConfidence] = useState(62);
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: string; title: string; message: string; tone: "success" | "info" }>>([]);
  const [page, setPage] = useState(2);
  const [radio, setRadio] = useState("auto");
  const [slider, setSlider] = useState(70);
  const [switchOn, setSwitchOn] = useState(true);
  const [checked, setChecked] = useState(true);
  const [chip, setChip] = useState("All");
  const [pass, setPass] = useState(2);
  const [splash, setSplash] = useState<"title" | "loading" | "ready">("loading");
  const [notes, setNotes] = useState<Array<{ id: string; title: string; detail?: string; time: string; unread?: boolean }>>([
    { id: "n1", title: "Pri Krish mentioned you", detail: "Launch plan, section 3 needs your numbers.", time: "4m", unread: true },
    { id: "n2", title: "Weekly report is ready", detail: "Pipeline summary for November 2026.", time: "1h", unread: true },
    { id: "n3", title: "Adam Chan joined the workspace", time: "Yesterday" },
  ]);
  const [saved, setSaved] = useState<Record<string, boolean>>({ c1: true, c2: true, c3: false });

  useEffect(() => {
    document.documentElement.dataset.theme = theme === "light" ? "" : theme;
    if (theme === "light") delete document.documentElement.dataset.theme;
  }, [theme]);

  const toast = (title: string, message: string) =>
    setToasts((t) => [...t, { id: String(Date.now()), title, message, tone: "success" as const }]);

  return (
    <div className="ux-root demo">
      <header className="demo-header">
        <div className="demo-brand"><span className="demo-mark">u</span> ui-ux-general <Badge tone="accent">0.2.1</Badge></div>
        <nav className="demo-nav" aria-label="Sections">
          {SECTIONS.map((s) => (
            <button key={s} className={section === s ? "demo-nav-item is-active" : "demo-nav-item"} onClick={() => { setSection(s); window.history.replaceState(null, "", `#${s.toLowerCase()}`); }}>{s}</button>
          ))}
        </nav>
        <div className="demo-themes" role="group" aria-label="Theme">
          {THEMES.map((t) => (
            <Chip key={t.id} selected={theme === t.id} onClick={() => setTheme(t.id)}>{t.label}</Chip>
          ))}
        </div>
      </header>

      <main className="demo-main">
        {section === "Dashboard" && (
          <div className="demo-shell">
            <Sidebar
              brand="Studio ops"
              user={{ name: "Sri Ramanan", role: "Admin" }}
              sections={[
                { label: "Overview", items: [{ label: "Home", active: true }, { label: "Approvals", count: approvals.length }, { label: "Activity" }] },
                { label: "Operations", items: [{ label: "Inbox", count: 24 }, { label: "Tasks" }, { label: "Documents" }, { label: "Clients" }, { label: "CRM" }, { label: "Reports" }] },
                { label: "Automation", items: [{ label: "Workflows" }, { label: "Integrations" }, { label: "Knowledge" }] },
              ]}
            />
            <div className="demo-content">
              <TopBar title="Home" searchPlaceholder="Search" agentStatus={<StatusPill tone={paused ? "warning" : "success"} live={!paused}>{paused ? "Agent paused" : "Agent active"}</StatusPill>} />
              <PageHeader
                title="Good afternoon, Sri"
                summary={`The agent handled 46 actions since this morning. ${approvals.length} are waiting for your approval.`}
                actions={<AgentBar active={!paused} runningCount={3} paused={paused} onPauseToggle={() => setPaused(!paused)} onNewWorkflow={() => toast("Workflow draft created", "It stays a draft until you approve the first run.")} />}
              />
              <div className="demo-grid demo-grid--wide">
                <MetricCard label="Time saved this week" value="31h 20m" breakdown={[
                  { label: "214 actions", value: "", tone: "info" },
                  { label: "198 automatic", value: "", tone: "success" },
                  { label: "16 approved by you", value: "", tone: "warning" },
                ]} />
                <div className="demo-grid demo-grid--apps">
                  <ConnectedAppCard name="Mail" detail="ops@studio.co" metric="142" metricLabel="emails triaged" status="success" statusLabel="Connected" />
                  <ConnectedAppCard name="Chat" detail="#ops, #clients" metric="64" metricLabel="replies drafted" status="success" statusLabel="Connected" />
                  <ConnectedAppCard name="CRM" detail="Clients base" metric="211" metricLabel="records synced" status="success" statusLabel="Connected" />
                  <ConnectedAppCard name="Docs" detail="Shared drive" metric="38" metricLabel="docs generated" status="success" statusLabel="Connected" />
                </div>
              </div>
              <div className="demo-grid demo-grid--wide">
                <RunList title="Live runs" runs={[
                  { id: "r1", title: "Drafting replies to 12 unread client emails", detail: "Inbox triage, step 3 of 5", state: "running", progress: 60, meta: "now" },
                  { id: "r2", title: "Invoice INV-2041 ready, needs your approval", detail: "Month-end billing, paused 14m", state: "waiting", meta: "14m" },
                  { id: "r3", title: "Updated 18 deal records from call notes", detail: "CRM sync, 2m 41s", state: "done", meta: "2m" },
                  { id: "r4", title: "Generated weekly pipeline report", detail: "Weekly ops report, 58s", state: "done", meta: "1h" },
                ]} />
                <ActivityBars title="Actions by day" unit="actions" data={[42, 58, 71, 49, 66, 38, 54]} labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
                  stats={[{ label: "Success rate", value: "98.6%" }, { label: "Avg. run", value: "1m 12s" }, { label: "Escalations", value: "3" }]} />
              </div>
              <ApprovalQueue items={approvals} title="Needs your approval"
                onApprove={(id) => { setApprovals(approvals.filter((a) => a.id !== id)); toast("Approved", "The agent will run it now and log the result."); }}
                onReview={() => setSection("Checkpoints")} />
            </div>
          </div>
        )}


        {section === "Workspace" && (
          <div className="demo-stack">
            <PageHeader title="Team workspace" summary="Collaboration hero, trend stats, time tracking, notifications, media, weekly focus, profile, and saved collections on solid surfaces." />
            <div className="demo-grid">
              <WorkspaceSplash brand="Studio" title="Team Workspace" subtitle="November 2026" state={splash} />
              <Card title="Splash states">
                <p className="demo-muted">Title card, deep green loading with animated mark, ready. One signal color, everything else quiet.</p>
                <div className="demo-row">
                  {(["title", "loading", "ready"] as const).map((st) => (
                    <Chip key={st} selected={splash === st} onClick={() => setSplash(st)}>{st}</Chip>
                  ))}
                </div>
              </Card>
            </div>
            <TeamHeroCard
              title="Work is better together"
              message="Share updates, track time, and keep the week in one calm view. Members see the same numbers at the same moment."
              members={["Pri Krish", "Adam Chan", "William Ruiz", "Rohit Banda"]}
              memberCount={12}
              actionLabel="Invite member"
              onAction={() => toast("Invite drafted", "It sends after your approval checkpoint.")}
            />
            <div className="demo-grid demo-grid--stats">
              <TrendStatCard label="Orders" value="1,284" change="12.4% this week" icon={STAT_ICONS.bag} gradient="linear-gradient(135deg, #f97316, #ea580c)" />
              <TrendStatCard label="Members" value="248" change="8 joined" icon={STAT_ICONS.users} gradient="linear-gradient(135deg, #10b981, #047857)" />
              <TrendStatCard label="Revenue" value="$48,210" change="8.2% vs October" icon={STAT_ICONS.dollar} gradient="linear-gradient(135deg, #3b82f6, #1d4ed8)" />
              <TrendStatCard label="Refunds" value="17" change="2.1% this week" direction="down" icon={STAT_ICONS.refund} gradient="linear-gradient(135deg, #8b5cf6, #6d28d9)" />
            </div>
            <div className="demo-grid">
              <TimeTrackerCard initialSeconds={37440} goalHours={12} />
              <NotificationList items={notes} onMarkAllRead={() => setNotes(notes.map((n) => ({ ...n, unread: false })))} />
            </div>
            <div className="demo-grid">
              <MediaList items={[
                { id: "v1", title: "Launch walkthrough", meta: "Pri Krish · Nov 24", duration: "04:12", tone: "#0d2b1e" },
                { id: "v2", title: "Customer call highlights", meta: "Adam Chan · Nov 21", duration: "08:47", tone: "#3f4c3f" },
                { id: "v3", title: "Design review recording", meta: "William Ruiz · Nov 18", duration: "12:03", tone: "#556455" },
              ]} onSelect={() => toast("Opening video", "Playback stays inside the workspace.")} />
              <FocusWeekCard items={[
                { id: "f1", label: "Ship onboarding flow", done: true },
                { id: "f2", label: "Review pricing page copy", done: true },
                { id: "f3", label: "Interview two design partners" },
                { id: "f4", label: "Publish weekly update" },
              ]} />
            </div>
            <div className="demo-grid">
              <ProfileSummaryCard
                name="Hannah Brooks"
                role="Product designer · Team Workspace"
                about="Leads dashboard design and the weekly focus ritual. Keeps numbers honest and meetings short."
                metrics={[
                  { label: "Projects", value: "18" },
                  { label: "Tasks done", value: "342" },
                  { label: "Hours", value: "1,204" },
                  { label: "Streak", value: "26d" },
                ]}
                actionLabel="Message"
                onAction={() => toast("Message drafted", "Review it before sending.")}
              />
              <ActivityFeed items={[
                { id: "a1", actor: "Pri Krish", action: "approved the launch checklist", time: "12m" },
                { id: "a2", actor: "Adam Chan", action: "uploaded 3 customer recordings", time: "1h" },
                { id: "a3", actor: "William Ruiz", action: "closed the pricing review", time: "3h" },
                { id: "a4", actor: "Rohit Banda", action: "saved a collection for later", time: "Yesterday" },
              ]} />
            </div>
            <CollectionGrid>
              <SavedCollectionCard title="Launch references" count={24} detail="Updated today" tone="#0d2b1e" saved={saved.c1} onToggleSave={() => setSaved({ ...saved, c1: !saved.c1 })} />
              <SavedCollectionCard title="Customer stories" count={16} detail="Updated Nov 22" tone="#3f4c3f" saved={saved.c2} onToggleSave={() => setSaved({ ...saved, c2: !saved.c2 })} />
              <SavedCollectionCard title="Design inspiration" count={41} detail="Updated Nov 15" tone="#6f7f6f" saved={saved.c3} onToggleSave={() => setSaved({ ...saved, c3: !saved.c3 })} />
            </CollectionGrid>
          </div>
        )}

        {section === "Checkpoints" && (
          <div className="demo-stack">
            <PageHeader title="Safe checkpoints" summary="Logs are easy. Safe checkpoints are the real design work. Hard pause plus preview before anything external or irreversible, autonomous steps unless confidence drops." />
            <div className="demo-grid">
              {checkpoint === "pending" ? (
                <CheckpointCard
                  title="Send renewal quote to Northwind"
                  reason="external"
                  detail="This leaves the building and commits a price. The agent stopped before sending."
                  confidence={confidence}
                  threshold={80}
                  requireReviewConfirm
                  preview={[
                    { label: "To", before: "draft", after: "ops@northwind.example" },
                    { label: "Quote", before: "$18,400", after: "$17,200 with renewal discount" },
                    { label: "Terms", after: "Net 30, valid 14 days" },
                  ]}
                  onApprove={() => { setCheckpoint("approved"); toast("Checkpoint approved", "Quote sent and logged."); }}
                  onReject={() => setCheckpoint("rejected")}
                  onEdit={() => toast("Opened for edit", "Your changes return to the same checkpoint.")}
                />
              ) : (
                <Card title={checkpoint === "approved" ? "Approved and sent" : "Rejected, nothing sent"}>
                  <p className="demo-muted">The decision, preview, and confidence score are in the log either way.</p>
                  <Button onClick={() => setCheckpoint("pending")}>Reset checkpoint</Button>
                </Card>
              )}
              <Card title="Confidence gate">
                <p className="demo-muted">Mid-workflow steps run on their own while confidence holds. Drag it under the threshold and the run should pause.</p>
                <Slider label="Confidence" value={confidence} onChange={setConfidence} showValue formatValue={(v) => `${v}%`} />
                <ConfidenceMeter value={confidence} threshold={80} label="Run confidence" />
                <StatusPill tone={confidence >= 80 ? "success" : "warning"}>{confidence >= 80 ? "Running autonomously" : "Paused for review"}</StatusPill>
              </Card>
            </div>
            <div className="demo-grid">
              <Card title="Pause balance">
                <RadioGroup label="Checkpoint policy" value={radio} onChange={setRadio} options={[
                  { value: "rare", label: "Pause rarely", description: "Fast, trust risk on external actions" },
                  { value: "auto", label: "Risk based", description: "Hard pause external and irreversible, confidence gate inside" },
                  { value: "often", label: "Pause often", description: "Safe, automation loses its point" },
                ]} />
              </Card>
              <Card title="Redlines from the reel">
                <div className="demo-row">
                  <Redline label="Button" dimension="32 high, radius 8"><Button variant="primary">New workflow</Button></Redline>
                  <Redline label="Status pill" dimension="22 high, dot 6"><StatusPill tone="success" live>Agent active</StatusPill></Redline>
                  <Redline label="Avatar" dimension="32"><Avatar name="Sri Ramanan" size={32} /></Redline>
                </div>
                <p className="demo-muted">Sidebar 248, top bar 52, page header 98, icon 16, card gap 12, section 64.</p>
              </Card>
            </div>
          </div>
        )}

        {section === "Rules" && (
          <div className="demo-stack">
            <PageHeader title="Rules arsenal" summary="Audit first, five line direction, nine passes in order. Three style directions ship as themes, pick one above or here." />
            <div className="demo-grid">
              <DirectionCard product="A general UI pack for product teams who ship dashboards and agent tools." character="Calm, exact, a little warm." world="A well kept operations desk, paper margins, instrument readouts." moments="The checkpoint approval and the morning summary carry the color." signature="Six spacing numbers and one accent, everywhere." />
              <PassList activeIndex={pass} doneThrough={pass - 1} onSelect={(i) => setPass(i)} />
            </div>
            <div className="demo-grid">
              <AuditList items={[
                { sign: "Purple gradient background", where: "Hero", severity: "high", fixed: true },
                { sign: "Emoji as icons", where: "Sidebar", severity: "high", fixed: true },
                { sign: "One-off spacing values", where: "Cards", severity: "medium", fixed: false },
                { sign: "Shouty uppercase labels", where: "Stats", severity: "medium", fixed: false },
                { sign: "Glow on primary button", where: "Header", severity: "low", fixed: false },
              ]} />
              <div className="demo-stack" role="radiogroup" aria-label="Style direction">
                <StyleDirectionCard name="Field Guide" description="Tactile print, grainy paper, flat bold colors, sharp corners." swatches={["#e8e6df", "#1f5130", "#c8451b", "#2456a6"]} selected={theme === "field-guide"} onSelect={() => setTheme("field-guide")} />
                <StyleDirectionCard name="Notebook" description="Warm editorial, serif headings, ink accents, margin insights." swatches={["#fbf7ee", "#1a1a1a", "#e06a1b", "#8a7a5c"]} selected={theme === "notebook"} onSelect={() => setTheme("notebook")} />
                <StyleDirectionCard name="Hover" description="Instrument dark, monospace readouts, one signal orange." swatches={["#101216", "#e8eaf0", "#ff6a00", "#3a4152"]} selected={theme === "hover"} onSelect={() => setTheme("hover")} />
              </div>
            </div>
          </div>
        )}

        {section === "Primitives" && (
          <div className="demo-stack">
            <PageHeader title="Primitives" summary="Solid surfaces, one accent, sentence case, tabular numbers." />
            <div className="demo-grid">
              <Card title="Buttons">
                <div className="demo-row">
                  <Button variant="primary">Save changes</Button>
                  <Button>Cancel</Button>
                  <Button variant="ghost">Skip</Button>
                  <Button variant="danger">Delete</Button>
                  <Button size="md" variant="primary">Continue</Button>
                  <IconButton label="Search" icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>} />
                </div>
                <div className="demo-row">
                  <Badge tone="success" dot>Live</Badge><Badge tone="warning" dot>Waiting</Badge><Badge tone="danger" dot>Escalated</Badge><Badge>Draft</Badge>
                  <Avatar name="Pri Krish" /><Avatar name="Adam Chan" size={24} />
                  <span className="demo-muted">Search <Keycap>Ctrl</Keycap> <Keycap>K</Keycap></span>
                </div>
                <div className="demo-row">
                  {["All", "Mine", "Waiting", "Done"].map((c) => <Chip key={c} selected={chip === c} onClick={() => setChip(c)}>{c}</Chip>)}
                  <Tooltip label="Confidence threshold"><Button>Hover me</Button></Tooltip>
                  <Spinner label="Loading" />
                </div>
              </Card>
              <Card title="Stats, just numbers">
                <div className="demo-grid demo-grid--stats">
                  <Stat label="Revenue" value="$48,210" delta="+8.2%" deltaLabel="vs last month" />
                  <Stat label="Active clients" value="24" delta="+2" deltaLabel="this week" />
                  <Stat label="Hours tracked" value="312" delta="-4.1%" deltaLabel="vs last month" />
                </div>
                <Progress label="Quota" value={76} showValue />
                <Skeleton height={16} /><Skeleton height={16} width="60%" />
              </Card>
            </div>
            <Alert tone="info" title="Checkpoint policy updated">External actions now hard pause with a preview. Internal steps run while confidence holds.</Alert>
            <Tabs items={[
              { id: "one", label: "Overview", content: <p className="demo-muted">Tab content slides with the indicator, same direction.</p> },
              { id: "two", label: "Activity", content: <p className="demo-muted">46 actions handled, 16 approved by you.</p> },
              { id: "three", label: "Settings", content: <p className="demo-muted">One accent, six spacing numbers.</p> },
            ]} />
            <Accordion items={[
              { id: "a", title: "When does the agent pause?", content: "Before anything external or irreversible, and when confidence drops under threshold." },
              { id: "b", title: "What gets logged?", content: "Every action, preview, confidence score, and human decision." },
            ]} />
          </div>
        )}

        {section === "Forms" && (
          <div className="demo-stack">
            <PageHeader title="Forms" summary="Labels sentence case, hints short, errors inline." />
            <div className="demo-grid">
              <Card title="Workflow details">
                <Input label="Name" placeholder="Renewal follow-up" hint="Shown in the approval queue." />
                <Select label="Owner" options={[{ value: "sri", label: "Sri Ramanan" }, { value: "pri", label: "Pri Krish" }, { value: "adam", label: "Adam Chan" }]} />
                <Textarea label="Instructions" placeholder="Draft, then stop before sending." rows={3} />
                <Input label="Budget cap" placeholder="0" error="Enter a number above zero." />
              </Card>
              <Card title="Controls">
                <Checkbox label="Require approval" description="Hard pause before external actions." checked={checked} onChange={(e) => setChecked(e.target.checked)} />
                <Switch label="Agent active" description="Pause keeps drafts, stops sends." checked={switchOn} onChange={(e) => setSwitchOn(e.target.checked)} />
                <Slider label="Confidence threshold" value={slider} onChange={setSlider} showValue formatValue={(v) => `${v}%`} />
                <Divider label="or" />
                <div className="demo-row"><Button variant="primary" onClick={() => toast("Saved", "Checkpoint policy is live.")}>Save policy</Button><Button>Reset</Button></div>
              </Card>
            </div>
          </div>
        )}

        {section === "Overlays" && (
          <div className="demo-stack">
            <PageHeader title="Overlays" summary="Grow from the trigger, Escape closes, focus returns." />
            <Card title="Try them">
              <div className="demo-row">
                <Button variant="primary" onClick={() => setModal(true)}>Open modal</Button>
                <Button onClick={() => setDrawer(true)}>Open drawer</Button>
                <DropdownMenu triggerLabel="Actions" items={[
                  { label: "Review checkpoint", onSelect: () => setSection("Checkpoints") },
                  { label: "Pause agent", onSelect: () => setPaused(true) },
                  { label: "Delete workflow", danger: true, onSelect: () => toast("Deleted", "The workflow and its drafts are gone.") },
                ]} />
                <Button onClick={() => toast("Report ready", "Weekly pipeline report generated in 58s.")}>Show toast</Button>
              </div>
            </Card>
            <EmptyState title="Nothing waiting" message="Approvals land here when the agent hits a checkpoint." action={<Button onClick={() => setSection("Dashboard")}>Back to dashboard</Button>} />
          </div>
        )}

        {section === "Data" && (
          <div className="demo-stack">
            <PageHeader title="Data" summary="Tabular numbers, one accent per chart, rows share one height." />
            <Breadcrumb items={[{ label: "Operations" }, { label: "Approvals" }, { label: "Queue" }]} />
            <Table caption="Recent activity" columns={[
              { key: "client", label: "Client" }, { key: "amount", label: "Amount", align: "right" },
              { key: "status", label: "Status" }, { key: "due", label: "Due", align: "right" },
            ]} rows={[
              { client: "Alder Homes", amount: "$2,400", status: <Badge tone="success">Paid</Badge>, due: "Done" },
              { client: "Northwind", amount: "$3,150", status: <Badge tone="warning">Pending</Badge>, due: "in 2h" },
              { client: "Tourly", amount: "$2,140", status: <Badge tone="danger">Overdue</Badge>, due: "3d late" },
              { client: "Fembrook", amount: "$1,280", status: <Badge tone="success">Paid</Badge>, due: "Done" },
            ]} />
            <Pagination page={page} pages={8} onChange={setPage} />
          </div>
        )}
      </main>

      <Modal open={modal} onClose={() => setModal(false)} title="Approve checkpoint"
        footer={<><Button onClick={() => setModal(false)}>Cancel</Button><Button variant="primary" onClick={() => { setModal(false); toast("Approved", "The agent will run it now."); }}>Approve</Button></>}>
        <p className="demo-muted">External action, preview reviewed, confidence 92%. This is the hard pause doing its job.</p>
      </Modal>
      <Drawer open={drawer} onClose={() => setDrawer(false)} title="Run detail">
        <p className="demo-muted">Inbox triage, step 3 of 5. Drafts stay internal until the send checkpoint.</p>
        <Progress label="Progress" value={60} showValue />
      </Drawer>
      <ToastStack toasts={toasts} onClose={(id) => setToasts(toasts.filter((t) => t.id !== id))} />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);

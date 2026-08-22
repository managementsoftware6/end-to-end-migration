import { ROLES, type RoleKey } from "@/lib/roles";
import type { WallBrand } from "@/components/wall/brand";
import type { WallNavGroup } from "@/components/wall/nav";
import type { WallConfig } from "@/components/wall/GenericWall";
import { StatusPill } from "@/components/wall/GenericWall";
import {
  LayoutDashboard, Users2, ClipboardList, Wallet, ShieldCheck, BarChart3,
  ListChecks, Layers, Gavel, LifeBuoy, Sparkles,
  Trash2, CheckCircle2, PlayCircle, AlertTriangle, Clock, Pause, User,
} from "lucide-react";

export type ManagerRoleKey = Extract<RoleKey, "dev-manager" | "promise-tracker">;

export const MANAGER_ROLES: ManagerRoleKey[] = ["dev-manager", "promise-tracker"];

export function isManagerRole(s: string | undefined | null): s is ManagerRoleKey {
  return !!s && (MANAGER_ROLES as string[]).includes(s);
}

/* ------------------------------------------------------------------ */
/* Navigation — same shape/behaviour as the Reseller Manager wall nav  */
/* ------------------------------------------------------------------ */

const GROUPS: Record<ManagerRoleKey, { label: string; icon: any; keys: string[] }[]> = {
  "dev-manager": [
    { label: "People", icon: Users2, keys: ["registry", "onboarding", "roles"] },
    { label: "Delivery", icon: ClipboardList, keys: ["tasks", "sprint", "builds", "code-submission", "qa", "bugs"] },
    { label: "Finance", icon: Wallet, keys: ["payments"] },
    { label: "Governance", icon: ShieldCheck, keys: ["compliance", "security", "alerts", "audit"] },
    { label: "Insights", icon: BarChart3, keys: ["performance", "ai", "reports"] },
    { label: "Workspace", icon: Sparkles, keys: ["achievements", "ams", "ams-center"] },
  ],
  "promise-tracker": [
    { label: "Promises", icon: ListChecks, keys: ["all", "create", "categories"] },
    { label: "Departments", icon: Layers, keys: ["sales", "support", "delivery", "payment", "legal", "partnership"] },
    { label: "Lifecycle", icon: LifeBuoy, keys: ["sla", "active", "delayed", "broken", "fulfilled", "escalations"] },
    { label: "Governance", icon: Gavel, keys: ["fine-tip", "audit", "ai"] },
    { label: "Workspace", icon: Sparkles, keys: ["achievements", "ams", "ams-center"] },
  ],
};

export function managerBase(role: ManagerRoleKey) {
  return `/manager/${role}`;
}

export function managerNav(role: ManagerRoleKey): WallNavGroup[] {
  const modules = ROLES[role].modules;
  const byKey = new Map(modules.map((m) => [m.key, m]));
  const base = managerBase(role);
  const nav: WallNavGroup[] = [{ to: base, label: "Dashboard", icon: LayoutDashboard }];

  for (const g of GROUPS[role]) {
    const items = g.keys
      .map((k) => byKey.get(k))
      .filter(Boolean)
      .map((m) => ({ to: `${base}/${m!.key}`, label: m!.label, icon: m!.icon }));
    if (items.length) nav.push({ label: g.label, icon: g.icon, items });
  }

  const settings = byKey.get("settings");
  if (settings) nav.push({ to: `${base}/settings`, label: "Settings", icon: settings.icon });
  return nav;
}

export function managerBrand(role: ManagerRoleKey): WallBrand {
  return {
    product: role === "dev-manager" ? "Developer Manager" : "Promise Tracker",
    home: managerBase(role),
    nav: managerNav(role),
    gradient:
      role === "dev-manager"
        ? "linear-gradient(120deg, oklch(0.28 0.08 290) 0%, oklch(0.32 0.18 280) 55%, oklch(0.42 0.22 310) 100%)"
        : "linear-gradient(120deg, oklch(0.26 0.06 175) 0%, oklch(0.3 0.14 165) 55%, oklch(0.38 0.18 155) 100%)",
    accent: role === "dev-manager" ? "oklch(0.75 0.2 300)" : "oklch(0.78 0.16 165)",
    tagline:
      role === "dev-manager"
        ? "Delivery pipeline, sprints, releases and engineering throughput."
        : "Commitments, delays and escalations tracked promise by promise.",
  };
}

/* ------------------------------------------------------------------ */
/* Module walls — same GenericWall UI as the Reseller Manager          */
/* ------------------------------------------------------------------ */

type Spec = {
  statuses: readonly string[];
  owners: readonly string[];
  priorities?: readonly string[];
  valueLabel?: string;
  titleLabel: string;
  samples: string[];
};

const DEV_SPEC: Spec = {
  statuses: ["open", "in-progress", "review", "blocked", "done"],
  owners: ["Aarav Sharma", "Neha Verma", "Rohit Iyer", "Simran Kaur", "Dev Mehta"],
  priorities: ["low", "medium", "high", "critical"],
  valueLabel: "Points",
  titleLabel: "Title",
  samples: [
    "Refactor billing service", "Fix checkout race condition", "Add role guard middleware",
    "Upgrade build pipeline", "Patch auth token refresh", "Write API contract tests",
    "Optimise dashboard queries", "Ship notification worker",
  ],
};

const PROMISE_SPEC: Spec = {
  statuses: ["active", "delayed", "broken", "fulfilled", "escalated"],
  owners: ["Sales Desk", "Support Desk", "Delivery Team", "Finance Team", "Legal Team"],
  priorities: ["low", "medium", "high", "critical"],
  valueLabel: "Value (₹)",
  titleLabel: "Promise",
  samples: [
    "48h onboarding for Nexa Cloud", "Refund within 7 days", "Dedicated manager for Pinnacle",
    "Custom report by month end", "Priority SLA 4h response", "Free migration assistance",
    "Quarterly business review", "Renewal discount honoured",
  ],
};

const pad = (n: number) => String(n).padStart(3, "0");

function makeSeed(role: ManagerRoleKey, moduleKey: string, spec: Spec) {
  const prefix = role === "dev-manager" ? "DEV" : "PRM";
  return spec.samples.map((title, i) => ({
    id: `${prefix}-${moduleKey}-${pad(i + 1)}`,
    title,
    owner: spec.owners[i % spec.owners.length],
    status: spec.statuses[i % spec.statuses.length],
    priority: (spec.priorities ?? ["medium"])[i % (spec.priorities ?? ["medium"]).length],
    due_date: `2026-0${(i % 9) + 1}-1${i % 9}`,
    value: (i + 1) * (role === "dev-manager" ? 5 : 12500),
    notes: "",
  }));
}

export function managerWallConfig(role: ManagerRoleKey, moduleKey: string): WallConfig | null {
  const mod = ROLES[role].modules.find((m) => m.key === moduleKey);
  if (!mod) return null;
  const spec = role === "dev-manager" ? DEV_SPEC : PROMISE_SPEC;
  const base = managerBase(role);
  const scope = `${role}:${moduleKey}`;
  const money = role === "promise-tracker";
  const fmt = (n: any) => (money ? `₹${Number(n || 0).toLocaleString("en-IN")}` : String(Number(n || 0)));

  const doneStatus = role === "dev-manager" ? "done" : "fulfilled";
  const activeStatus = role === "dev-manager" ? "in-progress" : "active";
  const blockStatus = role === "dev-manager" ? "blocked" : "escalated";

  return {
    scope,
    entity: mod.label.replace(/s$/, "").toLowerCase(),
    route: `${base}/${moduleKey}`,
    eyebrow: ROLES[role].name,
    title: `${mod.label} Wall`,
    subtitle: `${mod.label} workspace for ${ROLES[role].title} — track owners, status, priority and due dates in one place.`,
    icon: mod.icon,
    primaryLabel: `New ${mod.label.replace(/s$/, "")}`,
    seed: makeSeed(role, moduleKey, spec),
    statusField: "status",
    columns: [
      { key: "id", header: "ID", className: "font-mono text-[11px]" },
      { key: "title", header: spec.titleLabel, render: (r) => (
        <div>
          <div className="font-semibold text-[13px]">{r.title}</div>
          <div className="text-[11px] text-muted-foreground">{r.owner}</div>
        </div>
      ) },
      { key: "owner", header: "Owner", sortable: true },
      { key: "priority", header: "Priority", render: (r) => <StatusPill value={r.priority} /> },
      { key: "due_date", header: "Due", sortable: true },
      { key: "value", header: spec.valueLabel ?? "Value", align: "right", sortable: true, render: (r) => <span className="font-semibold">{fmt(r.value)}</span> },
      { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
    ],
    filters: [
      { key: "status", label: "Status", options: spec.statuses },
      { key: "priority", label: "Priority", options: spec.priorities ?? [] },
      { key: "owner", label: "Owner", options: spec.owners },
    ],
    sortOptions: [
      { key: "due", label: "Due date", compare: (a, b) => String(a.due_date ?? "").localeCompare(String(b.due_date ?? "")) },
      { key: "value", label: spec.valueLabel ?? "Value", compare: (a, b) => Number(b.value || 0) - Number(a.value || 0) },
      { key: "owner", label: "Owner", compare: (a, b) => String(a.owner ?? "").localeCompare(String(b.owner ?? "")) },
      { key: "title", label: spec.titleLabel, compare: (a, b) => String(a.title ?? "").localeCompare(String(b.title ?? "")) },
    ],
    kpis: [
      { label: "Total", icon: ListChecks, compute: (r) => r.length },
      { label: "Open", icon: Clock, compute: (r) => r.filter((x) => !["done", "fulfilled"].includes(x.status)).length },
      { label: "Critical", icon: AlertTriangle, compute: (r) => r.filter((x) => x.priority === "critical" || x.priority === "high").length },
      { label: spec.valueLabel ?? "Value", icon: BarChart3, compute: (r) => fmt(r.reduce((s, x) => s + Number(x.value || 0), 0)) },
    ],
    bulkActions: [
      { key: "progress", label: role === "dev-manager" ? "Start" : "Reactivate", icon: PlayCircle, patch: { status: activeStatus } },
      { key: "close", label: role === "dev-manager" ? "Mark Done" : "Mark Fulfilled", icon: CheckCircle2, patch: { status: doneStatus } },
      { key: "hold", label: role === "dev-manager" ? "Block" : "Escalate", icon: Pause, patch: { status: blockStatus } },
      { key: "delete", label: "Delete", icon: Trash2, variant: "destructive",
        confirmTitle: `Delete selected ${mod.label.toLowerCase()}?`,
        confirmDescription: "This permanently removes the selected rows from this wall." },
    ],
    rowActions: [
      { key: "progress", label: role === "dev-manager" ? "Start Work" : "Reactivate", icon: PlayCircle, patch: { status: activeStatus } },
      { key: "close", label: role === "dev-manager" ? "Mark Done" : "Mark Fulfilled", icon: CheckCircle2, patch: { status: doneStatus } },
      { key: "escalate", label: role === "dev-manager" ? "Block" : "Escalate", icon: AlertTriangle, patch: { status: blockStatus }, destructive: true },
    ],
    formFields: [
      { key: "title", label: spec.titleLabel, type: "text", required: true },
      { key: "owner", label: "Owner", type: "select", options: spec.owners },
      { key: "status", label: "Status", type: "select", options: spec.statuses, defaultValue: spec.statuses[0] },
      { key: "priority", label: "Priority", type: "select", options: spec.priorities ?? [], defaultValue: "medium" },
      { key: "due_date", label: "Due Date (YYYY-MM-DD)", type: "text", placeholder: "2026-05-14" },
      { key: "value", label: spec.valueLabel ?? "Value", type: "number", defaultValue: 0 },
      { key: "notes", label: "Notes", type: "textarea" },
    ],
    searchFields: ["id", "title", "owner", "status", "priority", "notes"],
    primaryField: "title",
    subField: "owner",
    renderDetail: (r) => (
      <div className="space-y-3 text-[13px]">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Owner</div>
            <div className="flex items-center gap-1.5 font-medium"><User className="h-3.5 w-3.5" />{r.owner || "—"}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Due</div>
            <div className="font-medium">{r.due_date || "—"}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Priority</div>
            <StatusPill value={r.priority} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Status</div>
            <StatusPill value={r.status} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{spec.valueLabel ?? "Value"}</div>
            <div className="font-semibold">{fmt(r.value)}</div>
          </div>
        </div>
        {r.notes ? (
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Notes</div>
            <p className="text-muted-foreground">{r.notes}</p>
          </div>
        ) : null}
      </div>
    ),
  };
}

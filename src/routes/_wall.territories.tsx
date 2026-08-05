import { createFileRoute } from "@tanstack/react-router";
import { Map, Target, Users, Layers, Trash2, CheckCircle2, Pause } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/territories")({
  head: () => ({ meta: [
    { title: "Territories — Reseller Manager" },
    { name: "description", content: "Territory coverage, district mapping and monthly revenue targets." },
    { property: "og:title", content: "Territories — Reseller Manager" },
    { property: "og:description", content: "Territory coverage, district mapping and monthly revenue targets." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["active", "paused", "closed"] as const;
const inr = (n: number) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const config: WallConfig = {
  table: "territories",
  scope: "territories", entity: "territory", route: "/territories",
  eyebrow: "Network", title: "Territory Wall",
  subtitle: "Coverage map, district allocation and monthly targets for every region.",
  icon: Map, primaryLabel: "New Territory",
  seed: [],
  columns: [
    { key: "name", header: "Territory", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.name}</div><div className="text-[11px] text-muted-foreground">{r.code}</div></div>
    ) },
    { key: "state", header: "State" },
    { key: "districts", header: "Districts", render: (r) => <span className="text-[12px]">{(r.districts ?? []).join(", ") || "—"}</span> },
    { key: "monthly_target", header: "Monthly Target", align: "right", render: (r) => <span className="font-semibold">{inr(r.monthly_target)}</span> },
    { key: "manager_name", header: "Manager" },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [{ key: "status", label: "Status", options: STATUSES }],
  kpis: [
    { label: "Territories", icon: Map, compute: (r) => r.length },
    { label: "Active", icon: CheckCircle2, compute: (r) => r.filter((x) => x.status === "active").length },
    { label: "Target Pool", icon: Target, compute: (r) => inr(r.reduce((s, x) => s + Number(x.monthly_target || 0), 0)) },
    { label: "Districts", icon: Layers, compute: (r) => r.reduce((s, x) => s + (x.districts?.length ?? 0), 0) },
  ],
  bulkActions: [
    { key: "activate", label: "Activate", icon: CheckCircle2, patch: { status: "active" } },
    { key: "pause", label: "Pause", icon: Pause, patch: { status: "paused" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "activate", label: "Activate", icon: CheckCircle2, patch: { status: "active" } },
    { key: "pause", label: "Pause", icon: Pause, patch: { status: "paused" } },
  ],
  formFields: [
    { key: "code", label: "Territory Code", type: "text", required: true, placeholder: "IN-WEST-MH" },
    { key: "name", label: "Name", type: "text", required: true },
    { key: "state", label: "State", type: "text" },
    { key: "monthly_target", label: "Monthly Target (₹)", type: "number", defaultValue: 0 },
    { key: "manager_name", label: "Manager", type: "text" },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "active" },
  ],
  searchFields: ["name", "code", "state", "manager_name"],
  primaryField: "name", subField: "code",
  kpisIcon: undefined as never,
} as WallConfig;

void Users;

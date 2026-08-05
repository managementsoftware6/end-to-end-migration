import { createFileRoute } from "@tanstack/react-router";
import { Gift, Sparkles, CheckCircle2, Pause, Trash2 } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/incentives")({
  head: () => ({ meta: [
    { title: "Incentives — Reseller Manager" },
    { name: "description", content: "Reward programmes, qualifying criteria and reseller progress." },
    { property: "og:title", content: "Incentives — Reseller Manager" },
    { property: "og:description", content: "Reward programmes, qualifying criteria and reseller progress." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["active", "scheduled", "paused", "ended"] as const;
const TYPES = ["cash", "bonus_rate", "credit", "gift"] as const;

const config: WallConfig = {
  table: "incentives",
  scope: "incentives", entity: "incentive", route: "/incentives",
  eyebrow: "Growth", title: "Incentive Wall",
  subtitle: "Run reward programmes with clear criteria, windows and payout value.",
  icon: Gift, primaryLabel: "New Incentive",
  seed: [],
  columns: [
    { key: "name", header: "Programme", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.name}</div><div className="text-[11px] text-muted-foreground">{r.description ?? "—"}</div></div>
    ) },
    { key: "incentive_type", header: "Type", render: (r) => <StatusPill value={r.incentive_type} /> },
    { key: "value", header: "Value", align: "right", render: (r) => <span className="font-semibold">{r.incentive_type === "bonus_rate" ? `${Number(r.value)}%` : `₹${Number(r.value || 0).toLocaleString("en-IN")}`}</span> },
    { key: "starts_at", header: "Window", render: (r) => <span className="text-[12px]">{r.starts_at ?? "—"} → {r.ends_at ?? "—"}</span> },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "incentive_type", label: "Type", options: TYPES },
  ],
  kpis: [
    { label: "Programmes", icon: Gift, compute: (r) => r.length },
    { label: "Active", icon: CheckCircle2, compute: (r) => r.filter((x) => x.status === "active").length },
    { label: "Cash Pool", icon: Sparkles, compute: (r) => `₹${r.filter((x) => x.incentive_type === "cash").reduce((s, x) => s + Number(x.value || 0), 0).toLocaleString("en-IN")}` },
    { label: "Paused", icon: Pause, compute: (r) => r.filter((x) => x.status === "paused").length },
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
    { key: "name", label: "Programme Name", type: "text", required: true },
    { key: "description", label: "Description", type: "textarea" },
    { key: "incentive_type", label: "Type", type: "select", options: TYPES, defaultValue: "cash" },
    { key: "value", label: "Value", type: "number", defaultValue: 0 },
    { key: "starts_at", label: "Starts (YYYY-MM-DD)", type: "text" },
    { key: "ends_at", label: "Ends (YYYY-MM-DD)", type: "text" },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "active" },
  ],
  searchFields: ["name", "description", "incentive_type"],
  primaryField: "name", subField: "incentive_type",
};

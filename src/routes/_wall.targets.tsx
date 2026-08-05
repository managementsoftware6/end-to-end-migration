import { createFileRoute } from "@tanstack/react-router";
import { Target, TrendingUp, CheckCircle2, Trash2, Flag } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/targets")({
  head: () => ({ meta: [
    { title: "Targets — Reseller Manager" },
    { name: "description", content: "Period targets for revenue, orders and customers against live achievement." },
    { property: "og:title", content: "Targets — Reseller Manager" },
    { property: "og:description", content: "Period targets for revenue, orders and customers against live achievement." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["active", "achieved", "missed", "closed"] as const;
const inr = (n: number) => `₹${Number(n || 0).toLocaleString("en-IN")}`;
const pct = (r: any) => (Number(r.revenue_target) ? Math.round((Number(r.achieved_revenue) / Number(r.revenue_target)) * 100) : 0);

const config: WallConfig = {
  table: "targets",
  orderBy: "period_start",
  scope: "targets", entity: "target", route: "/targets",
  eyebrow: "Growth", title: "Target Wall",
  subtitle: "Revenue, order and customer goals tracked against live achievement per period.",
  icon: Target, primaryLabel: "New Target",
  seed: [],
  columns: [
    { key: "period_start", header: "Period", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.period_start}</div><div className="text-[11px] text-muted-foreground">to {r.period_end}</div></div>
    ) },
    { key: "revenue_target", header: "Revenue Target", align: "right", render: (r) => inr(r.revenue_target) },
    { key: "achieved_revenue", header: "Achieved", align: "right", render: (r) => <span className="font-semibold">{inr(r.achieved_revenue)}</span> },
    { key: "progress", header: "Progress", align: "right", render: (r) => <span className="font-semibold">{pct(r)}%</span> },
    { key: "achieved_orders", header: "Orders", align: "right", render: (r) => `${r.achieved_orders}/${r.order_target}` },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [{ key: "status", label: "Status", options: STATUSES }],
  kpis: [
    { label: "Targets", icon: Target, compute: (r) => r.length },
    { label: "Committed", icon: Flag, compute: (r) => inr(r.reduce((s, x) => s + Number(x.revenue_target || 0), 0)) },
    { label: "Achieved", icon: TrendingUp, compute: (r) => inr(r.reduce((s, x) => s + Number(x.achieved_revenue || 0), 0)) },
    { label: "On Track", icon: CheckCircle2, compute: (r) => r.filter((x) => pct(x) >= 50).length },
  ],
  bulkActions: [
    { key: "close", label: "Close", icon: CheckCircle2, patch: { status: "closed" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "achieved", label: "Mark Achieved", icon: CheckCircle2, patch: { status: "achieved" } },
    { key: "missed", label: "Mark Missed", icon: Flag, patch: { status: "missed" }, destructive: true },
  ],
  formFields: [
    { key: "period_start", label: "Period Start (YYYY-MM-DD)", type: "text", required: true },
    { key: "period_end", label: "Period End (YYYY-MM-DD)", type: "text", required: true },
    { key: "revenue_target", label: "Revenue Target (₹)", type: "number", defaultValue: 0 },
    { key: "order_target", label: "Order Target", type: "number", defaultValue: 0 },
    { key: "customer_target", label: "Customer Target", type: "number", defaultValue: 0 },
    { key: "achieved_revenue", label: "Achieved Revenue (₹)", type: "number", defaultValue: 0 },
    { key: "achieved_orders", label: "Achieved Orders", type: "number", defaultValue: 0 },
    { key: "achieved_customers", label: "Achieved Customers", type: "number", defaultValue: 0 },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "active" },
  ],
  searchFields: ["period_start", "period_end", "status"],
  primaryField: "period_start", subField: "status",
};

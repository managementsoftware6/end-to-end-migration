import { createFileRoute } from "@tanstack/react-router";
import { Percent, Coins, CheckCircle2, PauseCircle, Trash2, BadgeIndianRupee } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/commissions")({
  head: () => ({ meta: [
    { title: "Commission Ledger — Reseller Manager" },
    { name: "description", content: "Earned commission records, approval state and settlement history." },
    { property: "og:title", content: "Commission Ledger — Reseller Manager" },
    { property: "og:description", content: "Earned commission records, approval state and settlement history." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["pending", "approved", "held", "paid", "reversed"] as const;
const inr = (n: number) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const config: WallConfig = {
  table: "commissions",
  orderBy: "earned_at",
  scope: "commissions", entity: "commission", route: "/commissions",
  eyebrow: "Finance", title: "Commission Ledger",
  subtitle: "Every earned commission with basis amount, applied rate and settlement state.",
  icon: Percent, primaryLabel: "New Commission",
  seed: [],
  columns: [
    { key: "commission_number", header: "Commission", render: (r) => <div className="font-semibold text-[13px]">{r.commission_number}</div> },
    { key: "basis_amount", header: "Basis", align: "right", render: (r) => inr(r.basis_amount) },
    { key: "rate", header: "Rate", align: "right", render: (r) => <span className="font-semibold">{Number(r.rate)}%</span> },
    { key: "commission_amount", header: "Amount", align: "right", render: (r) => <span className="font-semibold">{inr(r.commission_amount)}</span> },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [{ key: "status", label: "Status", options: STATUSES }],
  kpis: [
    { label: "Records", icon: Percent, compute: (r) => r.length },
    { label: "Payable", icon: BadgeIndianRupee, compute: (r) => inr(r.filter((x) => x.status !== "paid" && x.status !== "reversed").reduce((s, x) => s + Number(x.commission_amount || 0), 0)) },
    { label: "Paid", icon: CheckCircle2, compute: (r) => inr(r.filter((x) => x.status === "paid").reduce((s, x) => s + Number(x.commission_amount || 0), 0)) },
    { label: "Held", icon: PauseCircle, compute: (r) => r.filter((x) => x.status === "held").length },
  ],
  bulkActions: [
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "hold", label: "Hold", icon: PauseCircle, patch: { status: "held" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "hold", label: "Hold", icon: PauseCircle, patch: { status: "held" } },
    { key: "pay", label: "Mark Paid", icon: Coins, patch: { status: "paid" } },
  ],
  formFields: [
    { key: "commission_number", label: "Commission No.", type: "text", required: true, placeholder: "COM-2026-006120" },
    { key: "basis_amount", label: "Basis Amount (₹)", type: "number", defaultValue: 0 },
    { key: "rate", label: "Rate (%)", type: "number", defaultValue: 15 },
    { key: "commission_amount", label: "Commission Amount (₹)", type: "number", defaultValue: 0 },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "pending" },
  ],
  searchFields: ["commission_number", "status"],
  primaryField: "commission_number", subField: "status",
};

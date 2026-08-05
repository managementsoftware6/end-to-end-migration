import { createFileRoute } from "@tanstack/react-router";
import { Banknote, CheckCircle2, PauseCircle, Trash2, Clock, XCircle } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/payouts")({
  head: () => ({ meta: [
    { title: "Payouts — Reseller Manager" },
    { name: "description", content: "Payout requests, approvals, holds and bank settlement references." },
    { property: "og:title", content: "Payouts — Reseller Manager" },
    { property: "og:description", content: "Payout requests, approvals, holds and bank settlement references." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["pending", "approved", "processing", "paid", "held", "rejected"] as const;
const METHODS = ["bank_transfer", "upi", "cheque", "wallet_credit"] as const;
const inr = (n: number) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const config: WallConfig = {
  table: "payouts",
  orderBy: "requested_at",
  scope: "payouts", entity: "payout", route: "/payouts",
  eyebrow: "Finance", title: "Payout Wall",
  subtitle: "Approve, hold and settle reseller payouts with a full audit trail.",
  icon: Banknote, primaryLabel: "New Payout",
  seed: [],
  columns: [
    { key: "payout_number", header: "Payout", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.payout_number}</div><div className="text-[11px] text-muted-foreground">{String(r.payment_method).replace(/_/g, " ")}</div></div>
    ) },
    { key: "amount", header: "Amount", align: "right", render: (r) => <span className="font-semibold">{inr(r.amount)}</span> },
    { key: "payment_reference", header: "Reference", render: (r) => <span className="text-[12px]">{r.payment_reference ?? "—"}</span> },
    { key: "hold_reason", header: "Hold Reason", render: (r) => <span className="text-[12px] text-muted-foreground">{r.hold_reason ?? "—"}</span> },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "payment_method", label: "Method", options: METHODS },
  ],
  kpis: [
    { label: "Requests", icon: Banknote, compute: (r) => r.length },
    { label: "Awaiting", icon: Clock, compute: (r) => r.filter((x) => x.status === "pending").length },
    { label: "Held", icon: PauseCircle, compute: (r) => r.filter((x) => x.status === "held").length },
    { label: "Settled", icon: CheckCircle2, compute: (r) => inr(r.filter((x) => x.status === "paid").reduce((s, x) => s + Number(x.amount || 0), 0)) },
  ],
  bulkActions: [
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "hold", label: "Hold", icon: PauseCircle, patch: { status: "held" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "hold", label: "Hold", icon: PauseCircle, patch: { status: "held" } },
    { key: "pay", label: "Mark Paid", icon: Banknote, patch: { status: "paid" } },
    { key: "reject", label: "Reject", icon: XCircle, patch: { status: "rejected" }, destructive: true },
  ],
  formFields: [
    { key: "payout_number", label: "Payout No.", type: "text", required: true, placeholder: "PAY-2026-001540" },
    { key: "amount", label: "Amount (₹)", type: "number", required: true, defaultValue: 0 },
    { key: "payment_method", label: "Method", type: "select", options: METHODS, defaultValue: "bank_transfer" },
    { key: "payment_reference", label: "Reference", type: "text" },
    { key: "hold_reason", label: "Hold Reason", type: "textarea" },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "pending" },
  ],
  searchFields: ["payout_number", "payment_reference", "status"],
  primaryField: "payout_number", subField: "status",
};

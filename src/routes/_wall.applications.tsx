import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, ShieldAlert, CheckCircle2, XCircle, Clock, Trash2, Search } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/applications")({
  head: () => ({ meta: [
    { title: "Applications — Reseller Manager" },
    { name: "description", content: "Onboarding queue for new reseller applications with risk scoring." },
    { property: "og:title", content: "Applications — Reseller Manager" },
    { property: "og:description", content: "Onboarding queue for new reseller applications with risk scoring." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["pending", "in_review", "needs_information", "approved", "rejected"] as const;
const TYPES = ["associate", "standard", "regional", "master"] as const;

const config: WallConfig = {
  table: "reseller_applications",
  orderBy: "submitted_at",
  scope: "applications", entity: "application", route: "/applications",
  eyebrow: "Network", title: "Applications Wall",
  subtitle: "Review, score and decide every incoming reseller onboarding request.",
  icon: ClipboardList, primaryLabel: "New Application",
  seed: [],
  columns: [
    { key: "company_name", header: "Applicant", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.company_name}</div><div className="text-[11px] text-muted-foreground">{r.application_number}</div></div>
    ) },
    { key: "contact_name", header: "Contact", render: (r) => (
      <div><div className="text-[12px]">{r.contact_name ?? "—"}</div><div className="text-[11px] text-muted-foreground">{r.email}</div></div>
    ) },
    { key: "requested_type", header: "Type", render: (r) => <StatusPill value={r.requested_type} /> },
    { key: "risk_score", header: "Risk", align: "right", render: (r) => <span className="font-semibold">{r.risk_score}</span> },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "requested_type", label: "Type", options: TYPES },
  ],
  kpis: [
    { label: "Total", icon: ClipboardList, compute: (r) => r.length },
    { label: "In Review", icon: Search, compute: (r) => r.filter((x) => x.status === "in_review").length },
    { label: "Pending", icon: Clock, compute: (r) => r.filter((x) => x.status === "pending").length },
    { label: "High Risk", icon: ShieldAlert, compute: (r) => r.filter((x) => Number(x.risk_score) >= 40).length },
  ],
  bulkActions: [
    { key: "review", label: "Start Review", icon: Search, patch: { status: "in_review" } },
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "review", label: "Start Review", icon: Search, patch: { status: "in_review" } },
    { key: "info", label: "Request Info", icon: Clock, patch: { status: "needs_information" } },
    { key: "approve", label: "Approve", icon: CheckCircle2, patch: { status: "approved" } },
    { key: "reject", label: "Reject", icon: XCircle, patch: { status: "rejected" }, destructive: true },
  ],
  formFields: [
    { key: "application_number", label: "Application No.", type: "text", required: true, placeholder: "APP-2026-00190" },
    { key: "company_name", label: "Company", type: "text", required: true },
    { key: "contact_name", label: "Contact Name", type: "text" },
    { key: "email", label: "Email", type: "email", required: true },
    { key: "phone", label: "Phone", type: "text" },
    { key: "requested_type", label: "Requested Type", type: "select", options: TYPES, defaultValue: "standard" },
    { key: "risk_score", label: "Risk Score", type: "number", defaultValue: 0 },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "pending" },
  ],
  searchFields: ["company_name", "application_number", "email", "contact_name"],
  primaryField: "company_name", subField: "application_number",
};

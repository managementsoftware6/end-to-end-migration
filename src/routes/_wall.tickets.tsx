import { createFileRoute } from "@tanstack/react-router";
import { LifeBuoy, CheckCircle2, Clock, Trash2, AlertTriangle, PlayCircle } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/tickets")({
  head: () => ({ meta: [
    { title: "Tickets — Reseller Manager" },
    { name: "description", content: "Reseller support tickets with priority, category and resolution state." },
    { property: "og:title", content: "Tickets — Reseller Manager" },
    { property: "og:description", content: "Reseller support tickets with priority, category and resolution state." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["open", "in_progress", "waiting", "resolved", "closed"] as const;
const PRIORITIES = ["low", "normal", "high", "critical"] as const;
const CATEGORIES = ["general", "orders", "commission", "kyc", "technical", "billing"] as const;

const config: WallConfig = {
  table: "support_tickets",
  scope: "tickets", entity: "ticket", route: "/tickets",
  eyebrow: "Operations", title: "Ticket Wall",
  subtitle: "Live reseller support queue with priority, ownership and resolution tracking.",
  icon: LifeBuoy, primaryLabel: "New Ticket",
  seed: [],
  columns: [
    { key: "subject", header: "Ticket", render: (r) => (
      <div><div className="font-semibold text-[13px]">{r.subject}</div><div className="text-[11px] text-muted-foreground">{r.ticket_number}</div></div>
    ) },
    { key: "category", header: "Category", render: (r) => <StatusPill value={r.category} /> },
    { key: "priority", header: "Priority", render: (r) => <StatusPill value={r.priority} /> },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "priority", label: "Priority", options: PRIORITIES },
    { key: "category", label: "Category", options: CATEGORIES },
  ],
  kpis: [
    { label: "Tickets", icon: LifeBuoy, compute: (r) => r.length },
    { label: "Open", icon: Clock, compute: (r) => r.filter((x) => x.status === "open").length },
    { label: "In Progress", icon: PlayCircle, compute: (r) => r.filter((x) => x.status === "in_progress").length },
    { label: "Critical", icon: AlertTriangle, compute: (r) => r.filter((x) => x.priority === "critical").length },
  ],
  bulkActions: [
    { key: "progress", label: "Start", icon: PlayCircle, patch: { status: "in_progress" } },
    { key: "resolve", label: "Resolve", icon: CheckCircle2, patch: { status: "resolved" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "progress", label: "Start Work", icon: PlayCircle, patch: { status: "in_progress" } },
    { key: "resolve", label: "Resolve", icon: CheckCircle2, patch: { status: "resolved" } },
    { key: "close", label: "Close", icon: Trash2, patch: { status: "closed" }, destructive: true },
  ],
  formFields: [
    { key: "ticket_number", label: "Ticket No.", type: "text", required: true, placeholder: "SUP-2026-00440" },
    { key: "subject", label: "Subject", type: "text", required: true },
    { key: "description", label: "Description", type: "textarea" },
    { key: "category", label: "Category", type: "select", options: CATEGORIES, defaultValue: "general" },
    { key: "priority", label: "Priority", type: "select", options: PRIORITIES, defaultValue: "normal" },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "open" },
  ],
  searchFields: ["subject", "ticket_number", "description", "category"],
  primaryField: "subject", subField: "ticket_number",
};

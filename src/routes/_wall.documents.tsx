import { createFileRoute } from "@tanstack/react-router";
import { FileCheck2, CheckCircle2, XCircle, Clock, Trash2, CalendarClock } from "lucide-react";
import { GenericWall, StatusPill, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/documents")({
  head: () => ({ meta: [
    { title: "Documents — Reseller Manager" },
    { name: "description", content: "KYC document register with verification status and expiry tracking." },
    { property: "og:title", content: "Documents — Reseller Manager" },
    { property: "og:description", content: "KYC document register with verification status and expiry tracking." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const STATUSES = ["pending", "verified", "rejected", "expired"] as const;
const TYPES = ["tax_registration", "bank_proof", "address_proof", "identity_proof", "agreement"] as const;

const config: WallConfig = {
  table: "reseller_documents",
  scope: "documents", entity: "document", route: "/documents",
  eyebrow: "Network", title: "Document Wall",
  subtitle: "Every onboarding and renewal document, its verification state and expiry.",
  icon: FileCheck2, primaryLabel: "New Document",
  seed: [],
  columns: [
    { key: "document_type", header: "Document", render: (r) => (
      <div><div className="font-semibold text-[13px]">{String(r.document_type).replace(/_/g, " ")}</div><div className="text-[11px] text-muted-foreground">{r.document_number ?? "—"}</div></div>
    ) },
    { key: "status", header: "Status", render: (r) => <StatusPill value={r.status} /> },
    { key: "expires_on", header: "Expires", render: (r) => <span className="text-[12px]">{r.expires_on ?? "—"}</span> },
    { key: "review_notes", header: "Notes", render: (r) => <span className="text-[12px] text-muted-foreground">{r.review_notes ?? "—"}</span> },
  ],
  filters: [
    { key: "status", label: "Status", options: STATUSES },
    { key: "document_type", label: "Type", options: TYPES },
  ],
  kpis: [
    { label: "Documents", icon: FileCheck2, compute: (r) => r.length },
    { label: "Verified", icon: CheckCircle2, compute: (r) => r.filter((x) => x.status === "verified").length },
    { label: "Pending", icon: Clock, compute: (r) => r.filter((x) => x.status === "pending").length },
    { label: "Expiring", icon: CalendarClock, compute: (r) => r.filter((x) => x.expires_on && new Date(x.expires_on).getTime() - Date.now() < 90 * 864e5).length },
  ],
  bulkActions: [
    { key: "verify", label: "Verify", icon: CheckCircle2, patch: { status: "verified" } },
    { key: "reject", label: "Reject", icon: XCircle, patch: { status: "rejected" } },
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  rowActions: [
    { key: "verify", label: "Verify", icon: CheckCircle2, patch: { status: "verified" } },
    { key: "reject", label: "Reject", icon: XCircle, patch: { status: "rejected" }, destructive: true },
  ],
  formFields: [
    { key: "document_type", label: "Document Type", type: "select", options: TYPES, required: true, defaultValue: "identity_proof" },
    { key: "document_number", label: "Document Number", type: "text" },
    { key: "status", label: "Status", type: "select", options: STATUSES, defaultValue: "pending" },
    { key: "expires_on", label: "Expires On (YYYY-MM-DD)", type: "text" },
    { key: "review_notes", label: "Review Notes", type: "textarea" },
  ],
  searchFields: ["document_type", "document_number", "review_notes"],
  primaryField: "document_type", subField: "document_number",
};

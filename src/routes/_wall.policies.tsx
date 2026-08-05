import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal, FileJson, Trash2 } from "lucide-react";
import { GenericWall, type WallConfig } from "@/components/wall/GenericWall";

export const Route = createFileRoute("/_wall/policies")({
  head: () => ({ meta: [
    { title: "Policies — Reseller Manager" },
    { name: "description", content: "Payout, KYC and commission policy configuration for the reseller network." },
    { property: "og:title", content: "Policies — Reseller Manager" },
    { property: "og:description", content: "Payout, KYC and commission policy configuration for the reseller network." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <GenericWall config={config} />,
});

const config: WallConfig = {
  table: "reseller_settings",
  scope: "policies", entity: "policy", route: "/policies",
  eyebrow: "Governance", title: "Policy Wall",
  subtitle: "Central configuration for payout limits, KYC requirements and commission rules.",
  icon: SlidersHorizontal, primaryLabel: "New Policy",
  seed: [],
  columns: [
    { key: "setting_key", header: "Policy", render: (r) => (
      <div><div className="font-semibold text-[13px]">{String(r.setting_key).replace(/_/g, " ")}</div><div className="text-[11px] text-muted-foreground">{r.description ?? "—"}</div></div>
    ) },
    { key: "setting_value", header: "Value", render: (r) => (
      <code className="block max-w-[420px] truncate rounded bg-muted px-2 py-1 text-[11px]">{JSON.stringify(r.setting_value)}</code>
    ) },
  ],
  filters: [],
  kpis: [
    { label: "Policies", icon: SlidersHorizontal, compute: (r) => r.length },
    { label: "Payout Rules", icon: FileJson, compute: (r) => r.filter((x) => String(x.setting_key).includes("payout")).length },
    { label: "KYC Rules", icon: FileJson, compute: (r) => r.filter((x) => String(x.setting_key).includes("kyc")).length },
    { label: "Commission Rules", icon: FileJson, compute: (r) => r.filter((x) => String(x.setting_key).includes("commission")).length },
  ],
  bulkActions: [
    { key: "delete", label: "Delete", icon: Trash2, variant: "destructive" },
  ],
  formFields: [
    { key: "setting_key", label: "Policy Key", type: "text", required: true, placeholder: "payout_policy" },
    { key: "description", label: "Description", type: "textarea" },
  ],
  searchFields: ["setting_key", "description"],
  primaryField: "setting_key", subField: "description",
};

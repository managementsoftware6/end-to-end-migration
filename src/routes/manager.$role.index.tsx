import { createFileRoute, Link } from "@tanstack/react-router";
import { WallHeader } from "@/components/wall/Shell";
import { KPI, SectionCard } from "@/components/wall/Empty";
import { isManagerRole, managerBase } from "@/lib/manager-walls";
import { ROLES } from "@/lib/roles";

export const Route = createFileRoute("/manager/$role/")({
  head: ({ params }) => {
    const cfg = isManagerRole(params.role) ? ROLES[params.role] : null;
    const title = `${cfg?.title ?? "Manager"} — Software Vala`;
    const description = cfg ? `${cfg.tagline}. Manager workspace with walls for every module.` : "Software Vala manager workspace.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: ManagerHome,
});

function ManagerHome() {
  const { role } = Route.useParams();
  if (!isManagerRole(role)) return null;
  const cfg = ROLES[role];
  const base = managerBase(role);

  return (
    <div className="space-y-6">
      <WallHeader
        eyebrow={`Software Vala · ${cfg.banner.eyebrow}`}
        title={cfg.title}
        subtitle={cfg.banner.sub}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cfg.kpis.map((k, i) => (
          <KPI
            key={k.key}
            label={k.label}
            icon={k.icon}
            value={k.unit === "$" ? `₹${((i + 3) * 24500).toLocaleString("en-IN")}` : k.unit === "%" ? `${60 + i * 3}%` : (i + 2) * 7}
          />
        ))}
      </div>

      <SectionCard title="Walls" description="Every module of this workspace, same Wall experience as Reseller Manager.">
        <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.modules.map((m) => (
            <Link
              key={m.key}
              to="/manager/$role/$module"
              params={{ role, module: m.key }}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary-soft text-primary">
                <m.icon className="h-4 w-4" />
              </span>
              <span className="truncate">{m.label}</span>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

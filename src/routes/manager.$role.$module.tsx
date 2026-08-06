import { createFileRoute } from "@tanstack/react-router";
import { GenericWall } from "@/components/wall/GenericWall";
import { EmptyState } from "@/components/wall/Empty";
import { isManagerRole, managerWallConfig } from "@/lib/manager-walls";
import { ROLES } from "@/lib/roles";

export const Route = createFileRoute("/manager/$role/$module")({
  head: ({ params }) => {
    const cfg = isManagerRole(params.role) ? ROLES[params.role] : null;
    const mod = cfg?.modules.find((m) => m.key === params.module);
    const title = `${mod?.label ?? "Wall"} — ${cfg?.name ?? "Manager"} · Software Vala`;
    const description = `${mod?.label ?? "Module"} wall in the Software Vala ${cfg?.name ?? "manager"} workspace.`;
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
  component: ManagerModule,
});

function ManagerModule() {
  const { role, module } = Route.useParams();
  const config = isManagerRole(role) ? managerWallConfig(role, module) : null;
  if (!config) {
    return <EmptyState title="Module not found" description="This wall does not exist in the current workspace." />;
  }
  return <GenericWall key={config.scope} config={config} />;
}

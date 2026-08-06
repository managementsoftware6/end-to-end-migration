import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { WallShell } from "@/components/wall/Shell";
import { isManagerRole, managerBrand } from "@/lib/manager-walls";
import { ROLES } from "@/lib/roles";

export const Route = createFileRoute("/manager/$role")({
  beforeLoad: ({ params }) => {
    if (!isManagerRole(params.role)) throw redirect({ to: "/" });
  },
  component: ManagerLayout,
});

function ManagerLayout() {
  const { role } = Route.useParams();
  if (!isManagerRole(role)) return null;
  return (
    <div className="wall-scope">
      <WallShell brand={managerBrand(role)}>
        <Outlet />
      </WallShell>
    </div>
  );
}

export { ROLES };

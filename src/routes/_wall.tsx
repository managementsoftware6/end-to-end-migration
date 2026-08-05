import { createFileRoute, Outlet } from "@tanstack/react-router";
import { WallShell } from "@/components/wall/Shell";

export const Route = createFileRoute("/_wall")({
  component: WallLayout,
});

function WallLayout() {
  return (
    <div className="wall-scope">
      <WallShell>
        <Outlet />
      </WallShell>
    </div>
  );
}

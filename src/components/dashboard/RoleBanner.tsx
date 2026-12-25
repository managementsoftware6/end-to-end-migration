import { Bell, MessageSquare, ShieldCheck, ListChecks, Sparkles } from "lucide-react";
import logoAsset from "@/assets/softwarevala-logo-round-v2.jpg.asset.json";
import type { RoleConfig } from "@/lib/roles";
import { useHeaderBadges, formatBadge } from "@/lib/header-badges";

/**
 * Branded banner rendered on every dashboard screen (home and modules).
 * Carries the Software Vala identity, the active workspace context and the
 * live notification counters shared with the top bar.
 */
export function RoleBanner({
  role,
  gradient,
  context,
  onOpenNotifications,
}: {
  role: RoleConfig;
  gradient: string;
  context?: string | null;
  onOpenNotifications?: () => void;
}) {
  const badges = useHeaderBadges();

  const counters = [
    { key: "notifications", label: "Notifications", icon: Bell, value: badges.notifications },
    { key: "messages", label: "Messages", icon: MessageSquare, value: badges.messages },
    { key: "approvals", label: "Approvals", icon: ShieldCheck, value: badges.approvals },
    { key: "tasks", label: "Tasks", icon: ListChecks, value: badges.tasks },
  ];

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-border shadow-card"
      style={{ background: gradient }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            `radial-gradient(620px 200px at 88% 10%, color-mix(in oklab, ${role.banner.accent} 32%, transparent), transparent),` +
            ` radial-gradient(460px 200px at 2% 100%, oklch(1 0 0 / 0.08), transparent)`,
        }}
      />

      <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 px-3 py-3.5 sm:gap-x-5 sm:px-6 sm:py-5 lg:flex lg:flex-wrap">
        <img
          src={logoAsset.url}
          alt="Software Vala"
          className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full object-cover ring-2 ring-white/25"
        />

        <div className="min-w-0 lg:flex-1">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
            <Sparkles className="h-3 w-3 shrink-0" style={{ color: role.banner.accent }} />
            <span className="truncate">Software Vala · {role.banner.eyebrow}</span>
          </div>
          <h2 className="mt-1 break-words text-base font-bold tracking-tight text-white sm:text-xl">
            {context ? `${role.title} · ${context}` : role.title}
          </h2>
          <p className="mt-0.5 truncate text-[12.5px] text-white/70">{role.tagline}</p>
        </div>

        <div className="col-span-2 grid grid-cols-4 gap-2 lg:flex lg:flex-wrap">
          {counters.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={c.key === "notifications" ? onOpenNotifications : undefined}
              title={`${c.label}: ${c.value}`}
              className="inline-flex min-w-0 justify-center items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <c.icon className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{c.label}</span>
              <span className="grid min-w-[20px] place-items-center rounded-full bg-black/30 px-1 py-0.5 text-[10px] font-bold">
                {formatBadge(c.value)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

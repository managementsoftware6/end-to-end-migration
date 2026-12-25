import { Bell, MessageSquare, ShieldCheck, ListChecks, Sparkles } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import logoAsset from "@/assets/softwarevala-logo-round-v2.jpg.asset.json";
import { useHeaderBadges, formatBadge } from "@/lib/header-badges";
import { useWallBrand } from "./brand";
import { isGroup } from "./nav";

/**
 * Software Vala branded banner rendered on every Wall screen, mirroring the
 * dashboard RoleBanner (same density, gradient and live notification counters).
 */
export function WallBanner() {
  const brand = useWallBrand();
  const badges = useHeaderBadges();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  let context: string | null = null;
  for (const n of brand.nav) {
    const items = isGroup(n) ? n.items : [n];
    for (const i of items) {
      if (pathname === i.to || pathname.startsWith(i.to + "/")) context = i.label;
    }
  }

  const counters = [
    { key: "notifications", label: "Notifications", icon: Bell, value: badges.notifications },
    { key: "messages", label: "Messages", icon: MessageSquare, value: badges.messages },
    { key: "approvals", label: "Approvals", icon: ShieldCheck, value: badges.approvals },
    { key: "tasks", label: "Tasks", icon: ListChecks, value: badges.tasks },
  ];

  const gradient =
    brand.gradient ??
    "linear-gradient(120deg, oklch(0.24 0.05 260) 0%, oklch(0.30 0.14 250) 55%, oklch(0.40 0.18 230) 100%)";
  const accent = brand.accent ?? "oklch(0.78 0.14 250)";

  return (
    <section
      className="relative mb-6 overflow-hidden rounded-2xl border border-border shadow-card"
      style={{ background: gradient }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            `radial-gradient(620px 200px at 88% 10%, color-mix(in oklab, ${accent} 32%, transparent), transparent),` +
            ` radial-gradient(460px 200px at 2% 100%, oklch(1 0 0 / 0.08), transparent)`,
        }}
      />

      <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 px-3 py-3.5 sm:gap-x-5 sm:px-6 sm:py-5 lg:flex lg:flex-wrap">
        <img
          src={logoAsset.url}
          alt="Software Vala"
          className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-white/25 sm:h-11 sm:w-11"
        />

        <div className="min-w-0 lg:flex-1">
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/70 sm:text-[10px] sm:tracking-[0.22em]">
            <Sparkles className="h-3 w-3 shrink-0" style={{ color: accent }} />
            <span className="truncate">Software Vala · {brand.product}</span>
          </div>
          <h2 className="mt-1 break-words text-base font-bold tracking-tight text-white sm:text-lg md:text-xl">
            {context ? `${brand.product} · ${context}` : brand.product}
          </h2>
          <p className="mt-0.5 truncate text-[11.5px] text-white/70 sm:text-[12.5px]">
            {brand.tagline ?? "Operate the full workflow end to end from one command surface."}
          </p>
        </div>

        <div className="col-span-2 -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible lg:col-span-1 lg:mx-0 lg:px-0">
          {counters.map((c) => (
            <div
              key={c.key}
              title={`${c.label}: ${c.value}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur"
            >
              <c.icon className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{c.label}</span>
              <span className="grid min-w-[20px] place-items-center rounded-full bg-black/30 px-1 py-0.5 text-[10px] font-bold">
                {formatBadge(c.value)}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

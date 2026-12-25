import { useEffect, useMemo, useState } from "react";
import {
  Home, Compass, Layers, FolderOpen, Settings, LifeBuoy, LogOut, Sparkles, Calculator,
  ChevronDown, PanelLeftClose, PanelLeftOpen, Search,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import logoAsset from "@/assets/softwarevala-logo-round-v2.jpg.asset.json";
import type { RoleConfig } from "@/lib/roles";
import { signOut } from "@/lib/auth-bridge";
import { cn } from "@/lib/utils";
import { RESELLER_CENTER_ORDER, RESELLER_CENTERS } from "@/lib/reseller-extras";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const COLLAPSE_KEY = "sv:dash:sidebar:collapsed";

export function useDashboardSidebarState() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try { setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1"); } catch { /* ignore */ }
  }, []);

  const toggleCollapsed = () =>
    setCollapsed((v) => {
      const next = !v;
      try { localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0"); } catch { /* ignore */ }
      return next;
    });

  return { collapsed, toggleCollapsed, mobileOpen, setMobileOpen };
}

type Item = {
  key: string | null;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: boolean;
  onClick?: () => void;
};

type Props = {
  role: RoleConfig;
  activeModule: string | null;
  onSelectModule: (key: string | null) => void;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
};

export function Sidebar({
  role, activeModule, onSelectModule,
  collapsed: desktopCollapsed = false, onToggleCollapsed, mobileOpen = false, onCloseMobile,
}: Props) {
  const collapsed = mobileOpen ? false : desktopCollapsed;
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches && mobileOpen) onCloseMobile?.(); };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen, onCloseMobile]);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  async function handleLogout() {
    await signOut();
    navigate({ to: "/", replace: true });
  }

  const isReseller = role.key === "reseller";

  const primary: Item[] = [
    { key: null, label: "Dashboard", icon: Home },
    ...(isReseller ? [{ key: "pricing", label: "Pricing Engine", icon: Calculator, accent: true }] : []),
    { key: "ai-chat", label: "AI Chat", icon: Sparkles, accent: true },
    { key: "__explore", label: "Explore", icon: Compass },
    { key: "__marketplace", label: "Marketplace", icon: Layers },
    { key: "__library", label: "Library", icon: FolderOpen },
  ];

  const groups: { label: string; items: Item[] }[] = useMemo(() => {
    const list: { label: string; items: Item[] }[] = [
      {
        label: `${role.name} Modules`,
        items: role.modules.map((m) => ({ key: m.key, label: m.label, icon: m.icon })),
      },
    ];
    if (isReseller) {
      list.push({
        label: "Reseller Centers",
        items: RESELLER_CENTER_ORDER.map((k) => ({
          key: `center:${k}`,
          label: RESELLER_CENTERS[k].label,
          icon: RESELLER_CENTERS[k].icon,
        })),
      });
    }
    return list;
  }, [role, isReseller]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return groups
      .map((g) => ({ ...g, items: g.items.filter((i) => i.label.toLowerCase().includes(q)) }))
      .filter((g) => g.items.length > 0);
  }, [query, groups]);

  const groupOpen = (label: string, items: Item[]) =>
    openGroups[label] ?? items.some((i) => i.key === activeModule) ?? true;

  const bottom: Item[] = [
    { key: "__settings", label: "Settings", icon: Settings },
    { key: "__support", label: "Support", icon: LifeBuoy },
    { key: "__logout", label: "Logout", icon: LogOut, onClick: handleLogout },
  ];

  const ItemLink = ({ item }: { item: Item }) => {
    const selectable = item.key === null || !item.key.startsWith("__");
    const active = selectable && activeModule === item.key;
    return (
      <button
        type="button"
        title={item.label}
        onClick={() => {
          if (item.onClick) return item.onClick();
          if (selectable) onSelectModule(item.key);
          onCloseMobile?.();
        }}
        className={cn(
          "group/item relative flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm transition-colors duration-150",
          collapsed && "justify-center px-0",
          active
            ? "bg-primary/18 font-medium text-foreground"
            : item.accent
              ? "text-foreground/90 hover:bg-primary/12"
              : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
        )}
      >
        {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-primary" />}
        <item.icon className="h-4 w-4 shrink-0" />
        {!collapsed && <span className="truncate text-left">{item.label}</span>}
      </button>
    );
  };

  const content = (
    <div className="flex h-full flex-col">
      <div className={cn("flex h-16 shrink-0 items-center gap-2 border-b border-border px-3", collapsed && "justify-center px-0")}>
        <button
          type="button"
          onClick={() => { onSelectModule(null); onCloseMobile?.(); }}
          className="flex min-w-0 items-center gap-2 text-left"
        >
          <img src={logoAsset.url} alt="Software Vala" className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-primary/40" />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight">Software Vala</span>
              <span className="block truncate text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{role.title}</span>
            </span>
          )}
        </button>
        {!collapsed && onToggleCollapsed && (
          <button
            onClick={onToggleCollapsed}
            className="ml-auto hidden h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground lg:grid"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {collapsed && onToggleCollapsed && (
        <button
          onClick={onToggleCollapsed}
          className="mx-auto mt-3 hidden h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground lg:grid"
          aria-label="Expand sidebar"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}

      {!collapsed && (
        <div className="shrink-0 px-3 pt-3">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5">
            <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a module…"
              aria-label="Find a module"
              className="min-w-0 w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
      )}

      <nav className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-2 py-3">
        <div className="space-y-0.5">
          {primary.map((item) => <ItemLink key={item.label} item={item} />)}
        </div>

        {(filtered ?? groups).map((group) => {
          const open = filtered ? true : groupOpen(group.label, group.items);
          if (collapsed) {
            return (
              <div key={group.label} className="space-y-0.5 border-t border-border/60 pt-2">
                {group.items.map((item) => <ItemLink key={item.label} item={item} />)}
              </div>
            );
          }
          return (
            <div key={group.label}>
              <button
                 aria-expanded={open}
                onClick={() => setOpenGroups((s) => ({ ...s, [group.label]: !open }))}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                {group.label}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} />
              </button>
              {open && (
                <div className="mt-0.5 space-y-0.5">
                  {group.items.map((item) => <ItemLink key={item.label} item={item} />)}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 space-y-0.5 border-t border-border px-2 py-2">
        {bottom.map((item) => <ItemLink key={item.label} item={item} />)}
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-border bg-background/80 backdrop-blur-xl transition-[width] duration-200 motion-reduce:transition-none lg:flex",
          desktopCollapsed ? "w-[72px]" : "w-[264px]",
        )}
      >
        {content}
      </aside>

      <Sheet open={mobileOpen} onOpenChange={(open) => { if (!open) onCloseMobile?.(); }}>
        <SheetContent side="left" aria-describedby={undefined} className="w-[min(85vw,320px)] max-w-none p-0 motion-reduce:animate-none sm:max-w-[320px]">
          <SheetTitle className="sr-only">{role.title} navigation</SheetTitle>
          {content}
        </SheetContent>
      </Sheet>
    </>
  );
}

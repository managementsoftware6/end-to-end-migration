import {
  LayoutDashboard, Package, KeyRound, Repeat, Users, ShieldCheck, BadgeCheck,
  ShoppingCart, Wallet, Percent, BarChart3, FileBarChart, ScrollText, Bell,
  Headphones, Settings, Map, ClipboardList, FileCheck2, Banknote, Target, Gift,
  LifeBuoy, SlidersHorizontal,
} from "lucide-react";

export type WallNavItem = { to: string; label: string; icon: React.ComponentType<{ className?: string }> };
export type WallNavGroupNode = { label: string; icon: React.ComponentType<{ className?: string }>; items: WallNavItem[] };
export type WallNavGroup = WallNavGroupNode | WallNavItem;

export const NAV: WallNavGroup[] = [
  { to: "/command-center", label: "Dashboard", icon: LayoutDashboard },
  {
    label: "Catalog", icon: Package, items: [
      { to: "/products", label: "Products", icon: Package },
      { to: "/licenses", label: "Licenses", icon: KeyRound },
      { to: "/subscriptions", label: "Subscriptions", icon: Repeat },
    ],
  },
  {
    label: "People", icon: Users, items: [
      { to: "/resellers", label: "Resellers", icon: Users },
      { to: "/applications", label: "Applications", icon: ClipboardList },
      { to: "/territories", label: "Territories", icon: Map },
      { to: "/customers", label: "Customers", icon: Users },
      { to: "/kyc", label: "KYC", icon: ShieldCheck },
      { to: "/documents", label: "Documents", icon: FileCheck2 },
      { to: "/approvals", label: "Approvals", icon: BadgeCheck },
    ],
  },
  {
    label: "Commerce", icon: ShoppingCart, items: [
      { to: "/orders", label: "Orders", icon: ShoppingCart },
      { to: "/wallet", label: "Wallet", icon: Wallet },
      { to: "/commission", label: "Commission", icon: Percent },
      { to: "/commissions", label: "Commission Ledger", icon: Percent },
      { to: "/payouts", label: "Payouts", icon: Banknote },
    ],
  },
  {
    label: "Growth", icon: Target, items: [
      { to: "/targets", label: "Targets", icon: Target },
      { to: "/incentives", label: "Incentives", icon: Gift },
    ],
  },
  {
    label: "Insights", icon: BarChart3, items: [
      { to: "/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/reports", label: "Reports", icon: FileBarChart },
      { to: "/audit", label: "Audit", icon: ScrollText },
      { to: "/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "Operations", icon: LifeBuoy, items: [
      { to: "/tickets", label: "Tickets", icon: LifeBuoy },
      { to: "/policies", label: "Policies", icon: SlidersHorizontal },
    ],
  },
  { to: "/support", label: "Support", icon: Headphones },
  { to: "/settings", label: "Settings", icon: Settings },
];


export function isGroup(n: WallNavGroup): n is WallNavGroupNode {
  return (n as { items?: WallNavItem[] }).items !== undefined;
}

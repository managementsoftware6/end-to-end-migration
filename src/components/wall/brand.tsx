import { createContext, useContext, type ReactNode } from "react";
import { NAV as RESELLER_NAV, type WallNavGroup } from "./nav";

export type WallBrand = {
  /** Product line shown under the "Software Vala" wordmark. */
  product: string;
  /** Home route for the logo / dashboard link. */
  home: string;
  /** Navigation tree for sidebar, top bar, drawer and search. */
  nav: WallNavGroup[];
  /** Banner gradient (CSS value). */
  gradient?: string;
  /** Banner accent colour. */
  accent?: string;
  /** Banner subtitle line. */
  tagline?: string;
};

export const RESELLER_BRAND: WallBrand = {
  product: "Reseller Manager",
  home: "/command-center",
  nav: RESELLER_NAV,
  gradient: "linear-gradient(120deg, oklch(0.26 0.05 240) 0%, oklch(0.3 0.15 215) 55%, oklch(0.38 0.18 195) 100%)",
  accent: "oklch(0.78 0.16 210)",
  tagline: "Partner network, commerce, payouts and compliance in one command centre.",
};

const Ctx = createContext<WallBrand>(RESELLER_BRAND);

export function WallBrandProvider({ value, children }: { value: WallBrand; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWallBrand() {
  return useContext(Ctx);
}

import { createContext, useContext, type ReactNode } from "react";
import { NAV as RESELLER_NAV, type WallNavGroup } from "./nav";

export type WallBrand = {
  /** Product line shown under the "Software Vala" wordmark. */
  product: string;
  /** Home route for the logo / dashboard link. */
  home: string;
  /** Navigation tree for sidebar, top bar, drawer and search. */
  nav: WallNavGroup[];
};

export const RESELLER_BRAND: WallBrand = {
  product: "Reseller Manager",
  home: "/command-center",
  nav: RESELLER_NAV,
};

const Ctx = createContext<WallBrand>(RESELLER_BRAND);

export function WallBrandProvider({ value, children }: { value: WallBrand; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWallBrand() {
  return useContext(Ctx);
}

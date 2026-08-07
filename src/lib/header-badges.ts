/**
 * Shared header badge counts (notifications, messages, approvals, tasks).
 * Any module can push new counts with `setHeaderBadges(...)`; the top bar and
 * the dashboard banner both subscribe so they always show the same numbers.
 */
import { useEffect, useState } from "react";

export interface HeaderBadges {
  notifications: number;
  messages: number;
  approvals: number;
  tasks: number;
}

const EMPTY: HeaderBadges = { notifications: 0, messages: 0, approvals: 0, tasks: 0 };

let store: HeaderBadges = { ...EMPTY };
const listeners = new Set<() => void>();

export function getHeaderBadges(): HeaderBadges {
  return store;
}

export function setHeaderBadges(next: Partial<HeaderBadges>) {
  store = { ...store, ...next };
  listeners.forEach((l) => {
    try { l(); } catch { /* ignore */ }
  });
}

export function useHeaderBadges(): HeaderBadges {
  const [badges, setBadges] = useState<HeaderBadges>(EMPTY);
  useEffect(() => {
    const sync = () => setBadges({ ...store });
    listeners.add(sync);
    sync();
    return () => { listeners.delete(sync); };
  }, []);
  return badges;
}

/** Formats a count for a compact badge pill (99+ cap). */
export function formatBadge(count: number): string {
  return count > 99 ? "99+" : String(count);
}

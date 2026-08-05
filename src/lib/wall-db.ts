import { supabase } from "@/integrations/supabase/client";

/**
 * Thin data-access helpers used by GenericWall when a config declares a
 * backend `table`. Walls without a table keep working on their local seed.
 */

const client = () => supabase as unknown as {
  from: (t: string) => any;
};

export async function wallFetch(table: string, orderBy = "created_at") {
  const { data, error } = await client()
    .from(table)
    .select("*")
    .order(orderBy, { ascending: false })
    .limit(500);
  if (error) throw error;
  return (data ?? []) as any[];
}

/** Strips client-only / generated fields before writing. */
function clean(payload: Record<string, any>) {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (k === "id" || k === "created_at" || k === "updated_at") continue;
    if (v === "" || v === undefined) continue;
    out[k] = v;
  }
  return out;
}

export async function wallInsert(table: string, payload: Record<string, any>) {
  const { data, error } = await client().from(table).insert(clean(payload)).select().single();
  if (error) throw error;
  return data as any;
}

export async function wallUpdate(table: string, id: string, patch: Record<string, any>) {
  const { data, error } = await client().from(table).update(clean(patch)).eq("id", id).select().single();
  if (error) throw error;
  return data as any;
}

export async function wallDelete(table: string, ids: string[]) {
  const { error } = await client().from(table).delete().in("id", ids);
  if (error) throw error;
}

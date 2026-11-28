import { useEffect, useState } from "react";
import { hasSupabaseConfig, supabase } from "@/lib/supabaseClient";

export type AdminSession =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "signed-in"; email: string }
  /** Dev only, no Supabase configured: edits are saved to this browser. */
  | { status: "local" }
  /** Production build without Supabase configured. */
  | { status: "unconfigured" };

export const isLocalMode = !hasSupabaseConfig && import.meta.env.DEV;

export function useAdminSession(): AdminSession {
  const [session, setSession] = useState<AdminSession>(() => {
    if (isLocalMode) return { status: "local" };
    if (!hasSupabaseConfig) return { status: "unconfigured" };
    return { status: "loading" };
  });

  useEffect(() => {
    if (!supabase) return;
    const apply = (email: string | undefined | null) =>
      setSession(email ? { status: "signed-in", email } : { status: "signed-out" });

    supabase.auth.getSession().then(({ data }) => apply(data.session?.user?.email));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => apply(s?.user?.email));
    return () => data.subscription.unsubscribe();
  }, []);

  return session;
}

export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut() {
  await supabase?.auth.signOut();
}

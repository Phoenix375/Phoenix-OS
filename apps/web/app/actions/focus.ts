'use server';

import { createClient } from "@/lib/supabase/server";

export type FocusTaskRecord = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

const SETTING_KEY = "phoenix.focus_tasks.v1";
const MAX_TASKS = 100;

function isFocusTask(value: unknown): value is FocusTaskRecord {
  if (!value || typeof value !== "object") return false;
  const task = value as Record<string, unknown>;
  return typeof task.id === "string" && task.id.length <= 80 &&
    typeof task.title === "string" && task.title.trim().length > 0 &&
    task.title.length <= 160 && typeof task.done === "boolean" &&
    typeof task.createdAt === "number" && Number.isFinite(task.createdAt);
}

async function getAuthenticatedClient() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { supabase: null, user: null };
  return { supabase, user };
}

export async function loadFocusTasks(): Promise<{
  tasks: FocusTaskRecord[];
  hasCloudRecord: boolean;
  error?: string;
}> {
  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { tasks: [], hasCloudRecord: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase
    .from("user_app_settings")
    .select("setting_value")
    .eq("user_id", user.id)
    .eq("setting_key", SETTING_KEY)
    .maybeSingle();

  if (error) return { tasks: [], hasCloudRecord: false, error: "Your focus list could not be loaded. Please try again." };
  if (!data) return { tasks: [], hasCloudRecord: false };

  try {
    const parsed: unknown = JSON.parse(data.setting_value ?? "[]");
    if (!Array.isArray(parsed)) throw new Error("Invalid focus list");
    return { tasks: parsed.filter(isFocusTask).slice(0, MAX_TASKS), hasCloudRecord: true };
  } catch {
    return { tasks: [], hasCloudRecord: true, error: "Your saved focus list could not be read. Your cloud data has been left untouched." };
  }
}

export async function saveFocusTasks(input: unknown): Promise<{ ok: boolean; error?: string }> {
  if (!Array.isArray(input) || input.length > MAX_TASKS || !input.every(isFocusTask)) {
    return { ok: false, error: "The focus list contains invalid data." };
  }

  const { supabase, user } = await getAuthenticatedClient();
  if (!supabase || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { error } = await supabase.from("user_app_settings").upsert({
    user_id: user.id,
    setting_key: SETTING_KEY,
    setting_value: JSON.stringify(input),
    updated_at: new Date().toISOString(),
  }, { onConflict: "user_id,setting_key" });

  if (error) return { ok: false, error: "Your focus list could not be saved. Please try again." };
  return { ok: true };
}

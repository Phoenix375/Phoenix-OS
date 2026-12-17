"use client";

import { FormEvent, useEffect, useState } from "react";
import { loadFocusTasks, saveFocusTasks, type FocusTaskRecord } from "./actions/focus";

type SaveState = "loading" | "saved" | "saving" | "error";

const LEGACY_STORAGE_KEY = "phoenix-os:focus-tasks:v1";

function isFocusTask(value: unknown): value is FocusTaskRecord {
  if (!value || typeof value !== "object") return false;
  const task = value as Record<string, unknown>;
  return typeof task.id === "string" && typeof task.title === "string" &&
    typeof task.done === "boolean" && typeof task.createdAt === "number";
}

export default function FocusList() {
  const [tasks, setTasks] = useState<FocusTaskRecord[]>([]);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [legacyTasks, setLegacyTasks] = useState<FocusTaskRecord[]>([]);
  const [retryCount, setRetryCount] = useState(0);
  const [loadRetryCount, setLoadRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setSaveState("loading");
      setErrorMessage("");
      try {
        const result = await loadFocusTasks();
        if (!active) return;

        if (result.error) {
          setErrorMessage(result.error);
          setSaveState("error");
          setReady(true);
          return;
        }

        setTasks(result.tasks);
        setCanSave(true);
        setSaveState("saved");

        // Older preview builds kept tasks in this browser. Never upload them
        // silently: offer an explicit import so the signed-in owner chooses.
        if (!result.hasCloudRecord) {
          try {
            const saved = window.localStorage.getItem(LEGACY_STORAGE_KEY);
            if (saved) {
              const parsed: unknown = JSON.parse(saved);
              if (Array.isArray(parsed)) {
                setLegacyTasks(parsed.filter(isFocusTask).slice(0, 100));
              }
            }
          } catch {
            // Ignore malformed legacy browser data without touching cloud data.
          }
        }

        setReady(true);
      } catch {
        if (!active) return;
        setErrorMessage("Your focus list could not be loaded. Check your connection and try again.");
        setSaveState("error");
        setReady(true);
      }
    }

    void load();
    return () => { active = false; };
  }, [loadRetryCount]);

  useEffect(() => {
    if (!ready || !canSave) return;

    const timeout = window.setTimeout(async () => {
      setSaveState("saving");
      const result = await saveFocusTasks(tasks);
      if (result.ok) {
        setSaveState("saved");
        setErrorMessage("");
      } else {
        setSaveState("error");
        setErrorMessage(result.error ?? "Your focus list could not be saved.");
      }
    }, 450);

    return () => window.clearTimeout(timeout);
  }, [tasks, ready, canSave, retryCount]);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!canSave || !title || tasks.length >= 100) return;
    setTasks((current) => [{ id: crypto.randomUUID(), title, done: false, createdAt: Date.now() }, ...current]);
    setDraft("");
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function importLegacyTasks() {
    if (!legacyTasks.length) return;
    setTasks(legacyTasks);
    setLegacyTasks([]);
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Cloud persistence remains authoritative after import.
    }
  }

  function retry() {
    if (canSave) setRetryCount((count) => count + 1);
    else setLoadRetryCount((count) => count + 1);
  }

  const completed = tasks.filter((task) => task.done).length;

  return (
    <section className="focus-card" aria-labelledby="focus-title">
      <div className="focus-heading">
        <div><p className="eyebrow">MAKE TODAY COUNT</p><h2 id="focus-title">Your focus list</h2></div>
        <span className="focus-count">{completed} / {tasks.length} DONE</span>
      </div>
      <form className="focus-form" onSubmit={addTask}>
        <label className="sr-only" htmlFor="focus-task">Add a task</label>
        <input id="focus-task" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={160} disabled={!canSave} placeholder="What would move things forward today?" />
        <button type="submit" disabled={!canSave || !draft.trim() || tasks.length >= 100}>Add task <span aria-hidden="true">+</span></button>
      </form>

      {!ready ? <p className="focus-empty">Loading your focus list…</p> : tasks.length === 0 ? (
        <p className="focus-empty">Your list is clear. Add one small thing you want to move forward.</p>
      ) : (
        <ul className="focus-items">
          {tasks.map((task) => (
            <li className={task.done ? "focus-item is-done" : "focus-item"} key={task.id}>
              <label><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span>{task.title}</span></label>
              <button type="button" onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.title}`}>×</button>
            </li>
          ))}
        </ul>
      )}

      {legacyTasks.length > 0 && (
        <div className="focus-empty">
          {legacyTasks.length} older task{legacyTasks.length === 1 ? "" : "s"} found on this device.
          <button type="button" className="focus-import" onClick={importLegacyTasks}>Import into my cloud workspace</button>
        </div>
      )}

      {errorMessage && <p className="focus-empty" role="alert">{errorMessage}</p>}
      {saveState === "error" && <button type="button" className="focus-import" onClick={retry}>Retry {canSave ? "saving" : "loading"}</button>}
      <p className="focus-footnote">
        {saveState === "loading" ? "Connecting to your private workspace…" :
          saveState === "saving" ? "Saving securely to your Phoenix workspace…" :
          saveState === "error" ? "Changes are still visible here but have not been confirmed as saved." :
          "Synced to your private Phoenix workspace."}
      </p>
    </section>
  );
}

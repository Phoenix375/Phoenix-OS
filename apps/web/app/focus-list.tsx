"use client";

import { FormEvent, useEffect, useState } from "react";

type FocusTask = { id: string; title: string; done: boolean; createdAt: number };

const STORAGE_KEY = "phoenix-os:focus-tasks:v1";

export default function FocusList() {
  const [tasks, setTasks] = useState<FocusTask[]>([]);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setTasks(parsed.filter((item): item is FocusTask =>
          item && typeof item.id === "string" && typeof item.title === "string" &&
          typeof item.done === "boolean" && typeof item.createdAt === "number"
        ));
      }
    } catch {
      // Ignore malformed local workspace data and start with an empty list.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [{ id: crypto.randomUUID(), title, done: false, createdAt: Date.now() }, ...current]);
    setDraft("");
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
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
        <input id="focus-task" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={160} placeholder="What would move things forward today?" />
        <button type="submit" disabled={!draft.trim()}>Add task <span aria-hidden="true">+</span></button>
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
      <p className="focus-footnote">Saved on this device only. Cloud sync and account-backed workspaces are not connected yet.</p>
    </section>
  );
}

"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { finish } from "@/app/tes/actions";
import type { Section } from "@/lib/test-format";

export type TimedProps = { storageKey: string; saved: Record<string, string>; remainingMs: number };
export type SaveStatus = "saved" | "saving" | "offline";

const readUnsaved = (key: string): Record<string, string> | null => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
};

/** Answers with autosave, a copy on this device while offline, and a countdown that submits at zero. */
export function useTimedAnswers(section: Exclude<Section, "speaking">, { storageKey, saved, remainingMs }: TimedProps) {
  const router = useRouter();
  const [unsaved] = useState(() => readUnsaved(storageKey));
  const [answers, setAnswers] = useState(unsaved ?? saved);
  const [status, setStatus] = useState<SaveStatus>(unsaved ? "saving" : "saved");
  const [endsAt] = useState(() => Date.now() + remainingMs);
  const [secondsLeft, setSecondsLeft] = useState(() => Math.ceil(remainingMs / 1000));
  const [finishing, setFinishing] = useState(false);

  const latest = useRef(answers);
  const dirty = useRef(Boolean(unsaved));
  const queue = useRef<Promise<boolean>>(Promise.resolve(true));
  const ended = useRef(false);

  /** Saves run one after another, so an older answer never replaces a newer one. */
  const flush = useCallback(() => {
    queue.current = queue.current.then(async () => {
      if (!dirty.current) return true;
      dirty.current = false;
      setStatus("saving");
      try {
        const response = await fetch("/api/jawaban", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section, answers: latest.current }),
          signal: AbortSignal.timeout(15_000),
        });
        if (response.status === 409 || response.status === 401) {
          localStorage.removeItem(storageKey);
          router.refresh();
          return true;
        }
        if (!response.ok) throw new Error(String(response.status));
        if (!dirty.current) {
          localStorage.removeItem(storageKey);
          setStatus("saved");
        }
        return true;
      } catch {
        dirty.current = true;
        setStatus("offline");
        return false;
      }
    });
    return queue.current;
  }, [router, section, storageKey]);

  const setAnswer = (id: string, value: string) => {
    const next = { ...latest.current, [id]: value };
    latest.current = next;
    dirty.current = true;
    setAnswers(next);
    setStatus((s) => (s === "offline" ? s : "saving"));
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Private mode or full storage: the server copy still works.
    }
  };

  const submit = useCallback(async () => {
    setFinishing(true);
    try {
      if (!(await flush())) return false;
      await finish(section);
      router.refresh();
      return true;
    } catch {
      return false;
    } finally {
      setFinishing(false);
    }
  }, [flush, router, section]);

  useEffect(() => {
    const save = setInterval(() => void (dirty.current && flush()), 2000);
    const clock = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0 && !ended.current) {
        ended.current = true;
        void submit().then((ok) => {
          if (!ok) ended.current = false;
        });
      }
    }, 1000);
    const hide = () => void (document.visibilityState === "hidden" && dirty.current && flush());
    document.addEventListener("visibilitychange", hide);
    return () => {
      clearInterval(save);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [endsAt, flush, submit]);

  return { answers, setAnswer, status, secondsLeft, finishing, submit };
}

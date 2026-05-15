"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { apiPath } from "@/lib/utils";

type SaveStatus = "saved" | "saving" | "unsaved" | "error";

export function useAutoSave(
  reflectionId: string | null,
  content: string,
  delayMs = 1500
) {
  const [status, setStatus] = useState<SaveStatus>("saved");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const prevRef = useRef(content);
  const contentRef = useRef(content);

  useEffect(() => {
    contentRef.current = content;
    if (prevRef.current === content) return;
    prevRef.current = content;
    if (!reflectionId || !content) return;
    setStatus("unsaved");
  }, [content, reflectionId]);

  const save = useCallback(async () => {
    if (!reflectionId || status === "saving") return;
    setStatus("saving");

    try {
      const res = await fetch(apiPath(`/api/reflections/${reflectionId}`), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: contentRef.current }),
      });
      if (!res.ok) throw new Error("Save failed");
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }, [reflectionId, status]);

  // Debounced auto-save
  useEffect(() => {
    if (status !== "unsaved") return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(save, delayMs);
    return () => clearTimeout(timerRef.current);
  }, [status, save, delayMs]);

  return { status, save };
}

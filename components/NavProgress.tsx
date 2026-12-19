"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Тънка лента най-горе: тръгва при клик на вътрешен линк
// и се допълва, когато новата страница се покаже.
export function NavProgress() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // Новата страница е тук — довършваме лентата.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (visible) setProgress(1);
  }

  useEffect(() => {
    if (progress !== 1) return;
    clearTimers();
    timers.current.push(
      window.setTimeout(() => setVisible(false), 450),
      window.setTimeout(() => setProgress(0), 950),
    );
  }, [progress]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;

      clearTimers();
      setVisible(true);
      setProgress(0.15);
      // Бавно напредва, докато чакаме страницата.
      timers.current.push(
        window.setTimeout(() => setProgress(0.45), 120),
        window.setTimeout(() => setProgress(0.7), 600),
        window.setTimeout(() => setProgress(0.85), 1600),
      );
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px]">
      <div
        className="nav-progress h-full bg-taupe-deep"
        style={{ transform: `scaleX(${progress})`, opacity: visible ? 1 : 0 }}
      />
    </div>
  );
}

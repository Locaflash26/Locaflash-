import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

const pages = [
  { to: "/", label: "Accueil" },
  { to: "/vehicules", label: "Nos véhicules" },
  { to: "/contact", label: "Nous contacter" },
] as const;

function indexOf(path: string) {
  if (path.startsWith("/vehicules")) return 1;
  if (path.startsWith("/contact")) return 2;
  return 0;
}

export function SwipeNav() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = indexOf(pathname);
  const start = useRef<{ x: number; y: number; ok: boolean } | null>(null);


  useEffect(() => {
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0]; if (!t) return;
      const el = e.target as HTMLElement | null;
      const ok = !el?.closest("input, textarea, select, iframe, [data-no-swipe]");
      start.current = { x: t.clientX, y: t.clientY, ok };
    };
    const onEnd = (e: TouchEvent) => {
      const s = start.current;
      start.current = null;
      if (!s?.ok) return;
      const t = e.changedTouches[0]; if (!t) return;
      const dx = t.clientX - s.x;
      const dy = t.clientY - s.y;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const next = dx < 0 ? current + 1 : current - 1;
      if (next < 0 || next >= pages.length) return;
      navigate({ to: pages[next]!.to });
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [current, navigate]);

  return (
    <nav
      aria-label="Pagination des pages"
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-background/70 px-4 py-2.5 ring-1 ring-border backdrop-blur-xl">
        {pages.map((p, i) => (
          <button
            key={p.to}
            type="button"
            aria-label={p.label}
            aria-current={i === current ? "page" : undefined}
            onClick={() => navigate({ to: p.to })}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"
            }`}
          />
        ))}
      </div>
    </nav>
  );
}

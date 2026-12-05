import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { company } from "@/data/vehicles";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/vehicules", label: "Nos véhicules" },
  { to: "/contact", label: "Nous contacter" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="surface-band sticky top-0 z-50 border-b border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full font-display text-sm text-primary ring-1 ring-primary">
            L
          </span>
          <span className="truncate font-display text-lg tracking-tight">{company.name}</span>
        </Link>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-7 pr-4 text-sm text-muted-foreground md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-foreground" }}
                className="transition-colors duration-300 hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Link to="/vehicules" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Nos véhicules
          </Link>
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-input md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border px-5 py-4 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  activeProps={{ className: "text-primary" }}
                  className="block py-3 font-display text-xl"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

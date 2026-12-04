import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { nav } from "./content";
import { whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#accueil" className="flex items-center gap-2.5" aria-label="Kora Digital, accueil">
      <span className="grid size-9 place-items-center rounded-xl bg-night text-night-foreground shadow-soft">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path d="M6 4v16M6 12l8-8M10 10l8 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="6" r="2.2" className="fill-success" />
        </svg>
      </span>
      <span className={cn("text-lg font-extrabold tracking-tight", light ? "text-night-foreground" : "text-foreground")}>
        Kora<span className="text-primary">.</span>Digital
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("sticky top-0 z-50 transition-all", scrolled || open ? "border-b border-border bg-background/85 backdrop-blur-xl" : "bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Nous écrire sur WhatsApp" className="grid size-10 place-items-center rounded-xl border border-border bg-card text-success transition hover:border-success/40 hover:bg-success/10">
            <MessageCircle className="size-[18px]" />
          </a>
          <a href="#contact" className="hidden rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:inline-flex">Demander un devis</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="grid size-10 place-items-center rounded-xl border border-border bg-card lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-5 pb-6 pt-2 lg:hidden" aria-label="Navigation mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-border/70 py-3.5 text-base font-semibold">{n.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-5 flex justify-center rounded-xl bg-primary py-3 font-semibold text-primary-foreground">Demander un devis</a>
        </nav>
      )}
    </header>
  );
}

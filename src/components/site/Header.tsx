import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { nav } from "./content";
import { whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#accueil" className="flex shrink-0 items-center gap-2.5" aria-label="Kora Digital, accueil">
      <span className={cn("grid size-8 place-items-center", light ? "bg-night-foreground text-night" : "bg-night text-night-foreground")}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path d="M6 4v16M6 12l8-8M10 10l8 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" fill="none" /><circle cx="18" cy="6" r="2.2" className="fill-primary" /></svg>
      </span>
      <span className={cn("text-lg font-extrabold tracking-[-0.04em]", light ? "text-night-foreground" : "text-foreground")}>Kora<span className="text-primary">.</span>Digital</span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={cn("sticky top-0 z-50 border-b bg-background transition-colors", scrolled || open ? "border-border" : "border-transparent")}>
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem]">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {nav.map((item) => <a key={item.href} href={item.href} className="text-xs font-semibold text-muted-foreground transition-colors hover:text-primary">{item.label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={whatsappUrl("Bonjour Kora Digital, j'aimerais échanger sur un projet.")} target="_blank" rel="noopener noreferrer" aria-label="Nous écrire sur WhatsApp" className="grid size-10 place-items-center border border-border text-success transition hover:border-success"><MessageCircle className="size-[18px]" /></a>
          <a href="#contact" className="hidden min-h-10 items-center gap-2 bg-night px-4 py-2.5 text-xs font-bold text-night-foreground sm:inline-flex">Parler de mon projet <ArrowUpRight className="size-3.5" /></a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="grid size-10 place-items-center border border-border bg-card lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" className="border-t border-border bg-background px-5 pb-6 pt-2 sm:px-8 lg:hidden" aria-label="Navigation mobile">{nav.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 text-base font-bold">{item.label}<ArrowUpRight className="size-4 text-primary" /></a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-5 flex min-h-12 items-center justify-center bg-primary py-3 text-sm font-bold text-primary-foreground">Parler de mon projet</a></nav>}
    </header>
  );
}

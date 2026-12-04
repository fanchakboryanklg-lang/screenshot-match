import { MessageCircle } from "lucide-react";
import { Logo } from "./Header";
import { coreServices, offers, nav } from "./content";
import { siteConfig, whatsappUrl } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const col = "text-sm text-night-foreground/60 transition hover:text-night-foreground";
  return (
    <footer className="bg-night text-night-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-night-foreground/60">Agence digitale accompagnant les petites entreprises, commerçants et PME d'Afrique francophone : sites web, boutiques, parcours WhatsApp et maintenance.</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-success px-4 py-2.5 text-sm font-semibold text-success-foreground"><MessageCircle className="size-4" />Écrire sur WhatsApp</a>
          </div>
          <div><p className="font-semibold">Liens rapides</p><ul className="mt-4 space-y-2.5">{nav.map((n) => <li key={n.href}><a href={n.href} className={col}>{n.label}</a></li>)}</ul></div>
          <div><p className="font-semibold">Services</p><ul className="mt-4 space-y-2.5">{coreServices.map((s) => <li key={s.id}><a href="#services" className={col}>{s.title}</a></li>)}</ul></div>
          <div><p className="font-semibold">Offres</p><ul className="mt-4 space-y-2.5">{offers.map((o) => <li key={o.name}><a href="#offres" className={col}>{o.name}</a></li>)}</ul>
            {(siteConfig.email || siteConfig.phone) && <div className="mt-6 space-y-1 text-sm text-night-foreground/60">{siteConfig.email && <p>{siteConfig.email}</p>}{siteConfig.phone && <p>{siteConfig.phone}</p>}</div>}
          </div>
        </div>
        <div className="mt-14 border-t border-night-foreground/10 py-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-night-foreground/40">Outils et technologies utilisés</p>
          <ul className="mt-3 flex flex-wrap gap-2">{siteConfig.technologies.map((t) => <li key={t} className="rounded-full border border-night-foreground/15 px-3 py-1 text-xs text-night-foreground/70">{t}</li>)}</ul>
        </div>
        <div className="flex flex-col gap-3 border-t border-night-foreground/10 py-6 text-xs text-night-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legal.companyName}. Tous droits réservés.</p>
          <div className="flex gap-5">
            {siteConfig.legal.legalNoticeUrl && <a href={siteConfig.legal.legalNoticeUrl} className="hover:text-night-foreground">Mentions légales</a>}
            {siteConfig.legal.privacyUrl && <a href={siteConfig.legal.privacyUrl} className="hover:text-night-foreground">Confidentialité</a>}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a href={whatsappUrl("Bonjour Kora Digital, j'aimerais échanger sur un projet.")} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-success text-success-foreground shadow-lift transition hover:scale-105">
      <MessageCircle className="size-6" />
    </a>
  );
}

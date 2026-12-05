import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./Header";
import { coreServices, offers, nav } from "./content";
import { siteConfig, whatsappUrl } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass = "text-sm text-night-foreground/55 transition hover:text-night-foreground";
  return (
    <footer className="border-t border-night-foreground/10 bg-night text-night-foreground">
      <div className="mx-auto max-w-[90rem] px-5 pt-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div><Logo light /><p className="mt-5 max-w-xs text-sm leading-relaxed text-night-foreground/55">Sites web, boutiques simples, parcours WhatsApp et maintenance pour les commerçants, entrepreneurs et PME d'Afrique francophone.</p><a href={whatsappUrl("Bonjour Kora Digital, j'aimerais échanger sur un projet.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-success"><MessageCircle className="size-4" />Écrire sur WhatsApp</a></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.15em]">Navigation</p><ul className="mt-5 space-y-3">{nav.map((item) => <li key={item.href}><a href={item.href} className={linkClass}>{item.label}</a></li>)}</ul></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.15em]">Solutions</p><ul className="mt-5 space-y-3">{coreServices.map((service) => <li key={service.id}><a href={`#service-${service.id}`} className={linkClass}>{service.title}</a></li>)}</ul></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.15em]">Offres</p><ul className="mt-5 space-y-3">{offers.map((offer) => <li key={offer.name}><a href="#offres" className={linkClass}>{offer.name}</a></li>)}</ul>{(siteConfig.email || siteConfig.phone) && <div className="mt-6 space-y-1 text-sm text-night-foreground/55">{siteConfig.email && <p>{siteConfig.email}</p>}{siteConfig.phone && <p>{siteConfig.phone}</p>}</div>}</div>
        </div>
        <div className="mt-12 border-t border-night-foreground/10 py-6"><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-night-foreground/40">Outils et technologies mobilisables selon le projet</p><ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{siteConfig.technologies.map((technology) => <li key={technology} className="text-xs text-night-foreground/55">{technology}</li>)}</ul></div>
        <div className="flex flex-col gap-4 border-t border-night-foreground/10 py-6 text-xs text-night-foreground/45 sm:flex-row sm:items-center sm:justify-between"><p>© {year} {siteConfig.legal.companyName}. Tous droits réservés.</p><div className="flex items-center gap-5">{siteConfig.legal.legalNoticeUrl && <a href={siteConfig.legal.legalNoticeUrl}>Mentions légales</a>}{siteConfig.legal.privacyUrl && <a href={siteConfig.legal.privacyUrl}>Confidentialité</a>}<a href="#accueil" className="inline-flex items-center gap-1.5 text-night-foreground/70">Haut de page <ArrowUp className="size-3.5" /></a></div></div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const sections = [document.getElementById("contact"), document.querySelector("footer")].filter((element): element is HTMLElement => !!element);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setHidden(visible.size > 0);
    }, { threshold: 0.04 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <a href={whatsappUrl("Bonjour Kora Digital, j'aimerais échanger sur un projet.")} target="_blank" rel="noopener noreferrer" aria-label="Discuter sur WhatsApp" aria-hidden={hidden} tabIndex={hidden ? -1 : 0} className={cn("fixed bottom-4 right-4 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-success text-success-foreground shadow-lift transition hover:-translate-y-0.5 sm:bottom-5 sm:right-5 sm:h-12 sm:w-auto sm:px-4", hidden && "pointer-events-none translate-y-20 opacity-0")}><MessageCircle className="size-5" /><span className="hidden text-xs font-bold sm:inline">WhatsApp</span></a>;
}

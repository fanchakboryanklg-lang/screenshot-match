import { useState } from "react";
import { ArrowRight, Check, Info, Search, MessageCircle, ClipboardCheck, ShieldCheck, Compass, FileText, Layers, Plus, Globe, Server, KeyRound, Database, UserCog } from "lucide-react";
import { coreServices, extraServices, offers, steps, faqs } from "./content";
import { Reveal, SectionHead } from "./Reveal";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHead eyebrow="Services prioritaires" title="Des solutions digitales pensées pour votre activité." sub="Des outils simples et professionnels pour présenter vos offres, faciliter les commandes et maintenir votre activité en ligne." />
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {coreServices.map((s, i) => {
          const wa = s.id === "whatsapp";
          return (
            <Reveal key={s.id} delay={i * 80}>
              <article className={cn("group flex h-full flex-col rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8", i === 0 ? "border-night bg-night text-night-foreground" : "border-border bg-card shadow-soft")}>
                <div className="flex items-start justify-between gap-4">
                  <span className={cn("grid size-12 place-items-center rounded-2xl", wa ? "bg-success/15 text-success" : i === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground")}><s.icon className="size-6" /></span>
                  <span className={cn("text-sm font-bold", i === 0 ? "text-night-foreground/40" : "text-muted-foreground/50")}>0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className={cn("mt-2 leading-relaxed", i === 0 ? "text-night-foreground/70" : "text-muted-foreground")}>{s.desc}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2 text-sm"><Check className={cn("mt-0.5 size-4 shrink-0", wa || i === 0 ? "text-success" : "text-primary")} />{it}</li>
                  ))}
                </ul>
                <p className={cn("mt-auto pt-7 text-xs font-semibold uppercase tracking-wider", i === 0 ? "text-night-foreground/50" : "text-muted-foreground")}>{s.position}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Extras() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Services complémentaires" title="Des services complémentaires pour aller plus loin." sub="Chaque prestation est étudiée selon votre situation, avec ses conditions et ses limites indiquées clairement." />
          </div>
          <div className="divide-y divide-border rounded-3xl border border-border">
            {extraServices.map((s, i) => (
              <Reveal key={s.id} delay={i * 50}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-6 transition hover:bg-muted/60 sm:p-7">
                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-background"><s.icon className="size-5 text-primary" /></span>
                  <div className="min-w-0">
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <p className="mt-3 inline-flex items-start gap-1.5 rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground"><Info className="mt-px size-3.5 shrink-0" />{s.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const journey = [
  { icon: Search, title: "Découverte", desc: "Le client consulte le catalogue, découvre les produits ou les services et accède aux informations nécessaires.", visual: ["Catalogue", "Fiche produit", "Informations"] },
  { icon: MessageCircle, title: "Contact ou commande", desc: "Il sélectionne son produit ou service et contacte l'entreprise via WhatsApp grâce à un parcours simplifié.", visual: ["Produit choisi", "Message prérempli", "Envoi WhatsApp"] },
  { icon: ClipboardCheck, title: "Confirmation et organisation", desc: "L'entreprise reçoit la demande, confirme les informations et organise le suivi de la commande.", visual: ["Demande reçue", "Confirmée", "Suivi organisé"] },
];

export function Journey() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHead center eyebrow="Le parcours client" title="De la découverte à la commande, simplement." sub="Voici comment vos clients passent de la consultation à une demande prête à traiter." />
      <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-7 hidden h-px border-t-2 border-dashed border-border lg:block" aria-hidden="true" />
        {journey.map((j, i) => (
          <Reveal key={j.title} delay={i * 120}>
            <div className="relative text-center">
              <span className={cn("relative mx-auto grid size-14 place-items-center rounded-2xl shadow-soft", i === 1 ? "bg-success text-success-foreground" : "bg-night text-night-foreground")}><j.icon className="size-6" /></span>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-primary">Étape {i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{j.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{j.desc}</p>
              <div className="mx-auto mt-6 max-w-xs space-y-2 rounded-2xl border border-border bg-card p-4 text-left shadow-soft">
                {j.visual.map((v, k) => (
                  <div key={v} className="flex items-center gap-2.5 rounded-lg bg-muted/70 px-3 py-2 text-xs font-semibold">
                    <span className={cn("size-2 rounded-full", k === j.visual.length - 1 ? "bg-success" : "bg-primary/60")} />{v}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Offers() {
  return (
    <section id="offres" className="bg-night text-night-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-success">Offres</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Des offres adaptées à votre niveau de développement.</h2>
          <p className="mt-4 text-lg text-night-foreground/65">Le contenu exact de chaque offre (pages, produits, révisions, interventions) est défini dans un devis écrit selon votre besoin réel.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {offers.map((o, i) => (
            <Reveal key={o.name} delay={i * 60} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <article className={cn("flex h-full flex-col rounded-3xl border p-7 transition hover:-translate-y-1", o.featured ? "border-primary bg-primary text-primary-foreground" : "border-night-foreground/10 bg-night-foreground/[0.04] hover:border-night-foreground/25")}>
                <p className={cn("text-xs font-semibold uppercase tracking-wider", o.featured ? "text-primary-foreground/75" : "text-night-foreground/50")}>Pour : {o.target}</p>
                <h3 className="mt-3 text-xl font-bold">{o.name}</h3>
                <p className={cn("mt-2 text-sm", o.featured ? "text-primary-foreground/80" : "text-night-foreground/65")}>{o.desc}</p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {o.items.map((it) => <li key={it} className="flex gap-2"><Check className={cn("mt-0.5 size-4 shrink-0", o.featured ? "text-primary-foreground" : "text-success")} />{it}</li>)}
                </ul>
                <a href="#contact" data-offer={o.name} className={cn("mt-auto inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition", "mt-8", o.featured ? "bg-background text-foreground hover:bg-background/90" : "bg-night-foreground/10 hover:bg-night-foreground/20")}>
                  Demander un devis <ArrowRight className="size-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 flex max-w-3xl gap-2.5 text-sm text-night-foreground/60"><Info className="mt-0.5 size-4 shrink-0" />Le nom de domaine, l'hébergement, les licences, les SMS, les passerelles de paiement et la publicité constituent des dépenses tierces distinctes, sauf inclusion explicite dans le devis.</p>
      </div>
    </section>
  );
}

export function Method() {
  const transparency = [
    { icon: Globe, label: "Propriété du domaine" },
    { icon: Server, label: "Hébergement" },
    { icon: UserCog, label: "Comptes" },
    { icon: Database, label: "Données" },
    { icon: KeyRound, label: "Accès clients" },
  ];
  return (
    <section id="methode" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHead eyebrow="Méthode" title="Une méthode claire, du premier échange à la livraison." />
      <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.n} className="bg-card p-7">
            <Reveal delay={i * 80}>
              <span className="text-4xl font-extrabold text-primary/20">{s.n}</span>
              <h3 className="mt-4 font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mt-8">
        <div className="flex flex-col gap-6 rounded-3xl border border-success/30 bg-success/[0.07] p-7 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 lg:max-w-sm">
            <ShieldCheck className="size-7 shrink-0 text-success" />
            <div>
              <h3 className="font-bold">Notre engagement de transparence</h3>
              <p className="mt-1 text-sm text-muted-foreground">Qui possède quoi, qui paie quoi et comment récupérer vos accès et vos données : tout est écrit avant de commencer.</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 lg:ml-auto">
            {transparency.map((t) => <li key={t.label} className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium"><t.icon className="size-4 text-success" />{t.label}</li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function Why() {
  const items = [
    { icon: Compass, title: "Adapté aux petites entreprises", desc: "Des solutions pensées pour les réalités, les moyens et le rythme des commerçants et PME." },
    { icon: Layers, title: "Un accompagnement technique clair", desc: "Des explications simples, des interlocuteurs identifiés et une formation à vos outils." },
    { icon: FileText, title: "Des prestations cadrées", desc: "Livrables, délais, révisions et exclusions définis par écrit : pas de mauvaise surprise." },
    { icon: ArrowRight, title: "Une approche progressive", desc: "Commencer par l'essentiel, puis évoluer selon vos besoins, sans complexité inutile." },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead center eyebrow="Pourquoi nous" title="Pourquoi choisir Kora Digital ?" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 70}>
              <div className="h-full rounded-3xl bg-background p-7 transition hover:shadow-soft">
                <it.icon className="size-6 text-primary" />
                <h3 className="mt-5 font-bold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
      <SectionHead center eyebrow="FAQ" title="Questions fréquentes" />
      <div className="mt-12 space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className={cn("rounded-2xl border bg-card transition", isOpen ? "border-primary/30 shadow-soft" : "border-border")}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                  {f.q}
                  <Plus className={cn("size-5 shrink-0 text-primary transition-transform", isOpen && "rotate-45")} />
                </button>
              </h3>
              <div id={`faq-${i}`} hidden={!isOpen} className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

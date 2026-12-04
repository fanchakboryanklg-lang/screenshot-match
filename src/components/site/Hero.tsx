import { ArrowRight, Check, MessageCircle, Package, Bell, LayoutGrid, Star } from "lucide-react";

const products = [
  { name: "Panier tressé", cat: "Artisanat", tone: "bg-accent" },
  { name: "Pack épices", cat: "Épicerie", tone: "bg-success/15" },
  { name: "Wax premium", cat: "Textile", tone: "bg-secondary" },
  { name: "Savon karité", cat: "Beauté", tone: "bg-accent" },
];

function Phone() {
  return (
    <div className="relative mx-auto w-[260px] rounded-[2.6rem] bg-night p-2.5 shadow-lift sm:w-[290px]">
      <div className="absolute left-1/2 top-3.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-night" />
      <div className="overflow-hidden rounded-[2.1rem] bg-background">
        <div className="flex items-center justify-between px-5 pb-2 pt-9">
          <div>
            <p className="text-[10px] font-medium text-muted-foreground">Bienvenue chez</p>
            <p className="text-sm font-extrabold">Maison Sahel</p>
          </div>
          <span className="grid size-8 place-items-center rounded-full bg-card shadow-soft"><LayoutGrid className="size-4" /></span>
        </div>
        <div className="mx-4 flex gap-1.5 text-[10px] font-semibold">
          {["Tout", "Artisanat", "Épicerie"].map((c, i) => (
            <span key={c} className={i === 0 ? "rounded-full bg-night px-2.5 py-1 text-night-foreground" : "rounded-full bg-card px-2.5 py-1 text-muted-foreground shadow-soft"}>{c}</span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5 p-4">
          {products.map((p, i) => (
            <div key={p.name} className="rounded-2xl bg-card p-2 shadow-soft">
              <div className={`grid h-16 place-items-center rounded-xl ${p.tone}`}><Package className="size-6 text-primary/70" /></div>
              <p className="mt-2 truncate text-[11px] font-bold">{p.name}</p>
              <div className="flex items-center justify-between">
                <p className="text-[9px] text-muted-foreground">{p.cat}</p>
                {i === 0 && <span className="flex items-center gap-0.5 text-[9px] font-semibold"><Star className="size-2.5 fill-current text-primary" />Fiche</span>}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-4 mb-5 flex items-center justify-center gap-2 rounded-2xl bg-success py-3 text-xs font-bold text-success-foreground">
          <MessageCircle className="size-4" /> Commander sur WhatsApp
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-soft">
            <span className="size-1.5 rounded-full bg-success" /> Agence Digitale • Sites Web, Parcours WhatsApp & Maintenance
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]">
            Présentez vos offres en ligne, <span className="text-primary">organisez vos demandes</span> et gardez vos outils opérationnels.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Nous accompagnons les petites entreprises, commerçants et PME avec des sites vitrines, boutiques simples, parcours WhatsApp Business et une maintenance structurée.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#services" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-night px-6 py-3.5 font-semibold text-night-foreground transition hover:-translate-y-0.5 hover:shadow-lift">
              Découvrir nos services <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift">Demander un devis</a>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Devis écrit et détaillé", "Accès et propriété clarifiés", "Afrique francophone & CEMAC"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="size-4 text-success" />{t}</li>
            ))}
          </ul>
        </div>

        <div className="relative py-6">
          <div className="absolute inset-x-6 top-10 bottom-0 rounded-[3rem] bg-accent" aria-hidden="true" />
          <div className="relative animate-float"><Phone /></div>
          <div className="animate-float-slow absolute -left-2 top-40 hidden w-52 rounded-2xl border border-border bg-card p-3 shadow-lift sm:block">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-success/15 text-success"><MessageCircle className="size-4" /></span>
              <div className="min-w-0"><p className="text-xs font-bold">Nouvelle demande</p><p className="truncate text-[11px] text-muted-foreground">« Bonjour, je souhaite le pack épices »</p></div>
            </div>
          </div>
          <div className="animate-float absolute bottom-20 right-0 hidden w-48 rounded-2xl border border-border bg-card p-3 shadow-lift sm:block">
            <p className="text-[11px] font-semibold text-muted-foreground">Suivi des commandes</p>
            {[["Reçue", "bg-primary"], ["Confirmée", "bg-success"], ["En préparation", "bg-muted-foreground/40"]].map(([l, c]) => (
              <div key={l} className="mt-2 flex items-center gap-2 text-xs font-semibold"><span className={`size-2 rounded-full ${c}`} />{l}</div>
            ))}
          </div>
          <div className="absolute -bottom-2 left-6 hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold shadow-soft sm:flex">
            <Bell className="size-3.5 text-primary" /> Sauvegarde effectuée
          </div>
        </div>
      </div>
    </section>
  );
}

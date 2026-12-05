import { ArrowRight, Check, MessageCircle, Package, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import heroPhoto from "@/assets/hero-commercante.webp.asset.json";
import portraitPhoto from "@/assets/entrepreneuse-portrait.webp.asset.json";
import productsPhoto from "@/assets/catalogue-produits.webp.asset.json";
import boutiquePhoto from "@/assets/boutique-mode.webp.asset.json";
import whatsappPhoto from "@/assets/commande-mobile.webp.asset.json";
import maintenancePhoto from "@/assets/assistance-site.webp.asset.json";
import studioPhoto from "@/assets/equipe-technique.webp.asset.json";

export const photos = {
  hero: heroPhoto.url,
  portrait: portraitPhoto.url,
  products: productsPhoto.url,
  boutique: boutiquePhoto.url,
  whatsapp: whatsappPhoto.url,
  maintenance: maintenancePhoto.url,
  studio: studioPhoto.url,
};

export function Photo({ src, alt, className, eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" className={cn("h-full w-full object-cover", className)} />;
}

export function BrowserMockup({ className, eager = false, boutique = false }: { className?: string; eager?: boolean; boutique?: boolean }) {
  return (
    <div className={cn("overflow-hidden border border-night/15 bg-card text-card-foreground shadow-editorial", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-border px-3 sm:h-10 sm:px-4">
        <span className="size-1.5 rounded-full bg-muted-foreground/30" /><span className="size-1.5 rounded-full bg-muted-foreground/30" /><span className="size-1.5 rounded-full bg-muted-foreground/30" />
        <span className="mx-auto rounded-sm bg-muted px-3 py-1 text-[7px] text-muted-foreground sm:text-[9px]">Démonstration — {boutique ? "maisonsahel.example" : "ateliernuna.example"}</span>
      </div>
      <div className="flex items-center justify-between border-b border-border px-3 py-2.5 sm:px-6 sm:py-4">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] sm:text-xs">{boutique ? "Maison Sahel" : "Atelier Nuna"}</p>
        <div className="hidden items-center gap-4 text-[8px] font-semibold text-muted-foreground sm:flex"><span>Collection</span><span>À propos</span><span className="bg-night px-2.5 py-1.5 text-night-foreground">Nous contacter</span></div>
      </div>
      <div className="grid grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center p-3 sm:p-7">
          <p className="text-[6px] font-bold uppercase tracking-[0.18em] text-primary sm:text-[9px]">{boutique ? "Catalogue en ligne" : "Création & artisanat"}</p>
          <p className="mt-1.5 text-[11px] font-extrabold leading-[1.12] tracking-tight sm:mt-3 sm:text-2xl">{boutique ? "Des produits à découvrir, simplement." : "Le savoir-faire local, présenté avec soin."}</p>
          <p className="mt-2 hidden max-w-[15rem] text-[9px] leading-relaxed text-muted-foreground sm:block">Une présence digitale claire pour découvrir l'activité et faciliter la prise de contact.</p>
          <span className="mt-2 inline-flex w-fit items-center gap-1 bg-primary px-2 py-1 text-[6px] font-bold text-primary-foreground sm:mt-5 sm:px-3 sm:py-2 sm:text-[9px]">Découvrir <ArrowRight className="size-2 sm:size-3" /></span>
        </div>
        <div className="aspect-[4/3] overflow-hidden sm:aspect-auto">
          <Photo src={boutique ? photos.boutique : photos.hero} alt={boutique ? "Intérieur d'une boutique de vêtements" : "Commerçante dans son étal de marché"} eager={eager} className={boutique ? "object-center" : "object-[62%_center]"} />
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-border">
        {["Sélection", "Présentation", "Contact"].map((item, i) => <div key={item} className="border-r border-border px-2 py-2 last:border-r-0 sm:px-4 sm:py-3"><p className="text-[6px] text-muted-foreground sm:text-[8px]">0{i + 1}</p><p className="text-[7px] font-bold sm:text-[10px]">{item}</p></div>)}
      </div>
    </div>
  );
}

export function ShopPhone({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <div className={cn("rounded-[1.8rem] border-[5px] border-night bg-card p-1.5 text-card-foreground shadow-editorial", className)}>
      <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-night/20" />
      <div className="flex items-center justify-between px-1.5 py-2"><div><p className="text-[7px] text-muted-foreground">Catalogue</p><p className="text-[10px] font-extrabold">Maison Sahel</p></div><Package className="size-3.5 text-primary" /></div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Photo src={photos.products} alt="Étal de fruits et légumes" eager={eager} /><span className="absolute bottom-1.5 left-1.5 bg-card px-1.5 py-1 text-[6px] font-bold">Projet conceptuel</span></div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {["Panier tressé", "Pack épices", "Savon karité", "Wax premium"].map((p, i) => <div key={p} className="rounded-md bg-muted p-1.5"><div className={cn("grid h-8 place-items-center rounded-sm", i % 2 ? "bg-accent" : "bg-secondary")}><Package className="size-3 text-primary/70" /></div><p className="mt-1 truncate text-[6px] font-bold">{p}</p><p className="text-[5px] text-muted-foreground">Voir le produit</p></div>)}
      </div>
      <div className="mt-2 flex items-center justify-center gap-1 rounded-md bg-success py-2 text-[7px] font-bold text-success-foreground"><MessageCircle className="size-2.5" /> Commander sur WhatsApp</div>
    </div>
  );
}

export function WhatsAppFlow({ className }: { className?: string }) {
  const steps = ["Catalogue", "Produit", "Demande", "Commande"];
  return (
    <div className={cn("bg-night p-4 text-night-foreground sm:p-6", className)}>
      <div className="flex items-center justify-between border-b border-night-foreground/15 pb-3"><p className="text-[10px] font-bold uppercase tracking-[0.16em]">Parcours de commande</p><span className="text-[8px] text-night-foreground/50">Exemple d'interface</span></div>
      <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-3">
        {steps.map((step, i) => <div key={step} className="relative border border-night-foreground/15 p-2 sm:p-3"><span className="text-[8px] text-success">0{i + 1}</span><p className="mt-2 text-[8px] font-bold sm:text-xs">{step}</p>{i < 3 && <ArrowRight className="absolute -right-2 top-1/2 z-10 size-3 -translate-y-1/2 bg-night text-success sm:-right-2.5 sm:size-4" />}</div>)}
      </div>
      <div className="mt-4 grid grid-cols-[5rem_minmax(0,1fr)] gap-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
        <div className="aspect-square overflow-hidden"><Photo src={photos.products} alt="Produits frais présentés dans un catalogue" /></div>
        <div className="flex flex-col justify-center"><div className="ml-auto max-w-[15rem] rounded-lg rounded-br-none bg-success p-2.5 text-[8px] leading-relaxed text-success-foreground sm:p-3 sm:text-[11px]">Bonjour, je souhaite commander le pack épices. Pouvez-vous me confirmer la disponibilité ?</div><p className="mt-2 text-right text-[7px] text-night-foreground/50 sm:text-[9px]">Message prérempli, prêt à vérifier</p></div>
      </div>
    </div>
  );
}

export function MaintenanceVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-night", className)}>
      <div className="aspect-[16/9] opacity-75"><Photo src={photos.studio} alt="Professionnels vérifiant le fonctionnement d'un site sur ordinateur" /></div>
      <div className="absolute inset-x-3 bottom-3 border border-night-foreground/15 bg-night p-3 text-night-foreground sm:inset-x-6 sm:bottom-6 sm:p-5">
        <div className="flex items-center gap-2 border-b border-night-foreground/15 pb-2"><ShieldCheck className="size-4 text-success" /><p className="text-[10px] font-bold sm:text-xs">Suivi technique encadré</p><span className="ml-auto text-[7px] text-night-foreground/50">Exemple</span></div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {["Sauvegardes selon le plan", "Mises à jour vérifiées", "Assistance contractuelle"].map((item) => <p key={item} className="flex items-center gap-1.5 text-[8px] text-night-foreground/75 sm:text-[10px]"><Check className="size-3 shrink-0 text-success" />{item}</p>)}
        </div>
      </div>
    </div>
  );
}

export function ServiceVisual({ id }: { id: string }) {
  if (id === "vitrine") return <BrowserMockup />;
  if (id === "boutique") return <div className="grid grid-cols-[minmax(0,1fr)_38%] items-end gap-3 bg-secondary p-4 sm:p-8"><BrowserMockup boutique /><ShopPhone className="-mb-8 sm:-mb-12" /></div>;
  if (id === "whatsapp") return <WhatsAppFlow className="border border-night-foreground/15" />;
  return <MaintenanceVisual />;
}

const portfolio = [
  { title: "Site vitrine éditorial", type: "Présence professionnelle", kind: "site" },
  { title: "Boutique & catalogue mobile", type: "Commerce en ligne", kind: "shop" },
  { title: "Parcours de commande WhatsApp", type: "Organisation des demandes", kind: "whatsapp" },
  { title: "Présentation de collection", type: "Catalogue commercial", kind: "product" },
  { title: "Catalogue de produits frais", type: "Fiches & découverte", kind: "catalog" },
  { title: "Interface de suivi technique", type: "Maintenance", kind: "maintenance" },
] as const;

function PortfolioVisual({ kind }: { kind: typeof portfolio[number]["kind"] }) {
  if (kind === "site") return <BrowserMockup />;
  if (kind === "shop") return <div className="grid min-h-[19rem] place-items-center bg-secondary p-5"><ShopPhone className="w-44" /></div>;
  if (kind === "whatsapp") return <WhatsAppFlow />;
  if (kind === "product") return <div className="relative aspect-[4/3]"><Photo src={photos.boutique} alt="Collection de vêtements en boutique" /><div className="absolute bottom-4 left-4 bg-card p-3 text-card-foreground"><p className="text-[8px] uppercase tracking-widest text-primary">Collection</p><p className="mt-1 text-sm font-extrabold">Le produit au centre.</p></div></div>;
  if (kind === "catalog") return <div className="grid aspect-[4/3] grid-cols-2 bg-card"><Photo src={photos.products} alt="Présentation de fruits et légumes" /><div className="flex flex-col justify-center p-4"><p className="text-[9px] uppercase tracking-widest text-primary">Catalogue</p><p className="mt-2 text-lg font-extrabold leading-tight">Des offres lisibles.</p><p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">Produits, informations et prise de contact réunis dans un même parcours.</p></div></div>;
  return <MaintenanceVisual className="flex min-h-[19rem] items-center" />;
}

export function PortfolioGrid() {
  return (
    <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
      {portfolio.map((item, i) => (
        <article key={item.title} className={cn("min-w-0", i === 0 && "md:col-span-2")}>
          <PortfolioVisual kind={item.kind} />
          <div className="mt-4 flex items-start justify-between gap-4 border-t border-border pt-4">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">{item.type}</p><h3 className="mt-1 text-lg font-extrabold tracking-tight">{item.title}</h3></div>
            <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Projet conceptuel</span>
          </div>
        </article>
      ))}
    </div>
  );
}

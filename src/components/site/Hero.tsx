import type { CSSProperties, ReactNode } from "react";
import { ArrowDownRight, ArrowRight, BadgeCheck, LayoutGrid, MessageCircle } from "lucide-react";
import { BrowserMockup, ShopPhone } from "./Visuals";
import { coreServices } from "./content";

const lineOne = ["Vos", "clients", "vous", "cherchent", "déjà."];
const lineTwo = ["Que", "trouvent-ils", "en", "vous", "découvrant\u00a0?"];

function Words({ words, offset, className }: { words: string[]; offset: number; className?: string }) {
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={word + i}>
          <span className="animate-word" style={{ animationDelay: `${(offset + i) * 70}ms` }}>{word}</span>{" "}
        </span>
      ))}
    </span>
  );
}

function Sticker({ children, style, className }: { children: ReactNode; style: CSSProperties; className: string }) {
  return (
    <div className={`animate-assemble absolute z-20 flex items-center gap-2 border border-night/10 bg-card px-3 py-2 text-[11px] font-bold text-card-foreground shadow-lift sm:text-xs ${className}`} style={style}>
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-night text-night-foreground">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.07] invert [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-primary/10 lg:block" />
      <div className="relative mx-auto max-w-[90rem] px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="relative z-10">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-night-foreground/70 sm:text-xs">
              <span className="h-px w-8 bg-success" /> Agence digitale · Afrique francophone
            </div>
            <h1 className="mt-6 text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-balance min-[390px]:text-[2.65rem] sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]">
              <Words words={lineOne} offset={0} className="block" />
              <Words words={lineTwo} offset={lineOne.length + 1} className="block text-primary brightness-125" />
            </h1>
            <span aria-hidden="true" className="animate-word mt-6 block h-1 w-20 bg-success" style={{ animationDelay: "900ms" }} />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-night-foreground/75 sm:text-lg">
              Nous concevons des sites vitrines, des boutiques simples et des parcours WhatsApp pour que les commerçants, entrepreneurs et PME présentent clairement leurs offres et soient contactés plus facilement.
            </p>
            <div className="mt-8 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <a href="#contact" className="group inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lift transition hover:bg-primary/90 sm:px-6">
                Discuter de mon projet <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#problemes" className="inline-flex min-h-12 items-center justify-center gap-3 border border-night-foreground/30 px-5 py-3.5 text-sm font-bold transition hover:border-success hover:text-success sm:px-6">
                Identifier mon besoin <ArrowDownRight className="size-4" />
              </a>
            </div>
            <p className="mt-7 flex items-center gap-2.5 text-sm text-night-foreground/70">
              <span className="relative flex size-2.5 shrink-0"><span className="absolute inset-0 rounded-full bg-success motion-safe:animate-ping" /><span className="relative size-2.5 rounded-full bg-success" /></span>
              <span><strong className="font-extrabold text-night-foreground">Plus d&apos;une centaine d&apos;entreprises</strong> déjà accompagnées.</span>
            </p>
          </div>

          <div className="relative min-w-0 pb-14 sm:pb-16 lg:pb-12 lg:pl-6">
            <p className="sr-only">Illustration : un site vitrine et un catalogue mobile conçus en démonstration, avec un message de commande WhatsApp prérempli.</p>
            <div aria-hidden="true">
              <div className="absolute -right-6 -top-6 hidden size-36 bg-primary lg:block" />
              <div className="absolute -bottom-2 -left-4 hidden size-16 bg-success lg:block" />
              <div className="animate-float relative">
                <BrowserMockup eager />
              </div>
              <div className="animate-assemble absolute -bottom-6 right-2 z-10 w-[5.25rem] min-[420px]:w-24 sm:-bottom-4 sm:-left-4 sm:right-auto sm:w-32 lg:-left-8 lg:w-36" style={{ animationDelay: "650ms", "--ar": "12deg", "--rf": "-3deg" } as CSSProperties}>
                <div className="animate-float-late"><ShopPhone eager /></div>
              </div>
              <Sticker className="-top-4 left-3 sm:left-8" style={{ animationDelay: "900ms", "--ar": "-14deg", "--rf": "-4deg" } as CSSProperties}>
                <BadgeCheck className="size-4 text-primary" /> Image professionnelle
              </Sticker>
              <Sticker className="right-3 top-[38%] hidden sm:flex lg:-right-4" style={{ animationDelay: "1100ms", "--ar": "10deg", "--rf": "3deg" } as CSSProperties}>
                <LayoutGrid className="size-4 text-primary" /> Catalogue structuré
              </Sticker>
              <Sticker className="bottom-0 left-0 max-w-[13rem] border-l-2 border-l-success sm:bottom-2 sm:left-auto sm:right-4" style={{ animationDelay: "1300ms", "--ar": "-8deg", "--rf": "1deg" } as CSSProperties}>
                <MessageCircle className="size-4 shrink-0 text-success" />
                <span className="leading-snug">Demande prête à traiter<span className="block text-[10px] font-medium text-muted-foreground">Produit choisi, message prérempli</span></span>
              </Sticker>
            </div>
          </div>
        </div>

        <nav aria-label="Nos expertises" className="mt-6 border-t border-night-foreground/15 pt-5 lg:mt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-night-foreground/60">Nos expertises</p>
          <ul className="mt-3 grid grid-cols-2 gap-px overflow-hidden border border-night-foreground/15 bg-night-foreground/15 lg:grid-cols-4">
            {coreServices.map((service) => (
              <li key={service.id}>
                <a href={`#service-${service.id}`} className="group flex h-full min-h-14 items-center gap-3 bg-night px-3 py-3 text-xs font-bold transition hover:bg-night-foreground/10 sm:px-4 sm:text-sm">
                  <service.icon className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1 leading-snug">{service.title.replace("Création de ", "").replace(" & parcours de commande", "")}</span>
                  <ArrowRight className="hidden size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1 sm:block" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

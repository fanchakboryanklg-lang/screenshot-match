import { ArrowDownRight, ArrowRight, Check, MessageCircle } from "lucide-react";
import { BrowserMockup, ShopPhone } from "./Visuals";

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden border-b border-border">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-9 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          <div className="relative z-10">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
              <span className="h-px w-8 bg-primary" /> Agence digitale · Afrique francophone
            </div>
            <h1 className="mt-6 max-w-[12ch] text-[2.45rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-balance min-[390px]:text-[2.8rem] sm:text-6xl lg:text-[3.7rem] xl:text-[4.25rem]">
              Votre activité mérite une <span className="text-primary">présence digitale</span> à la hauteur de vos ambitions.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Nous aidons les commerçants, entrepreneurs et PME à présenter leurs offres en ligne, recevoir des commandes et simplifier leur organisation digitale.
            </p>
            <div className="mt-8 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <a href="#contact" className="group inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 sm:px-6">Parler de mon projet <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></a>
              <a href="#services" className="inline-flex min-h-12 items-center justify-center gap-3 border border-night/25 bg-background px-5 py-3.5 text-sm font-bold transition hover:border-primary hover:text-primary sm:px-6">Découvrir nos solutions <ArrowDownRight className="size-4" /></a>
            </div>
            <ul className="mt-9 hidden gap-3 border-t border-border pt-5 text-xs text-muted-foreground min-[420px]:grid-cols-3 sm:grid sm:text-sm">
              {["Devis écrit et détaillé", "Accès et propriété clarifiés", "Maintenance encadrée"].map((item) => <li key={item} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-primary" />{item}</li>)}
            </ul>
          </div>

          <div className="relative min-w-0 lg:pb-10 lg:pl-5">
            <div className="absolute -right-8 -top-8 hidden h-36 w-36 bg-primary lg:block" aria-hidden="true" />
            <BrowserMockup eager className="relative" />
            <ShopPhone eager className="absolute -bottom-12 -left-5 hidden w-44 sm:block lg:-left-8 lg:w-48" />
            <div className="mt-4 flex items-center gap-3 border-l-2 border-success bg-card py-3 pl-3 pr-4 shadow-soft sm:absolute sm:-bottom-8 sm:right-3 sm:mt-0 sm:max-w-[17rem] sm:border sm:border-border sm:border-l-2 sm:border-l-success">
              <MessageCircle className="size-5 shrink-0 text-success" />
              <div><p className="text-[10px] font-bold sm:text-xs">Une demande prête à traiter</p><p className="mt-0.5 text-[9px] leading-relaxed text-muted-foreground sm:text-[10px]">Produit choisi, message prérempli et échange simplifié.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

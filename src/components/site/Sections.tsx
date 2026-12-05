import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Info, MessageCircle, Plus } from "lucide-react";
import { coreServices, extraServices, domains, offers, steps, faqs, situations, audiences, serviceCta, transparency } from "./content";
import { Reveal, SectionHead } from "./Reveal";
import { cn } from "@/lib/utils";
import { Photo, PortfolioGrid, ServiceVisual, photos } from "./Visuals";
import { whatsappUrl } from "@/config/site";

const tilt = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export function Problems() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = situations[active]!;
  const service = coreServices.find((s) => s.id === current.serviceId)!;

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (i + delta + situations.length) % situations.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="problemes" className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <SectionHead eyebrow="Partir de votre réalité" title="Reconnaissez-vous cette situation ?" sub="Chaque activité a ses habitudes. Choisissez celle qui vous ressemble le plus : nous vous montrons ce qu'une expérience mieux structurée peut changer." />
        <Reveal className="lg:ml-auto lg:max-w-md">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Nous accompagnons</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {audiences.map((a) => <li key={a} className="border border-border bg-card px-3 py-1.5 text-xs font-semibold">{a}</li>)}
          </ul>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div role="tablist" aria-label="Situations fréquentes" aria-orientation="vertical" className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-night/20 lg:px-0">
          {situations.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.label}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`situation-tab-${i}`}
                aria-selected={selected}
                aria-controls="situation-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "group shrink-0 snap-start border px-4 py-3 text-left text-sm font-bold transition-colors lg:grid lg:grid-cols-[2rem_minmax(0,1fr)_auto] lg:items-center lg:gap-3 lg:border-x-0 lg:border-t-0 lg:px-0 lg:py-5",
                  selected ? "border-night bg-night text-night-foreground lg:border-b-primary lg:bg-transparent lg:text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground lg:bg-transparent",
                )}
              >
                <span className={cn("hidden text-xs lg:block", selected ? "text-primary" : "text-muted-foreground")}>0{i + 1}</span>
                <span className="block">
                  <span className="lg:text-[10px] lg:uppercase lg:tracking-[0.14em] lg:text-muted-foreground">{s.label}</span>
                  <span className={cn("mt-1 hidden text-base font-extrabold leading-snug lg:block", selected ? "text-foreground" : "text-foreground/60 group-hover:text-foreground")}>{s.question}</span>
                </span>
                <ArrowRight className={cn("hidden size-4 transition-transform lg:block", selected ? "translate-x-0 text-primary" : "-translate-x-1 opacity-0")} />
              </button>
            );
          })}
        </div>

        <div id="situation-panel" role="tabpanel" aria-labelledby={`situation-tab-${active}`} key={active} className="min-w-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-balance sm:text-3xl">{current.question}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{current.explanation}</p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col bg-muted p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Aujourd&apos;hui, souvent</p>
              <ul className="mt-5 flex flex-1 flex-col items-start gap-2.5">
                {current.before.map((item, i) => (
                  <li key={item} className={cn("rounded-xl rounded-bl-none border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-soft", tilt[i % tilt.length], i % 2 === 1 && "self-end")}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col overflow-hidden bg-night text-night-foreground">
              <div className="aspect-[16/8] overflow-hidden"><Photo src={photos[current.photo]} alt="" className="opacity-90" /></div>
              <div className="p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-success">Avec une expérience structurée</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {current.after.map((item) => <li key={item} className="flex items-start gap-2 text-sm font-semibold"><Check className="mt-0.5 size-4 shrink-0 text-success" />{item}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-5 border-t border-border pt-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Solution : {service.title}</p>
              <p className="mt-2 text-sm font-semibold">{current.benefit}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
              <a href="#contact" data-service={service.title} className="inline-flex min-h-11 items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">{current.cta} <ArrowRight className="size-4" /></a>
              <a href={`#service-${service.id}`} className="inline-flex items-center justify-center gap-1.5 text-sm font-bold">Voir la solution <ArrowUpRight className="size-4 text-primary" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="border-y border-border bg-card">
      <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHead eyebrow="Nos solutions" title="Le bon outil pour chaque besoin." sub="Chaque projet part de votre activité : ce que vous vendez, la manière dont vos clients vous contactent et ce qui doit devenir plus simple." />
      </div>
      <div>
        {coreServices.map((service, i) => {
          const dark = service.id === "whatsapp";
          return (
            <article id={`service-${service.id}`} key={service.id} className={cn("scroll-mt-24 border-t border-border", dark ? "border-night-foreground/15 bg-night text-night-foreground" : i % 2 ? "bg-background" : "bg-card")}>
              <div className="mx-auto grid max-w-[90rem] gap-9 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
                <Reveal className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}><ServiceVisual id={service.id} /></Reveal>
                <div className={cn("min-w-0", i % 2 === 1 && "lg:order-1")}>
                  <Reveal delay={80}>
                    <p className={cn("text-xs font-bold uppercase tracking-[0.18em]", dark ? "text-success" : "text-primary")}>0{i + 1} — Service prioritaire</p>
                    <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] sm:text-4xl">{service.title}</h3>
                    <p className={cn("mt-5 border-l-2 pl-4 text-sm font-semibold leading-relaxed", dark ? "border-success text-night-foreground/80" : "border-primary text-foreground/80")}>{service.problem}</p>
                    <p className={cn("mt-5 leading-relaxed", dark ? "text-night-foreground/65" : "text-muted-foreground")}>{service.desc}</p>
                    <ul className="mt-7 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                      {service.benefits.map((benefit) => <li key={benefit} className={cn("flex items-start gap-2 border-t pt-3 text-sm font-semibold", dark ? "border-night-foreground/15" : "border-border")}><Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-success" : "text-primary")} />{benefit}</li>)}
                    </ul>
                    <details className={cn("group mt-7 border-y py-4", dark ? "border-night-foreground/15" : "border-border")}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">Voir les prestations incluses <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" /></summary>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">{service.items.map((item) => <li key={item} className={cn("text-xs leading-relaxed", dark ? "text-night-foreground/65" : "text-muted-foreground")}>— {item}</li>)}</ul>
                    </details>
                    <p className={cn("mt-5 text-xs", dark ? "text-night-foreground/50" : "text-muted-foreground")}>Pour : {service.position}</p>
                    <div className="mt-7 flex flex-col gap-4 min-[420px]:flex-row min-[420px]:items-center">
                      <a href={whatsappUrl(`Bonjour Kora Digital, je souhaite échanger au sujet de : ${service.title}. Voici mon besoin : `)} target="_blank" rel="noopener noreferrer" className={cn("inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-sm font-bold", dark ? "bg-success text-success-foreground" : "bg-night text-night-foreground")}><MessageCircle className="size-4" /> {serviceCta[service.id] ?? "Discuter de mon projet"}</a>
                      <a href="#contact" data-service={service.title} className={cn("inline-flex items-center justify-center gap-2 text-sm font-bold", dark ? "text-night-foreground" : "text-primary")}>Demander un devis <ArrowUpRight className="size-4" /></a>
                    </div>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Domains() {
  return (
    <section id="domaines" className="mx-auto max-w-[90rem] scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <SectionHead eyebrow="Nos domaines d'intervention" title="Dix expertises, une même exigence." />
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:ml-auto">De la première présence en ligne à l&apos;entretien de vos outils, chaque domaine est mobilisé selon votre besoin réel, jamais par défaut.</p>
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {domains.map((domain, i) => (
          <li key={domain.title}>
            <Reveal delay={(i % 5) * 50} className="group flex h-full items-start gap-4 bg-card p-5 transition-colors hover:bg-night hover:text-night-foreground sm:flex-col sm:gap-6 sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <domain.icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-muted-foreground group-hover:text-night-foreground/50">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-base font-extrabold leading-snug tracking-tight">{domain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground group-hover:text-night-foreground/65">{domain.desc}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-6 flex flex-col gap-6 bg-night p-6 text-night-foreground sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-success">Besoin spécifique</p>
          <p className="mt-3 text-base leading-relaxed text-night-foreground/85 sm:text-lg">Vous avez un besoin numérique particulier ? Nous étudions également les demandes spécifiques et les solutions sur mesure, selon leur faisabilité, les outils disponibles et les objectifs de votre projet.</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 min-[420px]:flex-row">
          <a href="#contact" data-service="Besoin spécifique / solution sur mesure" className="inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">Décrire mon besoin <ArrowRight className="size-4" /></a>
          <a href={whatsappUrl("Bonjour Kora Digital, j'ai un besoin numérique spécifique : ")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 border border-night-foreground/25 px-6 py-3 text-sm font-bold transition hover:border-success hover:text-success"><MessageCircle className="size-4" /> WhatsApp</a>
        </div>
      </Reveal>
    </section>
  );
}

export function Portfolio() {
  return (
    <section id="realisations" className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-7 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <SectionHead eyebrow="Démonstrations visuelles" title="Voir concrètement ce que nous pouvons construire." />
        <div className="lg:mb-1">
          <p className="text-2xl font-extrabold leading-tight tracking-tight">Plus d&apos;une centaine d&apos;entreprises accompagnées.</p>
          <p className="mt-3 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">Les visuels ci-dessous sont des projets conceptuels créés pour illustrer nos approches. Ils ne sont pas présentés comme des réalisations clients et n&apos;affichent aucun résultat commercial.</p>
        </div>
      </div>
      <PortfolioGrid />
    </section>
  );
}

export function Extras() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:py-24">
        <div className="lg:sticky lg:top-28 lg:self-start"><SectionHead eyebrow="Services complémentaires" title="Faire évoluer votre présence, sans dispersion." sub="Ces prestations complètent nos services prioritaires. Elles sont proposées après étude de votre situation, avec leurs conditions et limites indiquées clairement." /></div>
        <div className="border-t border-night/20">
          {extraServices.map((service) => (
            <details key={service.id} className="group border-b border-border py-5">
              <summary className="grid cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3">
                <service.icon className="size-5 text-primary" />
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-extrabold sm:text-lg">{service.title}<span className="border border-border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Sur qualification</span></h3>
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <div className="pl-8 pr-6 pt-4"><p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p><p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-3.5 shrink-0 text-primary" />{service.note}</p><a href="#contact" data-service={service.title} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">Échanger sur ce besoin <ArrowUpRight className="size-4" /></a></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offers() {
  return (
    <section id="offres" className="bg-night text-night-foreground">
      <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-success">Offres</p><h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">Un point de départ, adapté à votre réalité.</h2></div>
          <p className="max-w-xl text-sm leading-relaxed text-night-foreground/65 lg:ml-auto">Le contenu exact de chaque offre — pages, produits, révisions et interventions — est défini dans un devis écrit selon votre besoin réel. Aucun prix standard ne remplace cette analyse.</p>
        </Reveal>
        <div className="mt-12 border-t border-night-foreground/20">
          {offers.map((offer, i) => (
            <Reveal key={offer.name} delay={i * 40}>
              <article className={cn("grid gap-5 border-b py-7 lg:grid-cols-[3rem_0.9fr_1.1fr_auto] lg:items-center lg:gap-8", offer.featured ? "border-primary" : "border-night-foreground/15")}>
                <span className={cn("text-xs font-bold", offer.featured ? "text-success" : "text-night-foreground/40")}>0{i + 1}</span>
                <div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-night-foreground/45">Pour : {offer.target}</p><h3 className="mt-2 text-xl font-extrabold tracking-tight">{offer.name}</h3><p className="mt-2 text-sm text-night-foreground/60">{offer.desc}</p></div>
                <div>
                  <p className="text-sm font-semibold text-night-foreground/85">{offer.benefits}</p>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-night-foreground/45">Livrables</p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-night-foreground/75">{offer.items.map((item) => <li key={item} className="flex items-center gap-1.5"><span className="size-1 bg-success" />{item}</li>)}</ul>
                </div>
                <a href="#contact" data-offer={offer.name} className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-night-foreground">Demander un devis <ArrowUpRight className="size-4 text-success transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex max-w-4xl gap-2.5 text-xs leading-relaxed text-night-foreground/50"><Info className="mt-0.5 size-4 shrink-0" />Nom de domaine, hébergement, licences, SMS, passerelles de paiement et publicité sont des dépenses tierces distinctes, sauf inclusion explicite dans le devis.</p>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="methode" className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
      <SectionHead eyebrow="Méthode & accompagnement" title="Votre projet, simplement et efficacement." sub="Un déroulé lisible, des validations utiles et des responsabilités définies avant de commencer." />
      <ol className="mt-12 border-t border-night/20 lg:grid lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.n} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-border py-6 lg:block lg:border-b-0 lg:border-r lg:px-5 lg:py-8 lg:first:pl-0 lg:last:border-r-0">
            <span className="text-xs font-bold text-primary">{step.n}</span>
            <div><h3 className="text-base font-extrabold leading-snug lg:mt-8">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p></div>
            {i < steps.length - 1 && <span className="absolute -bottom-px left-0 h-px w-10 bg-primary lg:-right-px lg:bottom-auto lg:left-auto lg:top-0 lg:h-10 lg:w-px" />}
          </li>
        ))}
      </ol>
      <Reveal className="mt-14 grid gap-8 bg-secondary p-6 sm:p-8 lg:grid-cols-[0.7fr_1.3fr] lg:p-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Transparence</p>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-balance">Ce qui est clarifié avant de commencer.</h3>
        </div>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {transparency.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed"><strong className="font-extrabold">{item.title}.</strong> <span className="text-muted-foreground">{item.text}</span></p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function Why() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative min-h-[24rem] overflow-hidden lg:min-h-full"><Photo src={photos.portrait} alt="Entrepreneuse africaine dans un portrait professionnel" className="object-[center_25%]" /><p className="absolute bottom-4 left-4 bg-card px-3 py-2 text-[10px] font-bold uppercase tracking-wider">Des solutions humaines, des outils utiles</p></div>
        <div className="px-5 py-16 sm:px-8 lg:p-20">
          <SectionHead eyebrow="Un cadre de confiance" title="Vous savez ce que nous faisons. Et ce que vous possédez." sub="Notre rôle n'est pas de vous enfermer dans un outil, mais de construire une présence digitale que vous comprenez et pouvez faire évoluer." />
          <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["Périmètre écrit", "Livrables, délais, révisions et exclusions sont précisés dans le devis."],
              ["Solutions adaptées", "Le bon outil pour votre besoin réel, sans complexité inutile."],
              ["Dépenses tierces annoncées", "Domaine, hébergement, licences ou SMS sont identifiés à part."],
              ["Approche progressive", "Commencer par l'essentiel, puis faire évoluer selon vos priorités."],
              ["Explications accessibles", "Des mots simples, une formation à la prise en main."],
              ["Assistance cadrée", "Les interventions et délais de réponse suivent le contrat, sans promesse de support illimité."],
            ].map(([title, text]) => <div key={title} className="border-t-2 border-primary pt-4"><h3 className="text-sm font-extrabold">{title}</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
          <a href="#contact" className="mt-9 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Discuter de mon projet <ArrowRight className="size-4" /></a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionHead eyebrow="Questions fréquentes" title="Avant de nous confier votre projet." sub="Des réponses directes aux questions qui comptent avant de démarrer." />
        <div className="border-t border-night/20">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-border">
                <h3><button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-sm font-extrabold sm:text-base">{faq.q}<Plus className={cn("size-5 shrink-0 text-primary transition-transform", isOpen && "rotate-45")} /></button></h3>
                <div id={`faq-${i}`} hidden={!isOpen} className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.a}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

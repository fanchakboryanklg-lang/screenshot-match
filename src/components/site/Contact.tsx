import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle, ArrowLeft, ArrowRight, Mail, Phone, MapPin, X } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";
import { buildQuoteMessage, validateQuote, type QuoteForm } from "@/lib/quote";

const empty: QuoteForm = { name: "", company: "", whatsapp: "", service: "", need: "" };

export function Contact() {
  const [form, setForm] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteForm, string>>>({});
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const element = (event.target as HTMLElement).closest<HTMLElement>("[data-offer], [data-service]");
      if (!element) return;
      const service = element.dataset["service"] || (element.dataset["offer"] ? `Offre : ${element.dataset["offer"]}` : "");
      if (service) setForm((current) => ({ ...current, service }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (key: keyof QuoteForm, value: string) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateQuote(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setConfirm(true);
      requestAnimationFrame(() => document.getElementById("quote-card")?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      }));
    }
  };

  const field = "w-full rounded-md border bg-background px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-3 focus:ring-primary/15";
  const errorClass = (key: keyof QuoteForm) => errors[key] ? "border-destructive" : "border-input";
  const ErrorText = ({ fieldKey }: { fieldKey: keyof QuoteForm }) => errors[fieldKey] ? <p id={`${fieldKey}-err`} className="mt-1.5 text-xs font-medium text-destructive">{errors[fieldKey]}</p> : null;
  const message = buildQuoteMessage(form);

  return (
    <section id="contact" className="bg-night py-20 text-night-foreground sm:py-24">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-success">Votre projet commence ici</p>
          <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl">Un besoin concret ? Parlons-en simplement.</h2>
          <p className="mt-6 max-w-lg leading-relaxed text-night-foreground/65">Décrivez votre activité et ce qui doit changer. Nous préparons votre message WhatsApp : vous le relisez avant de l'envoyer.</p>
          <div className="mt-9 space-y-4 border-t border-night-foreground/15 pt-6 text-sm">
            <p className="flex items-center gap-3 font-semibold"><MessageCircle className="size-5 text-success" />Un échange direct, sans création de compte.</p>
            <p className="text-night-foreground/55">Votre demande n'est pas enregistrée sur ce site.</p>
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-night-foreground/65"><Mail className="size-4" />{siteConfig.email}</a>}
            {siteConfig.phone && <p className="flex items-center gap-3 text-night-foreground/65"><Phone className="size-4" />{siteConfig.phone}</p>}
            {siteConfig.address && <p className="flex items-center gap-3 text-night-foreground/65"><MapPin className="size-4" />{siteConfig.address}</p>}
          </div>
        </div>

        <div id="quote-card" className="scroll-mt-24 bg-card p-5 text-card-foreground shadow-editorial sm:p-8">
          {confirm ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-success">Dernière vérification</p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight">Votre message est prêt.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ouvrez WhatsApp, relisez le message et envoyez-le quand vous êtes prêt.</p>
              <pre className="mt-6 max-h-80 overflow-auto whitespace-pre-wrap border border-border bg-background p-4 font-sans text-sm leading-relaxed">{message}</pre>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => setConfirm(false)} className="inline-flex min-h-12 items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-bold"><ArrowLeft className="size-4" />Modifier</button>
                <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 bg-success px-5 py-3 text-sm font-bold text-success-foreground"><MessageCircle className="size-4" />Ouvrir WhatsApp</a>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              {form.service && <div className="flex items-center justify-between gap-3 border-l-2 border-primary bg-accent px-3 py-2.5 text-xs font-semibold sm:col-span-2"><span className="min-w-0 truncate">Sujet : {form.service}</span><button type="button" onClick={() => set("service", "")} aria-label="Retirer le sujet présélectionné" className="grid size-7 shrink-0 place-items-center"><X className="size-4" /></button></div>}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold">Nom et prénom *</label>
                <input id="name" autoComplete="name" value={form.name} onChange={(event) => set("name", event.target.value)} aria-invalid={!!errors.name} aria-describedby="name-err" className={cn(field, errorClass("name"))} />
                <ErrorText fieldKey="name" />
              </div>
              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-bold">Votre activité *</label>
                <input id="company" autoComplete="organization" placeholder="Ex. boutique de vêtements" value={form.company} onChange={(event) => set("company", event.target.value)} aria-invalid={!!errors.company} aria-describedby="company-err" className={cn(field, errorClass("company"))} />
                <ErrorText fieldKey="company" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="whatsapp" className="mb-2 block text-sm font-bold">Votre numéro WhatsApp *</label>
                <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="Avec l'indicatif, ex. +235 …" value={form.whatsapp} onChange={(event) => set("whatsapp", event.target.value)} aria-invalid={!!errors.whatsapp} aria-describedby="whatsapp-err" className={cn(field, errorClass("whatsapp"))} />
                <ErrorText fieldKey="whatsapp" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="need" className="mb-2 block text-sm font-bold">Votre besoin principal *</label>
                <textarea id="need" rows={4} value={form.need} onChange={(event) => set("need", event.target.value)} aria-invalid={!!errors.need} aria-describedby="need-err" placeholder="Ex. présenter mes produits et recevoir des commandes organisées sur WhatsApp…" className={cn(field, errorClass("need"), "resize-y")} />
                <ErrorText fieldKey="need" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground">Préparer mon message WhatsApp <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></button>
                <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">Quatre champs suffisent. Vous gardez le contrôle avant l'envoi.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

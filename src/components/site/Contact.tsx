import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle, ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { coreServices, extraServices, offers } from "./content";
import { siteConfig, whatsappUrl } from "@/config/site";
import { SectionHead } from "./Reveal";
import { cn } from "@/lib/utils";
import { buildQuoteMessage, validateQuote, type QuoteForm } from "@/lib/quote";

const empty: QuoteForm = { name: "", company: "", whatsapp: "", service: "", need: "" };

export function Contact() {
  const [form, setForm] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteForm, string>>>({});
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const on = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-offer]");
      if (el?.dataset["offer"]) setForm((f) => ({ ...f, service: `Offre : ${el.dataset["offer"]}` }));
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);

  const set = (k: keyof QuoteForm, v: string) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateQuote(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setConfirm(true);
  };

  const field = "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/15";
  const errCls = (k: keyof QuoteForm) => (errors[k] ? "border-destructive" : "border-input");
  const Err = ({ k }: { k: keyof QuoteForm }) => errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-xs font-medium text-destructive">{errors[k]}</p> : null;
  const message = buildQuoteMessage(form);

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
      <div className="grid gap-10 overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:p-14">
        <div>
          <SectionHead eyebrow="Contact" title="Parlons de votre projet." sub="Expliquez-nous votre activité et votre besoin. Nous vous aiderons à identifier la solution adaptée." />
          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3 font-medium"><MessageCircle className="size-4 text-success" />Votre demande s'ouvre directement dans WhatsApp, prête à envoyer.</p>
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-muted-foreground hover:text-foreground"><Mail className="size-4" />{siteConfig.email}</a>}
            {siteConfig.phone && <p className="flex items-center gap-3 text-muted-foreground"><Phone className="size-4" />{siteConfig.phone}</p>}
            {siteConfig.address && <p className="flex items-center gap-3 text-muted-foreground"><MapPin className="size-4" />{siteConfig.address}</p>}
          </div>
        </div>

        {confirm ? (
          <div className="rounded-2xl border border-border bg-background p-6">
            <h3 className="text-lg font-bold">Vérifiez votre message</h3>
            <p className="mt-1 text-sm text-muted-foreground">Il sera ouvert dans WhatsApp. Vous pourrez encore le modifier avant l'envoi.</p>
            <pre className="mt-5 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-success/[0.08] p-4 font-sans text-sm leading-relaxed">{message}</pre>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setConfirm(false)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted"><ArrowLeft className="size-4" />Modifier</button>
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-success px-5 py-3 text-sm font-semibold text-success-foreground transition hover:-translate-y-0.5 hover:shadow-lift"><MessageCircle className="size-4" />Ouvrir WhatsApp</a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Nom et prénom *</label>
              <input id="name" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby="name-err" className={cn(field, errCls("name"))} />
              <Err k="name" />
            </div>
            <div>
              <label htmlFor="company" className="mb-1.5 block text-sm font-semibold">Entreprise ou activité *</label>
              <input id="company" autoComplete="organization" value={form.company} onChange={(e) => set("company", e.target.value)} aria-invalid={!!errors.company} aria-describedby="company-err" className={cn(field, errCls("company"))} />
              <Err k="company" />
            </div>
            <div>
              <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-semibold">Numéro WhatsApp *</label>
              <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+235 …" value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} aria-invalid={!!errors.whatsapp} aria-describedby="whatsapp-err" className={cn(field, errCls("whatsapp"))} />
              <Err k="whatsapp" />
            </div>
            <div>
              <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">Service ou offre recherchée *</label>
              <select id="service" value={form.service} onChange={(e) => set("service", e.target.value)} aria-invalid={!!errors.service} aria-describedby="service-err" className={cn(field, errCls("service"))}>
                <option value="">Choisir…</option>
                <optgroup label="Services prioritaires">{coreServices.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
                <optgroup label="Services complémentaires">{extraServices.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
                <optgroup label="Offres">{offers.map((o) => <option key={o.name} value={`Offre : ${o.name}`}>{o.name}</option>)}</optgroup>
                <option>Je ne sais pas encore</option>
              </select>
              <Err k="service" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="need" className="mb-1.5 block text-sm font-semibold">Description du besoin *</label>
              <textarea id="need" rows={5} value={form.need} onChange={(e) => set("need", e.target.value)} aria-invalid={!!errors.need} aria-describedby="need-err" placeholder="Votre activité, ce que vous souhaitez mettre en place, vos contenus disponibles…" className={cn(field, errCls("need"), "resize-y")} />
              <Err k="need" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lift">Préparer ma demande WhatsApp</button>
              <p className="mt-3 text-center text-xs text-muted-foreground">Aucune donnée n'est enregistrée sur ce site : votre message est simplement préparé pour WhatsApp.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

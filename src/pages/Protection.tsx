import {
  ArrowRight,
  Ban,
  HeartPulse,
  Megaphone,
  Recycle,
  ShieldAlert,
  Stethoscope,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import type { RoutePath } from '../components/Layout';

const VET_IMAGE = '/src/assets/images/vet_examining_cow_1797928815565.jpg';

export function Protection({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  const { t } = useLanguage();
  const preventionIcons = [Ban, Trash2, Recycle, Stethoscope];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/50">
        <div className="page-shell relative grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
          <div className="glass-panel p-7 sm:p-9">
            <span className="eyebrow">{t.protection.eyebrow}</span>
            <h1 className="mt-5 font-heading text-[clamp(2rem,1.2rem+2.5vw,3.1rem)] font-semibold leading-[1.08] text-foreground [text-wrap:balance]">
              {t.protection.title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.protection.body}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {t.protection.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs text-foreground/85"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <img
              src={VET_IMAGE}
              alt={t.protection.vetAlt}
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* What happens inside */}
      <section className="page-shell py-16 lg:py-20">
        <div className="glass-panel max-w-2xl p-6 sm:p-8">
          <span className="eyebrow">{t.protection.insideEyebrow}</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {t.protection.insideTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {t.protection.steps.map((step, idx) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-heading text-4xl font-semibold text-primary/25 tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
              {idx < t.protection.steps.length - 1 && (
                <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/40 xl:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Warning signs & Prevention */}
      <section className="border-y border-white/60 bg-white/50 backdrop-blur-md py-16 lg:py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">{t.protection.signsEyebrow}</span>
            <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              {t.protection.signsTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {t.protection.signsBody}
            </p>
            <div className="mt-6 space-y-2">
              {t.protection.signs.map((sign) => (
                <div
                  key={sign}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <TriangleAlert className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-sm text-foreground/90">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow">{t.protection.preventionEyebrow}</span>
            <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              {t.protection.preventionTitle}
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.protection.preventionCards.map((card, idx) => {
                const Icon = preventionIcons[idx];
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-3.5 text-sm font-semibold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Waste management */}
      <section className="page-shell py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="glass-panel p-6 sm:p-8">
            <span className="eyebrow">{t.protection.wasteEyebrow}</span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.protection.wasteTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {t.protection.wasteBody}
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-secondary/50 p-4">
              <Recycle className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t.protection.wasteTip}
              </p>
            </div>
          </div>

          <ol className="space-y-3">
            {t.protection.recommendations.map((rec, idx) => (
              <li
                key={rec}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/90">{rec}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <div className="max-w-3xl">
              <h3 className="text-sm font-semibold text-foreground">
                {t.protection.honestNoteTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t.protection.honestNoteBody}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/monitor')}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.home.heroCtaPrimary}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/awareness')}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <Megaphone className="h-4 w-4 text-primary" />
            {t.protection.ctaAwareness}
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <HeartPulse className="h-3.5 w-3.5 text-accent" />
            {t.protection.preventionMotto}
          </span>
        </div>
      </section>
    </>
  );
}

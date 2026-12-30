import {
  ArrowRight,
  Camera,
  HeartHandshake,
  Megaphone,
  Radio,
  Recycle,
  ShoppingBag,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import type { RoutePath } from '../components/Layout';

const POSTER_IMAGES = [
  '/src/assets/images/poster_clean_streets_1797928815703.jpg',
  '/src/assets/images/poster_two_bins_1797928814308.jpg',
];

export function Awareness({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  const { t } = useLanguage();
  const pillarIcons = [Megaphone, Users, HeartHandshake];
  const tipIcons = [ShoppingBag, Utensils, Recycle, Camera, Sparkles, Users];

  return (
    <>
      {/* Header */}
      <section className="border-b border-white/50">
        <div className="page-shell py-10 sm:py-14">
          <div className="glass-panel max-w-3xl p-7 sm:p-9">
            <span className="eyebrow">{t.awareness.eyebrow}</span>
          <h1 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
            {t.awareness.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {t.awareness.subtitle}
          </p>
          </div>
        </div>
      </section>

      {/* Campaign posters */}
      <section className="page-shell py-14 lg:py-16">
        <div className="glass-panel flex flex-wrap items-end justify-between gap-4 p-6 sm:p-7">
          <div>
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
              {t.awareness.postersTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {t.awareness.postersSub}
            </p>
          </div>
          <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            {t.awareness.postersBadge}
          </span>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {t.awareness.posters.map((poster, idx) => (
            <figure
              key={poster.title}
              className="group overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="relative overflow-hidden">
                <img
                  src={POSTER_IMAGES[idx]}
                  alt={poster.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060b16]/95 via-[#060b16]/55 to-transparent p-5 pt-20">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    {poster.kicker}
                  </p>
                  <p className="mt-1 font-heading text-2xl font-semibold text-white">
                    {poster.title}
                  </p>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-200/90">
                    {poster.body}
                  </p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="border-y border-white/60 bg-white/50 backdrop-blur-md py-14 lg:py-16">
        <div className="page-shell grid gap-4 md:grid-cols-3">
          {t.awareness.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6 citizen tips */}
      <section id="tips" className="page-shell scroll-mt-24 py-16 lg:py-20">
        <div className="glass-panel max-w-2xl p-6 sm:p-8">
          <span className="eyebrow">{t.awareness.tipsEyebrow}</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {t.awareness.tipsTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.awareness.tips.map((tip, idx) => {
            const Icon = tipIcons[idx];
            return (
              <div
                key={tip.title}
                className="rounded-2xl border border-border bg-card/92 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-slate-900/8"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                  <span className="font-heading text-lg font-semibold text-foreground/20 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  {tip.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {tip.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="page-shell pb-4">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                'radial-gradient(60% 100% at 20% 110%, rgba(46,196,182,0.22) 0%, rgba(46,196,182,0) 70%)',
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                {t.awareness.bottomTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {t.awareness.bottomBody}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/monitor')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Radio className="h-4 w-4" />
                {t.awareness.bottomPrimary}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/protection')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {t.awareness.bottomSecondary}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

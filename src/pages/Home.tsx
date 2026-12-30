import {
  Activity,
  ArrowRight,
  BatteryCharging,
  BellRing,
  Cpu,
  Droplets,
  Globe,
  MapPin,
  Radio,
  Recycle,
  Thermometer,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import type { RoutePath } from '../components/Layout';

export function Home({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { t } = useLanguage();

  const problemIcons = [MapPin, Trash2, Recycle];
  const howIcons = [Radio, Cpu, Volume2, BellRing];
  const signalIcons = [Activity, Droplets, Thermometer];
  const noteIcons = [Radio, Volume2, Cpu, Globe, BellRing];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/50">
        <div className="page-shell relative grid gap-8 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div className="glass-panel p-7 sm:p-9">
            <span className="eyebrow">{t.home.heroEyebrow}</span>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.2rem] [text-wrap:balance]">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.home.heroBody}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('/monitor')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-colors hover:bg-primary/90"
              >
                {t.home.heroCtaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/dashboard')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {t.home.heroCtaSecondary}
              </button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t.home.heroChips.map((chip) => (
                <li key={chip} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                  {chip}
                </li>
              ))}
            </ul>
          </div>

          {/* Live preview card */}
          <div className="rounded-3xl border border-border/90 bg-white/90 p-6 shadow-xl shadow-slate-900/10 backdrop-blur-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {t.home.previewBand}
                </p>
                <p className="mt-1 font-heading text-xl font-semibold text-foreground">
                  {t.home.previewCowName}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {t.home.previewZone}
                </p>
              </div>
              <span className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-destructive/40 bg-destructive/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-destructive">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive" />
                {t.home.previewStatus}
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
              {t.home.previewStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-secondary/70 px-2 py-2.5"
                >
                  <dd className="font-mono text-sm font-semibold text-primary tabular-nums">
                    {stat.value}
                  </dd>
                  <dt className="mt-0.5 text-[10px] uppercase tracking-[0.05em] text-muted-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-3.5">
              <Volume2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
              <div>
                <p className="text-sm font-semibold text-destructive">
                  {t.home.previewBuzzerTitle}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-destructive/85">
                  {t.home.previewBuzzerBody}
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-border bg-secondary/60 p-3.5">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <BellRing className="h-3 w-3 text-primary" />
                {t.home.previewAlertTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                {t.home.previewAlertMessage}
              </p>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <BatteryCharging className="h-3.5 w-3.5 text-accent" />
              {t.home.previewBatteryNote}
            </p>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section
        className="page-shell py-20 lg:py-24"
        aria-labelledby="problem-heading"
      >
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="glass-panel p-7 sm:p-9">
            <span className="eyebrow">{t.home.problemEyebrow}</span>
            <h2
              id="problem-heading"
              className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl [text-wrap:balance]"
            >
              {t.home.problemTitle}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              {t.home.problemP1}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {t.home.problemP2}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.home.stats.map((item) => (
              <div
                key={item.label}
                className="card-soft flex flex-col justify-between p-5"
              >
                <p className="font-heading text-3xl font-semibold tracking-tight text-primary tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-foreground/85">
                  {item.label}
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.source}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {t.home.problemCards.map((card, idx) => {
            const Icon = problemIcons[idx];
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-border bg-secondary/50 p-6"
              >
                <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How the band works */}
      <section className="border-y border-white/60 bg-white/50 backdrop-blur-md">
        <div className="page-shell py-16 lg:py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">{t.home.howEyebrow}</span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.home.howTitle}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {t.home.howSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.howSteps.map((step, idx) => {
              const Icon = howIcons[idx];
              return (
                <div
                  key={step.title}
                  className="relative rounded-2xl border border-border bg-white/90 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-slate-900/8"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-heading text-lg font-semibold text-foreground/20 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What the band reads */}
      <section className="page-shell py-16 lg:py-20">
        <div className="glass-panel max-w-2xl p-6 sm:p-8">
          <span className="eyebrow">{t.home.signalsEyebrow}</span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {t.home.signalsTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {t.home.signalsSubtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.home.signals.map((sig, idx) => {
            const Icon = signalIcons[idx];
            return (
              <div
                key={sig.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {sig.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {sig.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-b border-border bg-secondary/70 text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                <tr>
                  {t.home.tableHeaders.map((header) => (
                    <th key={header} className="px-5 py-3 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {t.home.tableRows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-5 py-3 font-medium text-primary">{row[0]}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row[1]}</td>
                    <td className="px-5 py-3 text-foreground/90">{row[2]}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 inline-block max-w-3xl rounded-2xl border border-white/65 bg-white/82 px-4 py-2.5 text-xs leading-relaxed text-muted-foreground backdrop-blur-md">
          {t.home.signalsFootnote}
        </p>
      </section>

      {/* Project notes */}
      <section className="border-y border-white/60 bg-white/50 backdrop-blur-md">
        <div className="page-shell py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <span className="eyebrow">{t.home.notesEyebrow}</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                {t.home.notesTitle}
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                {t.home.notesSubtitle}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {t.home.notesTags.map((tag, idx) => {
                  const Icon = noteIcons[idx];
                  return (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/85"
                    >
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {tag}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {t.home.notesCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="page-shell pt-16 pb-4">
        <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-white/88 px-6 py-12 shadow-xl shadow-slate-900/12 backdrop-blur-md sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                'radial-gradient(60% 100% at 15% 110%, rgba(245,165,36,0.22) 0%, rgba(245,165,36,0) 70%)',
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-foreground sm:text-3xl [text-wrap:balance]">
                {t.home.bottomTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {t.home.bottomBody}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/monitor')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Radio className="h-4 w-4" />
                {t.home.bottomPrimary}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/dashboard')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {t.home.bottomSecondary}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

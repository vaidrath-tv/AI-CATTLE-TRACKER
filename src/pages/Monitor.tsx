import React, { useState } from 'react';
import {
  Battery,
  BellRing,
  Check,
  Leaf,
  MapPin,
  Plus,
  Radio,
  RefreshCw,
  TriangleAlert,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import {
  formatConfidence,
  formatRelativeTime,
  localizeAlertMessage,
  localizeReading,
  severityStyles,
  useData,
  type Collar,
} from '../lib/data';
import type { RoutePath } from '../components/Layout';

function CollarCard({
  collar,
  onReading,
  onSilence,
}: {
  collar: Collar;
  onReading: (collar: Collar, kind: 'plastic' | 'feed') => void;
  onSilence: (collar: Collar) => void;
}) {
  const { t } = useLanguage();
  const isBuzzing = !!collar.buzzer_active;
  const isLogged = !!collar.plastic_detected && !isBuzzing;

  const badge = isBuzzing
    ? {
        label: t.alertLabel,
        chip: 'border-destructive/40 bg-destructive/15 text-destructive',
        dot: 'bg-destructive animate-pulse',
        card: 'border-destructive/45',
      }
    : isLogged
      ? {
          label: t.logged,
          chip: 'border-primary/40 bg-primary/15 text-primary',
          dot: 'bg-primary',
          card: 'border-primary/35',
        }
      : {
          label: t.safe,
          chip: 'border-teal-600/35 bg-teal-500/12 text-teal-800',
          dot: 'bg-teal-600',
          card: 'border-border',
        };

  return (
    <article
      className={`rounded-2xl border bg-card p-5 transition-colors ${badge.card}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-lg font-semibold text-foreground">
            {collar.cow_name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            <span className="font-mono text-primary/90">{collar.device_id}</span>
            {collar.cow_tag ? ` · ${t.monitor.tagPrefix} ${collar.cow_tag}` : ''}
          </p>
        </div>
        <span
          className={`inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badge.chip}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
          {badge.label}
        </span>
      </div>

      <dl className="mt-4 space-y-1.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <dd className="truncate">{collar.zone || t.zoneNotRecorded}</dd>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Battery className="h-3.5 w-3.5 shrink-0" />
          <dd className="tabular-nums">
            {Math.round(Number(collar.battery) || 0)}
            {t.monitor.batterySuffix}
          </dd>
          <span className="text-border">|</span>
          <dd>
            {t.monitor.lastReading} {formatRelativeTime(collar.last_seen, t)}
          </dd>
        </div>
      </dl>

      <p className="mt-3 rounded-xl bg-secondary/70 px-3 py-2 text-xs leading-relaxed text-foreground/85">
        {localizeReading(collar, t)}
      </p>

      {isBuzzing && (
        <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-destructive/35 bg-destructive/15 px-3 py-2.5">
          <BellRing className="h-4 w-4 flex-shrink-0 animate-pulse text-destructive" />
          <p className="text-xs font-semibold leading-relaxed text-destructive">
            {t.monitor.buzzerAlertBanner}
          </p>
        </div>
      )}

      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t.monitor.testReadingLabel}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onReading(collar, 'plastic')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/20"
          >
            <TriangleAlert className="h-3.5 w-3.5" />
            {t.monitor.btnPlastic}
          </button>
          <button
            type="button"
            onClick={() => onReading(collar, 'feed')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold text-foreground/90 transition-colors hover:bg-secondary"
          >
            <Leaf className="h-3.5 w-3.5 text-accent" />
            {t.monitor.btnNormalFeed}
          </button>
        </div>
        {isBuzzing && (
          <button
            type="button"
            onClick={() => onSilence(collar)}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <VolumeX className="h-3.5 w-3.5" />
            {t.monitor.btnSilence}
          </button>
        )}
      </div>
    </article>
  );
}

function PairBandDialog({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const { pairCollar, pushToast } = useData();
  const [form, setForm] = useState({
    device_id: '',
    cow_name: '',
    cow_tag: '',
    owner_name: '',
    zone: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.device_id.trim() || !form.cow_name.trim()) {
      setError(t.monitor.pairErrorGeneric);
      return;
    }
    const created = pairCollar(form);
    pushToast('success', t.monitor.pairSuccess(created.cow_name, created.device_id));
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pair-band-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeMenu}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="pair-band-title"
          className="font-heading text-xl font-semibold text-foreground"
        >
          {t.monitor.pairTitle}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {t.monitor.pairDesc}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="device_id" className="block text-xs font-medium text-foreground/90">
                {t.monitor.fieldBandId}
              </label>
              <input
                id="device_id"
                value={form.device_id}
                onChange={(e) => setForm((f) => ({ ...f, device_id: e.target.value }))}
                placeholder="CC-1042"
                required
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="cow_name" className="block text-xs font-medium text-foreground/90">
                {t.monitor.fieldCowName}
              </label>
              <input
                id="cow_name"
                value={form.cow_name}
                onChange={(e) => setForm((f) => ({ ...f, cow_name: e.target.value }))}
                placeholder="Kamadhenu"
                required
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="cow_tag" className="block text-xs font-medium text-foreground/90">
                {t.monitor.fieldEarTag}
              </label>
              <input
                id="cow_tag"
                value={form.cow_tag}
                onChange={(e) => setForm((f) => ({ ...f, cow_tag: e.target.value }))}
                placeholder="T-118"
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner_name" className="block text-xs font-medium text-foreground/90">
                {t.monitor.fieldOwner}
              </label>
              <input
                id="owner_name"
                value={form.owner_name}
                onChange={(e) => setForm((f) => ({ ...f, owner_name: e.target.value }))}
                placeholder="Ramesh"
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="zone" className="block text-xs font-medium text-foreground/90">
              {t.monitor.fieldZone}
            </label>
            <input
              id="zone"
              value={form.zone}
              onChange={(e) => setForm((f) => ({ ...f, zone: e.target.value }))}
              placeholder="Market Road, Ward 4"
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t.monitor.pairSubmit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Monitor({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { t } = useLanguage();
  const {
    collars,
    alerts,
    openAlertCount,
    recordReading,
    silenceBuzzer,
    acknowledgeAlert,
    refresh,
    pushToast,
  } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);

  const buzzingCount = collars.filter((c) => c.buzzer_active).length;

  const handleRefresh = () => {
    setSpinning(true);
    refresh();
    window.setTimeout(() => setSpinning(false), 400);
  };

  const handleReading = (collar: Collar, kind: 'plastic' | 'feed') => {
    const alert = recordReading(collar.id, kind);
    if (alert) {
      pushToast(
        'warning',
        t.monitor.toastPlastic(collar.cow_name),
        localizeAlertMessage(alert, t),
      );
    } else {
      pushToast('success', t.monitor.toastFeed(collar.cow_name));
    }
  };

  const handleSilence = (collar: Collar) => {
    silenceBuzzer(collar.id);
    pushToast('success', t.monitor.toastSilenced(collar.cow_name));
  };

  return (
    <>
      <section className="border-b border-white/50">
        <div className="page-shell flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div className="glass-panel p-6 sm:p-8">
            <span className="eyebrow">{t.monitor.eyebrow}</span>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.monitor.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.monitor.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              <RefreshCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
              {t.refresh}
            </button>
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              {t.monitor.pairBandBtn}
            </button>
          </div>
        </div>
      </section>

      <section className="page-shell py-10 lg:py-12">
        {/* 3 KPIs */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: Radio, label: t.monitor.kpiPaired, value: collars.length },
            { icon: Volume2, label: t.monitor.kpiBuzzing, value: buzzingCount },
            { icon: BellRing, label: t.monitor.kpiOpen, value: openAlertCount },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5"
            >
              <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                <Icon className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <div>
                <p className="font-heading text-xl font-semibold leading-none text-foreground tabular-nums">
                  {value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Bands grid */}
          <div>
            <div className="glass-panel mb-4 flex items-end justify-between gap-3 px-5 py-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {t.monitor.bandsInField}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.monitor.bandsInFieldSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/dashboard')}
                className="text-sm font-semibold text-primary hover:underline"
              >
                {t.monitor.analyticsLink}
              </button>
            </div>

            {collars.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {t.monitor.noBandsTitle}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t.monitor.noBandsBody}
                </p>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {collars.map((collar) => (
                  <CollarCard
                    key={collar.id}
                    collar={collar}
                    onReading={handleReading}
                    onSilence={handleSilence}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Owner alerts sidebar */}
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
                <div>
                  <h2 className="font-heading text-base font-semibold text-foreground">
                    {t.monitor.ownerAlertsTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t.monitor.ownerAlertsSub}
                  </p>
                </div>
                <span className="flex-shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-primary tabular-nums">
                  {openAlertCount} {t.monitor.openSuffix}
                </span>
              </div>

              {alerts.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <BellRing className="mx-auto h-6 w-6 text-muted-foreground/60" />
                  <p className="mt-3 text-sm font-medium text-foreground">
                    {t.monitor.noAlertsTitle}
                  </p>
                  <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
                    {t.monitor.noAlertsBody}
                  </p>
                </div>
              ) : (
                <ul className="max-h-[640px] divide-y divide-border overflow-y-auto">
                  {alerts.map((alert) => {
                    const sev = severityStyles[alert.severity] || severityStyles.low;
                    return (
                      <li
                        key={alert.id}
                        className={`px-5 py-4 ${
                          alert.acknowledged ? '' : 'bg-destructive/[0.06]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${sev.chip}`}
                              >
                                <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
                                {t.severity[alert.severity]}
                              </span>
                              <span className="truncate text-sm font-semibold text-foreground">
                                {alert.cow_name}
                              </span>
                              <span className="text-[11px] text-muted-foreground">
                                {alert.zone || t.zoneUnknown} ·{' '}
                                {formatConfidence(alert.confidence)} {t.match}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">
                              {localizeAlertMessage(alert, t)}
                            </p>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              {formatRelativeTime(alert.created_date, t)}
                              {alert.buzzer_fired ? ` · ${t.buzzerSounded}` : ''}
                              {alert.acknowledged ? ` · ${t.acknowledged}` : ''}
                            </p>
                          </div>

                          {!alert.acknowledged && (
                            <button
                              type="button"
                              onClick={() => acknowledgeAlert(alert.id)}
                              className="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-border px-2.5 py-1.5 text-[11px] font-semibold text-foreground/90 transition-colors hover:bg-secondary"
                            >
                              <Check className="h-3 w-3 text-accent" />
                              {t.monitor.btnSeen}
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <p className="mt-3 px-1 text-[11px] leading-relaxed text-muted-foreground">
              {t.monitor.demoNote}
            </p>
          </div>
        </div>
      </section>

      {dialogOpen && <PairBandDialog onClose={() => setDialogOpen(false)} />}
    </>
  );
}

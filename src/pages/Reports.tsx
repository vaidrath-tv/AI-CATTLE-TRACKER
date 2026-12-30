import { type ComponentType, useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Download,
  Droplets,
  FileText,
  Radio,
  Thermometer,
  TriangleAlert,
  User,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import {
  formatConfidence,
  formatDateTime,
  formatRelativeTime,
  localizeAlertMessage,
  severityStyles,
  useData,
  type AlertRecord,
} from '../lib/data';
import { generateAlertPdf } from '../lib/pdf';
import type { RoutePath } from '../components/Layout';

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-secondary/50 px-3.5 py-3">
      <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        <Icon className="h-3 w-3 text-primary/80" />
        {label}
      </p>
      <p className="mt-1.5 text-sm font-medium text-foreground tabular-nums">
        {value}
      </p>
    </div>
  );
}

export function Reports({
  initialAlertId,
  onNavigate,
}: {
  initialAlertId?: string | null;
  onNavigate: (path: RoutePath) => void;
}) {
  const { lang, t } = useLanguage();
  const { alerts, pushToast } = useData();
  const [selectedId, setSelectedId] = useState<string | null>(
    initialAlertId || null,
  );

  useEffect(() => {
    if (initialAlertId) setSelectedId(initialAlertId);
  }, [initialAlertId]);

  const active: AlertRecord | null =
    alerts.find((a) => a.id === selectedId) || alerts[0] || null;

  const handleDownload = (alert: AlertRecord) => {
    try {
      generateAlertPdf(alert);
      pushToast('success', t.reports.toastDownloaded);
    } catch {
      pushToast('error', t.reports.toastDownloadError);
    }
  };

  return (
    <>
      <section className="border-b border-white/50">
        <div className="page-shell flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div className="glass-panel p-6 sm:p-8">
            <span className="eyebrow">{t.reports.eyebrow}</span>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.reports.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.reports.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/monitor')}
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Radio className="h-4 w-4" />
            {t.ctaLiveMonitor}
          </button>
        </div>
      </section>

      <section className="page-shell py-10 lg:py-12">
        {alerts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
            <FileText className="mx-auto h-6 w-6 text-muted-foreground/60" />
            <h2 className="mt-3 font-heading text-lg font-semibold text-foreground">
              {t.reports.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.reports.emptyBody}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/monitor')}
              className="mt-5 inline-flex rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {t.reports.emptyCta}
            </button>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[360px_1fr] lg:items-start">
            {/* List */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card lg:sticky lg:top-24">
              <div className="border-b border-border px-5 py-4">
                <h2 className="font-heading text-base font-semibold text-foreground">
                  {t.reports.savedTitle}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t.reports.savedCount(alerts.length)}
                </p>
              </div>
              <ul className="max-h-[560px] divide-y divide-border overflow-y-auto">
                {alerts.map((alert) => {
                  const sev = severityStyles[alert.severity] || severityStyles.low;
                  const isSelected = alert.id === active?.id;
                  return (
                    <li key={alert.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(alert.id)}
                        className={`flex w-full flex-col gap-1 px-5 py-3.5 text-left transition-colors ${
                          isSelected ? 'bg-secondary' : 'hover:bg-secondary/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-foreground">
                            {alert.cow_name || t.unknownAnimal}
                          </span>
                          <span
                            className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${sev.chip}`}
                          >
                            {t.severity[alert.severity]}
                          </span>
                        </div>
                        <span className="truncate text-xs text-muted-foreground">
                          {alert.zone || t.zoneNotRecorded} ·{' '}
                          {formatConfidence(alert.confidence)} {t.match}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {formatRelativeTime(alert.created_date, t)} ·{' '}
                          {alert.acknowledged ? t.acknowledged : t.awaitingOwner}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Detail */}
            {active && (() => {
              const sev = severityStyles[active.severity] || severityStyles.low;
              const nextSteps =
                t.reports.nextSteps[active.severity] || t.reports.nextSteps.low;
              return (
                <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                  <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                        {t.reports.bandPrefix} {active.device_id || t.dash}
                      </p>
                      <h2 className="mt-1 font-heading text-2xl font-semibold text-foreground">
                        {active.cow_name || t.unknownAnimal}
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {active.zone || t.zoneNotRecorded} ·{' '}
                        {formatDateTime(active.created_date, lang)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${sev.chip}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${sev.dot}`} />
                        {t.severity[active.severity]} {t.severitySuffix}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDownload(active)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {t.reports.btnPdf}
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    <StatTile
                      icon={TriangleAlert}
                      label={t.reports.labelDetected}
                      value={active.detected_type === 'plastic' ? t.plastic : t.fodder}
                    />
                    <StatTile
                      icon={Activity}
                      label={t.reports.labelConfidence}
                      value={formatConfidence(active.confidence)}
                    />
                    <StatTile
                      icon={Volume2}
                      label={t.reports.labelBuzzer}
                      value={
                        active.buzzer_fired ? t.reports.buzzerYes : t.reports.buzzerNo
                      }
                    />
                    <StatTile
                      icon={User}
                      label={t.reports.labelOwner}
                      value={active.owner_name || t.notRecorded}
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.reports.sensorHeading}
                    </h3>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                      <StatTile
                        icon={Activity}
                        label={t.reports.chewPressure}
                        value={
                          active.chew_pressure == null
                            ? t.dash
                            : `${active.chew_pressure} kPa`
                        }
                      />
                      <StatTile
                        icon={Droplets}
                        label={t.reports.salivaMoisture}
                        value={
                          active.moisture == null ? t.dash : `${active.moisture}%`
                        }
                      />
                      <StatTile
                        icon={Thermometer}
                        label={t.reports.neckTemp}
                        value={
                          active.temperature_c == null
                            ? t.dash
                            : `${active.temperature_c} °C`
                        }
                      />
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {t.reports.ownerAlertHeading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                      {localizeAlertMessage(active, t)}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                      {active.acknowledged ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                          {t.reports.acknowledgedAt(
                            formatDateTime(active.acknowledged_at, lang),
                          )}
                        </>
                      ) : (
                        t.reports.waitingOwner
                      )}
                    </p>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.reports.nextStepsHeading}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {nextSteps.map((step) => (
                        <li
                          key={step}
                          className="flex gap-2.5 text-sm leading-relaxed text-foreground/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/70" />
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-border pt-4 text-[11px] leading-relaxed text-muted-foreground">
                    {t.reports.footnote}
                  </p>
                </article>
              );
            })()}
          </div>
        )}
      </section>
    </>
  );
}

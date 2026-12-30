import { useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Radio,
  RefreshCw,
  TriangleAlert,
  Volume2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLanguage } from '../lib/i18n';
import {
  formatConfidence,
  formatRelativeTime,
  severityStyles,
  useData,
} from '../lib/data';
import type { RoutePath } from '../components/Layout';

export function Dashboard({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, query?: string) => void;
}) {
  const { lang, t } = useLanguage();
  const { collars, alerts, openAlertCount, refresh } = useData();
  const [spinning, setSpinning] = useState(false);

  const handleRefresh = () => {
    setSpinning(true);
    refresh();
    window.setTimeout(() => setSpinning(false), 400);
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const alertsToday = alerts.filter(
    (a) => String(a.created_date).slice(0, 10) === todayStr,
  ).length;
  const buzzingCount = collars.filter((c) => c.buzzer_active).length;

  // 14-day trend anchored around latest alert date so seed data displays nicely
  const latestTs = alerts.reduce((max, a) => {
    const ts = new Date(a.created_date).getTime();
    return Number.isFinite(ts) && ts > max ? ts : max;
  }, Date.now());
  const anchor = new Date(Math.max(latestTs, Date.now() - 1000 * 60 * 60 * 24));
  const trend: { day: string; count: number }[] = [];
  const buckets = new Map<string, number>();
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(anchor);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    buckets.set(key, 0);
  }
  alerts.forEach((a) => {
    const key = String(a.created_date).slice(0, 10);
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) || 0) + 1);
  });
  buckets.forEach((count, key) => {
    const d = new Date(key);
    trend.push({
      day: d.toLocaleDateString(lang === 'kn' ? 'kn-IN' : 'en-GB', {
        day: '2-digit',
        month: 'short',
      }),
      count,
    });
  });

  // Severity split
  const sevCounts = { high: 0, medium: 0, low: 0 };
  alerts.forEach((a) => {
    if (a.severity in sevCounts) sevCounts[a.severity] += 1;
  });
  const pieData = (['high', 'medium', 'low'] as const)
    .map((key) => ({ key, name: t.severity[key], value: sevCounts[key] }))
    .filter((item) => item.value > 0);

  // Worst grazing areas
  const zoneMap = new Map<string, number>();
  alerts.forEach((a) => {
    const z = a.zone || t.notRecorded;
    zoneMap.set(z, (zoneMap.get(z) || 0) + 1);
  });
  const zoneCounts = Array.from(zoneMap.entries())
    .map(([zone, count]) => ({ zone, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const maxZoneCount = zoneCounts.reduce((m, z) => Math.max(m, z.count), 0) || 1;

  const kpis = [
    {
      label: t.dashboard.kpis.bands.label,
      note: t.dashboard.kpis.bands.note,
      value: collars.length,
      icon: Radio,
      tone: 'bg-primary/15 text-primary',
    },
    {
      label: t.dashboard.kpis.total.label,
      note: t.dashboard.kpis.total.note,
      value: alerts.length,
      icon: BellRing,
      tone: 'bg-secondary text-foreground',
    },
    {
      label: t.dashboard.kpis.open.label,
      note: t.dashboard.kpis.open.note,
      value: openAlertCount,
      icon: TriangleAlert,
      tone: 'bg-destructive/15 text-destructive',
    },
    {
      label: t.dashboard.kpis.today.label,
      note: t.dashboard.kpis.today.note,
      value: alertsToday,
      icon: AlertTriangle,
      tone: 'bg-primary/15 text-primary',
    },
    {
      label: t.dashboard.kpis.buzzing.label,
      note: t.dashboard.kpis.buzzing.note,
      value: buzzingCount,
      icon: Volume2,
      tone: 'bg-destructive/15 text-destructive',
    },
  ];

  return (
    <>
      <section className="border-b border-white/50">
        <div className="page-shell flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div className="glass-panel p-6 sm:p-8">
            <span className="eyebrow">{t.dashboard.eyebrow}</span>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.dashboard.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {t.dashboard.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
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
              onClick={() => onNavigate('/monitor')}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Radio className="h-4 w-4" />
              {t.ctaLiveMonitor}
            </button>
          </div>
        </div>
      </section>

      <section className="page-shell py-10 lg:py-12">
        {/* KPIs */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {kpis.map(({ label, value, note, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <p className="mt-4 font-heading text-2xl font-semibold leading-none text-foreground tabular-nums">
                {value}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">{label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-heading text-base font-semibold text-foreground">
              {t.dashboard.trendTitle}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {t.dashboard.trendSub}
            </p>
            <div className="mt-4 h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={trend}
                  margin={{ top: 6, right: 6, left: -22, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#cbd5e1"
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 10, fill: '#475569' }}
                    axisLine={false}
                    tickLine={false}
                    interval={2}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 10, fill: '#475569' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: 12,
                      border: '1px solid #cbd5e1',
                      fontSize: 12,
                      color: '#17233a',
                    }}
                    labelStyle={{ color: '#1d469a', fontWeight: 600 }}
                  />
                  <Bar
                    dataKey="count"
                    name={t.dashboard.alertsSeriesName}
                    fill="#1d469a"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.dashboard.severityTitle}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.dashboard.severitySub}
              </p>
              {pieData.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  {t.dashboard.noDetectionsYet}
                </p>
              ) : (
                <div className="mt-4 flex items-center gap-5">
                  <div className="h-[130px] w-[130px] flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={38}
                          outerRadius={60}
                          paddingAngle={3}
                          strokeWidth={0}
                        >
                          {pieData.map((entry) => (
                            <Cell
                              key={entry.key}
                              fill={severityStyles[entry.key].color}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#ffffff',
                            borderRadius: 12,
                            border: '1px solid #cbd5e1',
                            fontSize: 12,
                            color: '#17233a',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <ul className="space-y-2 text-xs">
                    {pieData.map((entry) => (
                      <li key={entry.key} className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: severityStyles[entry.key].color }}
                        />
                        <span className="text-foreground/85">{entry.name}</span>
                        <span className="font-semibold text-primary tabular-nums">
                          {entry.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.dashboard.zonesTitle}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.dashboard.zonesSub}
              </p>
              <div className="mt-4">
                {zoneCounts.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted-foreground">
                    {t.dashboard.noLocationData}
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {zoneCounts.map((z) => (
                      <li key={z.zone}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="truncate pr-2 text-foreground/85">
                            {z.zone}
                          </span>
                          <span className="font-semibold text-primary tabular-nums">
                            {z.count}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{
                              width: `${Math.round((z.count / maxZoneCount) * 100)}%`,
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-4 text-[11px] text-muted-foreground">
                  {t.dashboard.detectionsAcrossAll(alerts.length)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Latest alerts table */}
        <div className="mt-10">
          <div className="glass-panel mb-4 flex items-end justify-between gap-3 px-5 py-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {t.dashboard.latestAlertsTitle}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t.dashboard.latestAlertsSub(
                  Math.min(alerts.length, 12),
                  alerts.length,
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/reports')}
              className="text-sm font-semibold text-primary hover:underline"
            >
              {t.dashboard.allReportsLink}
            </button>
          </div>

          {alerts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center">
              <BellRing className="mx-auto h-6 w-6 text-muted-foreground/60" />
              <p className="mt-3 text-sm font-medium text-foreground">
                {t.dashboard.emptyTitle}
              </p>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
                {t.dashboard.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/monitor')}
                className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {t.home.heroCtaPrimary}
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="border-b border-border bg-secondary/60 text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.cow}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.band}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.zone}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.severity}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.confidence}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.when}
                      </th>
                      <th className="px-5 py-3 font-semibold">
                        {t.dashboard.tableHeaders.ownerAlert}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {alerts.slice(0, 12).map((alert) => {
                      const sev = severityStyles[alert.severity] || severityStyles.low;
                      return (
                        <tr
                          key={alert.id}
                          className="transition-colors hover:bg-secondary/40"
                        >
                          <td className="px-5 py-3">
                            <button
                              type="button"
                              onClick={() => onNavigate('/reports', alert.id)}
                              className="font-semibold text-primary hover:underline"
                            >
                              {alert.cow_name || t.unknownAnimal}
                            </button>
                          </td>
                          <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                            {alert.device_id || t.dash}
                          </td>
                          <td className="px-5 py-3 text-muted-foreground">
                            {alert.zone || t.dash}
                          </td>
                          <td className="px-5 py-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${sev.chip}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${sev.dot}`}
                              />
                              {t.severity[alert.severity]}
                            </span>
                          </td>
                          <td className="px-5 py-3 font-mono text-xs text-muted-foreground tabular-nums">
                            {formatConfidence(alert.confidence)}
                          </td>
                          <td className="px-5 py-3 text-muted-foreground">
                            {formatRelativeTime(alert.created_date, t)}
                          </td>
                          <td className="px-5 py-3">
                            {alert.acknowledged ? (
                              <span className="text-xs font-semibold text-teal-700">
                                {t.dashboard.statusAcknowledged}
                              </span>
                            ) : (
                              <span className="text-xs font-medium text-destructive">
                                {t.dashboard.statusWaiting}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

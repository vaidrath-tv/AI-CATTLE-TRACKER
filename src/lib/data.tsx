import React, { createContext, useCallback, useContext, useState } from 'react';
import type { Lang, Translations } from './i18n';

export type Severity = 'high' | 'medium' | 'low';

export interface Collar {
  id: string;
  device_id: string;
  cow_name: string;
  cow_tag?: string;
  owner_name?: string;
  zone?: string;
  battery: number;
  buzzer_active: boolean;
  plastic_detected: boolean;
  paired: boolean;
  last_seen: string;
  last_reading: string;
  reading_kind?: 'paired' | 'normal' | 'plastic' | 'silenced';
  reading_confidence?: number;
}

export interface AlertRecord {
  id: string;
  collar_id: string;
  device_id: string;
  cow_name: string;
  owner_name?: string;
  zone?: string;
  detected_type: 'plastic' | 'fodder';
  confidence: number;
  severity: Severity;
  buzzer_fired: boolean;
  message: string;
  chew_pressure: number;
  moisture: number;
  temperature_c: number;
  acknowledged: boolean;
  acknowledged_at: string | null;
  created_date: string;
}

const COLLARS_KEY = 'cattlecare_collars_v1';
const ALERTS_KEY = 'cattlecare_alerts_v1';

// Exact seed records from https://cattle-guardtracker.base44.app
const SEED_COLLARS: Collar[] = [
  {
    id: '6b223b81380750c26f1cfd64',
    device_id: 'CC-1042',
    cow_name: 'Kamadhenu',
    cow_tag: 'T-118',
    owner_name: 'Ramesh',
    zone: 'Market Road, Ward 4',
    battery: 86,
    buzzer_active: false,
    plastic_detected: false,
    paired: true,
    last_seen: '2026-12-16T07:19:29.228Z',
    last_reading: 'Normal fodder chewing pattern (96% confidence).',
    reading_kind: 'normal',
    reading_confidence: 96,
  },
  {
    id: '6b223b81380750c26f1cfd65',
    device_id: 'CC-1047',
    cow_name: 'Nandini',
    cow_tag: 'T-124',
    owner_name: 'Ramesh',
    zone: 'Bus Stand Lane, Ward 4',
    battery: 74,
    buzzer_active: true,
    plastic_detected: true,
    paired: true,
    last_seen: '2026-12-16T07:36:10.142Z',
    last_reading: 'Plastic-like chewing pattern detected (91% confidence).',
    reading_kind: 'plastic',
    reading_confidence: 91,
  },
  {
    id: '6b223b81380750c26f1cfd66',
    device_id: 'CC-1051',
    cow_name: 'Gowri',
    cow_tag: 'T-131',
    owner_name: 'Lakshmi',
    zone: 'Vegetable Market, Ward 2',
    battery: 91,
    buzzer_active: false,
    plastic_detected: false,
    paired: true,
    last_seen: '2026-12-16T07:39:09.383Z',
    last_reading: 'Normal fodder chewing pattern (96% confidence).',
    reading_kind: 'normal',
    reading_confidence: 96,
  },
  {
    id: '6b224078e06f187517460cc3',
    device_id: 'cc-122',
    cow_name: 'cattle',
    cow_tag: '1-022',
    owner_name: 'sidhu',
    zone: 'hebbal 3rd stage',
    battery: 100,
    buzzer_active: false,
    plastic_detected: false,
    paired: false,
    last_seen: '2026-12-16T07:40:39.856Z',
    last_reading: 'Band paired. Waiting for the first sensor reading.',
    reading_kind: 'paired',
  },
];

const SEED_ALERTS: AlertRecord[] = [
  {
    id: '6b2240173ec5ea916bce2056',
    collar_id: '6b223b81380750c26f1cfd66',
    device_id: 'CC-1051',
    cow_name: 'Gowri',
    owner_name: 'Lakshmi',
    zone: 'Vegetable Market, Ward 2',
    detected_type: 'plastic',
    confidence: 0.91,
    severity: 'high',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1051 on Gowri at Vegetable Market, Ward 2. The band buzzer is sounding.',
    chew_pressure: 208,
    moisture: 21,
    temperature_c: 38.4,
    acknowledged: false,
    acknowledged_at: null,
    created_date: '2026-12-16T07:39:03.987Z',
  },
  {
    id: '6b223f853536d8f2f560d179',
    collar_id: '6b223b81380750c26f1cfd66',
    device_id: 'CC-1051',
    cow_name: 'Gowri',
    owner_name: 'Lakshmi',
    zone: 'Vegetable Market, Ward 2',
    detected_type: 'plastic',
    confidence: 0.91,
    severity: 'high',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1051 on Gowri at Vegetable Market, Ward 2. The band buzzer is sounding.',
    chew_pressure: 208,
    moisture: 21,
    temperature_c: 38.4,
    acknowledged: false,
    acknowledged_at: null,
    created_date: '2026-12-16T07:36:37.854Z',
  },
  {
    id: '6b223f6acf984401031afe74',
    collar_id: '6b223b81380750c26f1cfd65',
    device_id: 'CC-1047',
    cow_name: 'Nandini',
    owner_name: 'Ramesh',
    zone: 'Bus Stand Lane, Ward 4',
    detected_type: 'plastic',
    confidence: 0.91,
    severity: 'high',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1047 on Nandini at Bus Stand Lane, Ward 4. The band buzzer is sounding.',
    chew_pressure: 208,
    moisture: 21,
    temperature_c: 38.4,
    acknowledged: false,
    acknowledged_at: null,
    created_date: '2026-12-16T07:36:10.343Z',
  },
  {
    id: '6b223f5415f5a799cd0aed93',
    collar_id: '6b223b81380750c26f1cfd65',
    device_id: 'CC-1047',
    cow_name: 'Nandini',
    owner_name: 'Ramesh',
    zone: 'Bus Stand Lane, Ward 4',
    detected_type: 'plastic',
    confidence: 0.91,
    severity: 'high',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1047 on Nandini at Bus Stand Lane, Ward 4. The band buzzer is sounding.',
    chew_pressure: 208,
    moisture: 21,
    temperature_c: 38.4,
    acknowledged: false,
    acknowledged_at: null,
    created_date: '2026-12-16T07:35:48.961Z',
  },
  {
    id: '6b223b8108886d76aebc4727',
    collar_id: '6b223b81380750c26f1cfd65',
    device_id: 'CC-1047',
    cow_name: 'Nandini',
    owner_name: 'Ramesh',
    zone: 'Bus Stand Lane, Ward 4',
    detected_type: 'plastic',
    confidence: 0.71,
    severity: 'medium',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1047 on Nandini at Bus Stand Lane, Ward 4. The band buzzer is sounding.',
    chew_pressure: 186,
    moisture: 24,
    temperature_c: 38.4,
    acknowledged: true,
    acknowledged_at: '2026-12-16T07:22:10.000Z',
    created_date: '2026-12-16T07:19:29.653Z',
  },
  {
    id: '6b223b8108886d76aebc4726',
    collar_id: '6b223b81380750c26f1cfd66',
    device_id: 'CC-1051',
    cow_name: 'Gowri',
    owner_name: 'Lakshmi',
    zone: 'Vegetable Market, Ward 2',
    detected_type: 'plastic',
    confidence: 0.88,
    severity: 'high',
    buzzer_fired: true,
    message:
      'Plastic detected by band CC-1051 on Gowri at Vegetable Market, Ward 2. The band buzzer is sounding.',
    chew_pressure: 214,
    moisture: 19,
    temperature_c: 38.6,
    acknowledged: false,
    acknowledged_at: null,
    created_date: '2026-12-16T07:19:29.653Z',
  },
];

export const severityStyles: Record<
  Severity,
  { chip: string; dot: string; color: string }
> = {
  high: {
    chip: 'border-red-500/35 bg-red-500/10 text-red-700',
    dot: 'bg-red-600',
    color: '#dc2626',
  },
  medium: {
    chip: 'border-amber-600/35 bg-amber-500/15 text-amber-800',
    dot: 'bg-amber-600',
    color: '#d97706',
  },
  low: {
    chip: 'border-teal-600/35 bg-teal-500/12 text-teal-800',
    dot: 'bg-teal-600',
    color: '#0d9488',
  },
};

export function formatConfidence(val: number | undefined | null): string {
  const n = Number(val);
  return Number.isFinite(n) ? `${Math.round(n * 100)}%` : '—';
}

export function formatDateTime(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(lang === 'kn' ? 'kn-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
}

export function formatRelativeTime(iso: string | null | undefined, t: Translations): string {
  if (!iso) return t.dash;
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return t.dash;
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return t.justNow;
  if (mins < 60) return t.minAgo(mins);
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return t.hrAgo(hrs);
  return t.dAgo(Math.round(hrs / 24));
}

export function localizeReading(collar: Collar, t: Translations): string {
  if (collar.reading_kind === 'paired') return t.readingPaired;
  if (collar.reading_kind === 'normal') return t.readingNormal(collar.reading_confidence ?? 96);
  if (collar.reading_kind === 'plastic') return t.readingPlastic(collar.reading_confidence ?? 91);
  if (collar.reading_kind === 'silenced') return t.readingSilenced;
  return collar.last_reading || t.monitor.noReadingYet;
}

export function localizeAlertMessage(alert: AlertRecord, t: Translations): string {
  return t.alertMessage(
    alert.device_id || t.dash,
    alert.cow_name || t.unknownAnimal,
    alert.zone || t.zoneUnknown,
  );
}

export interface ToastItem {
  id: number;
  kind: 'success' | 'warning' | 'error';
  title: string;
  description?: string;
}

interface DataContextValue {
  collars: Collar[];
  alerts: AlertRecord[];
  openAlertCount: number;
  pairCollar: (input: {
    device_id: string;
    cow_name: string;
    cow_tag?: string;
    owner_name?: string;
    zone?: string;
  }) => Collar;
  recordReading: (collarId: string, kind: 'plastic' | 'feed') => AlertRecord | null;
  silenceBuzzer: (collarId: string) => void;
  acknowledgeAlert: (alertId: string) => void;
  refresh: () => void;
  toasts: ToastItem[];
  pushToast: (kind: ToastItem['kind'], title: string, description?: string) => void;
  dismissToast: (id: number) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [collars, setCollars] = useState<Collar[]>(() =>
    loadFromStorage<Collar[]>(COLLARS_KEY, SEED_COLLARS),
  );
  const [alerts, setAlerts] = useState<AlertRecord[]>(() =>
    loadFromStorage<AlertRecord[]>(ALERTS_KEY, SEED_ALERTS),
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (kind: ToastItem['kind'], title: string, description?: string) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, kind, title, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    [],
  );

  const pairCollar = useCallback(
    (input: {
      device_id: string;
      cow_name: string;
      cow_tag?: string;
      owner_name?: string;
      zone?: string;
    }) => {
      const created: Collar = {
        id: `col-${Date.now()}`,
        device_id: input.device_id.trim(),
        cow_name: input.cow_name.trim(),
        cow_tag: input.cow_tag?.trim() || undefined,
        owner_name: input.owner_name?.trim() || undefined,
        zone: input.zone?.trim() || undefined,
        battery: 100,
        buzzer_active: false,
        plastic_detected: false,
        paired: true,
        last_seen: new Date().toISOString(),
        last_reading: 'Band paired. Waiting for the first sensor reading.',
        reading_kind: 'paired',
      };
      setCollars((prev) => {
        const next = [...prev, created].sort((a, b) =>
          a.cow_name.localeCompare(b.cow_name),
        );
        saveToStorage(COLLARS_KEY, next);
        return next;
      });
      return created;
    },
    [],
  );

  const recordReading = useCallback(
    (collarId: string, kind: 'plastic' | 'feed'): AlertRecord | null => {
      const now = new Date().toISOString();
      const target = collars.find((c) => c.id === collarId);
      if (!target) return null;

      if (kind === 'plastic') {
        const nextCollars = collars.map((c) =>
          c.id === collarId
            ? {
                ...c,
                buzzer_active: true,
                plastic_detected: true,
                last_seen: now,
                last_reading: 'Plastic-like chewing pattern detected (91% confidence).',
                reading_kind: 'plastic' as const,
                reading_confidence: 91,
              }
            : c,
        );
        setCollars(nextCollars);
        saveToStorage(COLLARS_KEY, nextCollars);

        const newAlert: AlertRecord = {
          id: `alt-${Date.now()}`,
          collar_id: target.id,
          device_id: target.device_id,
          cow_name: target.cow_name,
          owner_name: target.owner_name,
          zone: target.zone,
          detected_type: 'plastic',
          confidence: 0.91,
          severity: 'high',
          buzzer_fired: true,
          message: `Plastic detected by band ${target.device_id} on ${target.cow_name} at ${target.zone || 'zone unknown'}. The band buzzer is sounding.`,
          chew_pressure: 208,
          moisture: 21,
          temperature_c: 38.4,
          acknowledged: false,
          acknowledged_at: null,
          created_date: now,
        };
        setAlerts((prev) => {
          const next = [newAlert, ...prev];
          saveToStorage(ALERTS_KEY, next);
          return next;
        });
        return newAlert;
      }

      setCollars((prev) => {
        const next = prev.map((c) =>
          c.id === collarId
            ? {
                ...c,
                buzzer_active: false,
                plastic_detected: false,
                last_seen: now,
                last_reading: 'Normal fodder chewing pattern (96% confidence).',
                reading_kind: 'normal' as const,
                reading_confidence: 96,
              }
            : c,
        );
        saveToStorage(COLLARS_KEY, next);
        return next;
      });
      return null;
    },
    [collars],
  );

  const silenceBuzzer = useCallback((collarId: string) => {
    const now = new Date().toISOString();
    setCollars((prev) => {
      const next = prev.map((c) =>
        c.id === collarId
          ? {
              ...c,
              buzzer_active: false,
              last_seen: now,
              last_reading: 'Buzzer silenced by the owner.',
              reading_kind: 'silenced' as const,
            }
          : c,
      );
      saveToStorage(COLLARS_KEY, next);
      return next;
    });
  }, []);

  const acknowledgeAlert = useCallback((alertId: string) => {
    const now = new Date().toISOString();
    setAlerts((prev) => {
      const next = prev.map((a) =>
        a.id === alertId ? { ...a, acknowledged: true, acknowledged_at: now } : a,
      );
      saveToStorage(ALERTS_KEY, next);
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    setCollars(loadFromStorage<Collar[]>(COLLARS_KEY, SEED_COLLARS));
    setAlerts(loadFromStorage<AlertRecord[]>(ALERTS_KEY, SEED_ALERTS));
  }, []);

  const openAlertCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <DataContext.Provider
      value={{
        collars,
        alerts,
        openAlertCount,
        pairCollar,
        recordReading,
        silenceBuzzer,
        acknowledgeAlert,
        refresh,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

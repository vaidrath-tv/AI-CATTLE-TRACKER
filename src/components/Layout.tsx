import React, { useState } from 'react';
import { ArrowUpRight, Globe, Leaf, Menu, X } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { useData } from '../lib/data';

export type RoutePath =
  | '/'
  | '/monitor'
  | '/dashboard'
  | '/protection'
  | '/awareness'
  | '/reports';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, query?: string) => void;
  children: React.ReactNode;
}

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { openAlertCount, toasts, dismissToast } = useData();

  const navItems: { label: string; to: RoutePath }[] = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.monitor, to: '/monitor' },
    { label: t.nav.dashboard, to: '/dashboard' },
    { label: t.nav.protection, to: '/protection' },
    { label: t.nav.awareness, to: '/awareness' },
    { label: t.nav.reports, to: '/reports' },
  ];

  const handleLink = (e: React.MouseEvent, to: RoutePath) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(to);
  };

  return (
    <div className="relative flex min-h-screen flex-col text-foreground">
      {/* Bright full-bleed background of cattle wearing smart neck-band */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="/src/assets/images/cattle_wearing_band_bg_1797933590160.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="animate-bg-drift h-full w-full object-cover object-center opacity-100"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,252,246,0.22) 0%, rgba(255,255,255,0.14) 45%, rgba(244,249,246,0.28) 100%)',
          }}
        />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/65 bg-white/82 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
        <div className="page-shell flex h-[72px] items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-lg font-semibold tracking-tight text-foreground whitespace-nowrap">
                {t.brand}
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground whitespace-nowrap">
                {t.brandSub}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = currentPath === item.to;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => handleLink(e, item.to)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-secondary text-primary'
                      : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {item.to === '/monitor' && openAlertCount > 0 && (
                    <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-none text-white tabular-nums">
                      {openAlertCount}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions: Language Switcher + Live Monitor CTA + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full border border-border bg-secondary/70 p-0.5"
            >
              <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                  lang === 'en'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('kn')}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                  lang === 'kn'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <a
              href="/monitor"
              onClick={(e) => handleLink(e, '/monitor')}
              className="hidden shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground whitespace-nowrap transition-colors hover:bg-primary/90 sm:inline-flex"
            >
              {t.ctaLiveMonitor}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav className="page-shell flex flex-col py-3">
              {navItems.map((item) => {
                const active = currentPath === item.to;
                return (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={(e) => handleLink(e, item.to)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-secondary text-primary'
                        : 'text-foreground/85 hover:bg-secondary/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.to === '/monitor' && openAlertCount > 0 && (
                      <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-bold leading-none text-white tabular-nums">
                        {openAlertCount}
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="/monitor"
                onClick={(e) => handleLink(e, '/monitor')}
                className="mt-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                {t.ctaLiveMonitor}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 mt-20 border-t border-white/15 bg-[#162a4a]/92 backdrop-blur-md text-slate-100">
        <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-heading text-lg font-semibold text-white">
                {t.brand}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footerDesc}
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.14em] text-slate-400">
              {t.footerProjectTag}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-white">
              {t.footerPlatform}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.slice(1).map((item) => (
                <li key={item.to}>
                  <a
                    href={item.to}
                    onClick={(e) => handleLink(e, item.to)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-white">
              {t.footerTakeAction}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {t.footerActionDesc}
            </p>
            <a
              href="/awareness"
              onClick={(e) => handleLink(e, '/awareness')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:underline"
            >
              {t.footerCampaignLink}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="page-shell flex flex-col gap-2 py-6 text-xs text-slate-300/80 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {t.footerCopyright}
            </span>
            <span>{t.footerDisclaimer}</span>
          </div>
        </div>
      </footer>

      {/* Toast stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-[60] flex w-[min(360px,calc(100vw-2.5rem))] flex-col gap-2">
          {toasts.map((toast) => {
            const borderClass =
              toast.kind === 'warning' || toast.kind === 'error'
                ? 'border-destructive/40 bg-white/95 text-foreground'
                : 'border-safe/35 bg-white/95 text-foreground';
            return (
              <div
                key={toast.id}
                role="status"
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md ${borderClass}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{toast.title}</p>
                  {toast.description && (
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss"
                  className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

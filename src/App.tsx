/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LanguageProvider } from './lib/i18n';
import { DataProvider } from './lib/data';
import { Layout, type RoutePath } from './components/Layout';
import { Home } from './pages/Home';
import { Monitor } from './pages/Monitor';
import { Dashboard } from './pages/Dashboard';
import { Protection } from './pages/Protection';
import { Awareness } from './pages/Awareness';
import { Reports } from './pages/Reports';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/monitor',
  '/dashboard',
  '/protection',
  '/awareness',
  '/reports',
];

function parseRoute(): { path: RoutePath; reportId: string | null } {
  const pathname = window.location.pathname as RoutePath;
  const path = VALID_PATHS.includes(pathname) ? pathname : '/';
  const params = new URLSearchParams(window.location.search);
  return { path, reportId: params.get('id') };
}

function AppRouter() {
  const [route, setRoute] = useState<{ path: RoutePath; reportId: string | null }>(
    () => parseRoute(),
  );

  useEffect(() => {
    const onPop = () => setRoute(parseRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (path: RoutePath, reportId?: string) => {
    const url = reportId ? `${path}?id=${encodeURIComponent(reportId)}` : path;
    window.history.pushState({}, '', url);
    setRoute({ path, reportId: reportId || null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout currentPath={route.path} onNavigate={navigate}>
      {route.path === '/' && <Home onNavigate={navigate} />}
      {route.path === '/monitor' && <Monitor onNavigate={navigate} />}
      {route.path === '/dashboard' && <Dashboard onNavigate={navigate} />}
      {route.path === '/protection' && <Protection onNavigate={navigate} />}
      {route.path === '/awareness' && <Awareness onNavigate={navigate} />}
      {route.path === '/reports' && (
        <Reports initialAlertId={route.reportId} onNavigate={navigate} />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <AppRouter />
      </DataProvider>
    </LanguageProvider>
  );
}

import { Router, Outlet, createMemoryHistory } from '@fluixi/start/router';
import { Suspense } from '@fluixi/core';
import { AppearanceProvider, fluixiSkin } from '@fluixi-ui/theme';
import { routes } from 'virtual:fluixi-routes';
import { ACCENTS } from './lib/accents.js';

function RootLayout() {
  return (
    <AppearanceProvider
      skins={[{ ...fluixiSkin, load: undefined }]}
      accents={ACCENTS}
      storagePrefix="fluixi-icons-docs"
      colorScheme={{ storageKey: 'fluixi-icons-docs-theme', themeColor: { light: '#ffffff', dark: '#0d1117' } }}
    >
      <Suspense fallback={<div />}>
        <Outlet />
      </Suspense>
    </AppearanceProvider>
  );
}

export const appRoutes = [{ path: '/', component: RootLayout, children: routes as any }];

export default function App(props?: { url?: string }) {
  const history = typeof window === 'undefined' ? createMemoryHistory(props?.url ?? '/') : undefined;
  return <Router routes={appRoutes as any} history={history as any} />;
}

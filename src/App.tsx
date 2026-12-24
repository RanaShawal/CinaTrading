/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TradingProvider, useTrading } from './context/TradingContext';
import { AdminConsolePage } from './pages/AdminConsolePage';
import { ApiDocsPage } from './pages/ApiDocsPage';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { LandingPage } from './pages/LandingPage';
import { TradingTerminalPage } from './pages/TradingTerminalPage';

function AppRouter() {
  const { route } = useTrading();

  switch (route) {
    case 'terminal':
      return <TradingTerminalPage />;
    case 'portal':
      return <ClientPortalPage />;
    case 'admin':
      return <AdminConsolePage />;
    case 'api':
      return <ApiDocsPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <TradingProvider>
      <AppRouter />
    </TradingProvider>
  );
}

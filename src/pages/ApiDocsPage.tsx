import { useState } from 'react';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { useTrading } from '../context/TradingContext';
import { API_ENDPOINTS, JURISDICTIONS } from '../data/seedData';
import type { OrderSide } from '../types/trading';

export function ApiDocsPage() {
  const { instruments, placeOrder } = useTrading();
  const [activeId, setActiveId] = useState(API_ENDPOINTS[0].id);
  const [responses, setResponses] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    API_ENDPOINTS.forEach((ep) => {
      initial[ep.id] = ep.defaultResponse;
    });
    return initial;
  });

  const activeEndpoint = API_ENDPOINTS.find((ep) => ep.id === activeId) ?? API_ENDPOINTS[0];

  const handleSendRequest = () => {
    if (activeEndpoint.id === 'sim-order') {
      const result = placeOrder({
        symbol: 'EUR/USD',
        side: 'BUY' as OrderSide,
        type: 'Market',
        lots: 1.0,
      });
      const responseObj = {
        status: 'FILLED_SIMULATED',
        execId: result.execId ?? 'ACK-94015',
        venue: 'SIM-SANDBOX-01',
        fillPrice: result.fillPrice ?? 1.08426,
        slippagePips: 0.0,
      };
      setResponses((prev) => ({
        ...prev,
        [activeEndpoint.id]: JSON.stringify(responseObj, null, 2),
      }));
      return;
    }

    if (activeEndpoint.id === 'quotes') {
      const eur = instruments.find((i) => i.symbol === 'EUR/USD') ?? instruments[0];
      const responseObj = {
        symbol: eur.symbol,
        bid: eur.bid,
        ask: eur.ask,
        spreadPips: 0.6,
        feed: 'SIM-SANDBOX-01',
      };
      setResponses((prev) => ({
        ...prev,
        [activeEndpoint.id]: JSON.stringify(responseObj, null, 2),
      }));
      return;
    }

    const pk = JURISDICTIONS.find((j) => j.code === 'PK') ?? JURISDICTIONS[0];
    const responseObj = {
      country: pk.code,
      launchStatus: 'NOT_APPROVED',
      liveFxEnabled: false,
      demoConfigurable: true,
      regulators: ['SBP', 'SECP'],
    };
    setResponses((prev) => ({
      ...prev,
      [activeEndpoint.id]: JSON.stringify(responseObj, null, 2),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <WorkspaceHeader
        activeRoute="api"
        modeLabel="Sandbox API Only"
        contextCode="v1.0-SANDBOX"
      />

      {/* API Base URL & Security Strip */}
      <section
        aria-label="API environment configuration"
        className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-xl py-gutter-md"
      >
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-body text-label-md font-medium text-light-on-surface-variant">
              Sandbox Base URL:
            </span>
            <code className="font-mono text-mono-md px-2 py-0.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface">
              https://api-sandbox.cinatrading.example/v1
            </code>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Provider credentials stay server-side in the Credentials Vault—never exposed in client responses.
          </span>
        </div>
      </section>

      {/* Main 3-Column API Reference */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Sidebar: Endpoints (3 cols) */}
        <aside
          aria-label="API endpoints"
          className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col"
        >
          <div className="p-gutter-lg border-b border-light-outline-variant">
            <h1 className="font-headline text-title-md font-semibold text-light-on-surface">
              CinaTrading API
            </h1>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              REST, WebSocket &amp; FIX 4.4
            </span>
          </div>
          <div className="divide-y divide-light-outline-variant">
            {API_ENDPOINTS.map((ep) => {
              const active = ep.id === activeId;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => setActiveId(ep.id)}
                  className={`w-full text-left px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-light-surface-variant border-l-2 border-light-primary'
                      : 'hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-headline text-label-lg font-semibold text-light-on-surface">
                      {ep.title}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                      {ep.method} {ep.path}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center: Endpoint Specification (5 cols) */}
        <section
          aria-label="Endpoint documentation"
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="font-body text-label-sm font-semibold px-2 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant">
                {activeEndpoint.method}
              </span>
              <code className="font-mono text-mono-md text-light-on-surface">
                {activeEndpoint.path}
              </code>
            </div>
            <h2 className="font-headline text-headline-md font-semibold text-light-on-surface">
              {activeEndpoint.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {activeEndpoint.desc}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
              Parameters
            </h3>
            <div className="w-full overflow-x-auto border border-light-outline-variant">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                      Field
                    </th>
                    <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                      Type
                    </th>
                    <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {activeEndpoint.params.map(([field, type, description]) => (
                    <tr key={field}>
                      <td className="px-3 py-2 font-mono text-mono-sm text-light-on-surface">
                        {field}
                      </td>
                      <td className="px-3 py-2 font-mono text-mono-sm text-light-on-surface-variant">
                        {type}
                      </td>
                      <td className="px-3 py-2 font-body text-body-sm text-light-on-surface-variant">
                        {description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Real-money execution endpoints return{' '}
              <code className="font-mono">403 JURISDICTION_NOT_APPROVED</code> until compliance and liquidity-provider checks pass.
            </p>
          </div>
        </section>

        {/* Right: Interactive Sandbox Tester (4 cols) */}
        <aside
          aria-label="Sandbox API tester"
          className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
              Sandbox Request
            </h3>
            <button
              type="button"
              onClick={handleSendRequest}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
            >
              Send Request
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
              Payload
            </span>
            <pre className="p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface overflow-x-auto">
              {activeEndpoint.defaultRequest}
            </pre>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
              Verified Sandbox Response
            </span>
            <pre className="p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-primary overflow-x-auto">
              {responses[activeEndpoint.id]}
            </pre>
          </div>
        </aside>
      </main>
    </div>
  );
}

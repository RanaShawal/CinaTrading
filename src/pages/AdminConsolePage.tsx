import { useState } from 'react';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { useTrading } from '../context/TradingContext';
import { JURISDICTIONS, LIQUIDITY_PROVIDERS } from '../data/seedData';
import type { AuditQueueItem } from '../types/trading';

export function AdminConsolePage() {
  const { auditQueue, updateAuditItemStatus } = useTrading();
  const [activeTab, setActiveTab] = useState<'jurisdiction' | 'lp' | 'revenue' | 'audit'>(
    'jurisdiction'
  );
  const [selectedCode, setSelectedCode] = useState('PK');

  const selectedJurisdiction =
    JURISDICTIONS.find((j) => j.code === selectedCode) ?? JURISDICTIONS[0];

  const badgeToneClass = (tone: AuditQueueItem['badgeTone']) => {
    if (tone === 'warning') {
      return 'bg-warning-container text-on-warning-container';
    }
    if (tone === 'error') {
      return 'bg-light-error-container text-light-on-error-container';
    }
    return 'bg-light-surface-variant text-light-primary';
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <WorkspaceHeader
        activeRoute="admin"
        modeLabel="Demo / Simulated Execution"
        contextCode="OPS-SENIOR-ADMIN"
        contextSublabel="Maker-Checker"
      />

      {/* Operations KPI Strip */}
      <section
        aria-label="Brokerage operations summary"
        className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-xl py-gutter-md"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-center">
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
              Global Default Status
            </span>
            <span className="font-headline text-title-md font-semibold text-light-error">
              NOT APPROVED (Live Locked)
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
              LP Sandbox Gateways
            </span>
            <span className="font-mono text-mono-md text-light-primary">
              2 Connected (Sandbox Only)
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
              Pending Maker-Checker
            </span>
            <span className="font-mono text-mono-md text-light-on-surface">
              {auditQueue.length} Dual-Control Items
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
              Config Audit Trail
            </span>
            <span className="font-mono text-mono-md text-light-on-surface">
              Immutable v2026.12
            </span>
          </div>
        </div>
      </section>

      {/* Main Admin Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="w-full border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
          {/* Operational Desk Tabs */}
          <div
            role="tablist"
            aria-label="Operational dashboards"
            className="flex items-center border-b border-light-outline-variant bg-light-surface-container-low px-gutter-md gap-1 overflow-x-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'jurisdiction'}
              onClick={() => setActiveTab('jurisdiction')}
              className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                activeTab === 'jurisdiction'
                  ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Compliance &amp; Jurisdictions
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'lp'}
              onClick={() => setActiveTab('lp')}
              className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                activeTab === 'lp'
                  ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Liquidity Providers
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'revenue'}
              onClick={() => setActiveTab('revenue')}
              className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                activeTab === 'revenue'
                  ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Finance &amp; Revenue
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'audit'}
              onClick={() => setActiveTab('audit')}
              className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                activeTab === 'audit'
                  ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Maker-Checker &amp; Audit
            </button>
          </div>

          {/* Panel 1: Compliance & Jurisdictions */}
          {activeTab === 'jurisdiction' && (
            <div
              role="tabpanel"
              className="p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
            >
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h1 className="font-headline text-headline-md font-semibold text-light-on-surface">
                    Global Jurisdiction Registry
                  </h1>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    Click row to inspect rules
                  </span>
                </div>

                <div className="w-full overflow-x-auto border border-light-outline-variant">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                      <tr>
                        <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                          Country
                        </th>
                        <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                          Launch Status
                        </th>
                        <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                          Live FX/CFD
                        </th>
                        <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                          Demo Mode
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      {JURISDICTIONS.map((jur) => {
                        const active = jur.code === selectedCode;
                        return (
                          <tr
                            key={jur.code}
                            onClick={() => setSelectedCode(jur.code)}
                            className={`cursor-pointer transition-colors duration-state-change ${
                              active ? 'bg-light-surface-variant' : 'hover:bg-light-surface-container-low'
                            }`}
                          >
                            <td className="px-3 py-2.5 font-headline text-label-lg font-semibold text-light-on-surface">
                              {jur.shortName}
                            </td>
                            <td className="px-3 py-2.5 font-body text-label-sm font-semibold text-light-error">
                              {jur.status}
                            </td>
                            <td className="px-3 py-2.5 font-body text-label-sm text-light-on-surface-variant">
                              {jur.live}
                            </td>
                            <td className="px-3 py-2.5 font-body text-label-sm text-light-on-surface">
                              {jur.demo}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Inspector */}
              <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                  <div className="flex flex-col">
                    <h2 className="font-headline text-title-md font-semibold text-light-on-surface">
                      {selectedJurisdiction.name}
                    </h2>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {selectedJurisdiction.reg}
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container border border-light-outline-variant font-body text-label-sm font-semibold whitespace-nowrap shrink-0">
                    {selectedJurisdiction.status}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex justify-between gap-gutter-sm py-1 border-b border-light-outline-variant">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Legal Entity
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface text-right">
                      {selectedJurisdiction.entity}
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm py-1 border-b border-light-outline-variant">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Leverage Cap
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface text-right">
                      {selectedJurisdiction.lev}
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm py-1 border-b border-light-outline-variant">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Payment &amp; Remittance
                    </span>
                    <span className="font-body text-label-sm font-semibold text-light-error text-right">
                      {selectedJurisdiction.pay}
                    </span>
                  </div>
                  <div className="flex justify-between gap-gutter-sm py-1">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Marketing &amp; Solicitation
                    </span>
                    <span className="font-body text-label-sm font-semibold text-light-error text-right">
                      {selectedJurisdiction.mkt}
                    </span>
                  </div>
                </div>

                <div className="p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {selectedJurisdiction.note}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Panel 2: Liquidity Providers */}
          {activeTab === 'lp' && (
            <div role="tabpanel" className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md font-semibold text-light-on-surface">
                  Liquidity Provider Registry &amp; Gateways
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Provider-independent adapters • Credentials masked in vault
                </span>
              </div>
              <div className="w-full overflow-x-auto border border-light-outline-variant">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                        Adapter ID
                      </th>
                      <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                        Protocol
                      </th>
                      <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Latency
                      </th>
                      <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Failover Priority
                      </th>
                      <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Environment
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {LIQUIDITY_PROVIDERS.map((lp) => (
                      <tr key={lp.id} className="hover:bg-light-surface-container-low">
                        <td className="px-3 py-2.5 font-mono text-mono-md">{lp.id}</td>
                        <td className="px-3 py-2.5 font-body text-body-md">{lp.protocol}</td>
                        <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums text-light-primary">
                          {lp.latencyMs} ms
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-mono-md">
                          {lp.failoverPriority}
                        </td>
                        <td className="px-3 py-2.5 text-right font-body text-label-sm font-semibold text-light-primary">
                          {lp.environment}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Panel 3: Finance & Revenue */}
          {activeTab === 'revenue' && (
            <div role="tabpanel" className="p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              <div className="p-gutter-lg border border-light-outline-variant rounded-sm bg-light-surface-container-low flex flex-col gap-1">
                <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                  Gross Simulated Revenue
                </span>
                <span className="font-mono text-mono-lg font-bold tabular-nums text-light-on-surface">
                  $14,820.00
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Spreads + Commissions + Financing
                </span>
              </div>
              <div className="p-gutter-lg border border-light-outline-variant rounded-sm bg-light-surface-container-low flex flex-col gap-1">
                <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                  Partner &amp; Operational Costs
                </span>
                <span className="font-mono text-mono-lg font-bold tabular-nums text-light-error">
                  -$6,410.00
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  LP Routing + Payment + Infra
                </span>
              </div>
              <div className="p-gutter-lg border border-light-outline-variant rounded-sm bg-light-surface-variant flex flex-col gap-1">
                <span className="font-body text-label-sm font-medium text-light-primary">
                  Net Simulated Margin
                </span>
                <span className="font-mono text-mono-lg font-bold tabular-nums text-light-primary">
                  $8,410.00
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  All partner costs explicitly separated
                </span>
              </div>
            </div>
          )}

          {/* Panel 4: Maker-Checker & Audit */}
          {activeTab === 'audit' && (
            <div role="tabpanel" className="p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md font-semibold text-light-on-surface">
                Maker-Checker Approval Queue
              </h2>
              <div className="border border-light-outline-variant rounded-sm divide-y divide-light-outline-variant">
                {auditQueue.map((item) => (
                  <div
                    key={item.id}
                    className="p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-label-lg font-semibold text-light-on-surface">
                        {item.title}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {item.detail} • Updated {item.updatedAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className={`font-body text-label-sm font-semibold px-2 py-0.5 rounded-sm border border-light-outline-variant whitespace-nowrap ${badgeToneClass(
                          item.badgeTone
                        )}`}
                      >
                        {item.status}
                      </span>
                      {item.status !== 'Logged for Review' && (
                        <button
                          type="button"
                          onClick={() => updateAuditItemStatus(item.id, 'Logged for Review', 'neutral')}
                          className="px-2 py-0.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface font-body text-label-sm font-semibold whitespace-nowrap cursor-pointer"
                        >
                          Log Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

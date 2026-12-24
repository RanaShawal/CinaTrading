import { useState } from 'react';
import { BarChart3, ExternalLink, Lock } from 'lucide-react';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { useTrading } from '../context/TradingContext';
import { formatUsd } from '../data/seedData';

export function ClientPortalPage() {
  const {
    navigate,
    balance,
    equity,
    unrealizedPnl,
    totalRealizedPnl,
    totalCommission,
    marginLevel,
    resetDemoAccount,
    lastResetNotice,
  } = useTrading();

  const [activeTab, setActiveTab] = useState<'funding' | 'kyc' | 'statements'>('funding');
  const grossSimPnl = totalRealizedPnl + unrealizedPnl;
  const swapEstimate = -7.0;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Desktop Workspace Header */}
      <WorkspaceHeader
        activeRoute="portal"
        modeLabel="Demo / Simulated Execution"
        contextCode="DEMO-USD-100K"
        contextSublabel="Sandbox"
        hideOnMobile
      />

      {/* Mobile Account Top Bar (matching CinaTrading_Mobile___Account.html) */}
      <header className="md:hidden sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-gutter-sm cursor-pointer"
        >
          <div className="w-7 h-7 rounded-sm bg-light-primary flex items-center justify-center text-light-on-primary">
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="font-headline text-title-md font-semibold text-light-on-surface">
            CinaTrading
          </span>
        </button>

        <span
          role="status"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-warning-container text-on-warning-container border border-light-outline-variant"
        >
          <span className="font-body text-label-sm font-semibold uppercase">Demo / Sim</span>
        </span>
      </header>

      {/* ==================== MOBILE ACCOUNT LAYOUT (< md) ==================== */}
      <main className="md:hidden flex-1 flex flex-col gap-gutter-md p-gutter-lg pb-24 w-full">
        {/* Simulated Equity Summary Card */}
        <section
          aria-label="Simulated account summary"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h1 className="font-headline text-title-md font-semibold text-light-on-surface">
              DEMO-USD-100K
            </h1>
            <span className="font-body text-label-sm font-semibold px-2 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant">
              Active Demo
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-body text-label-sm text-light-on-surface-variant">
              Simulated Equity
            </span>
            <span className="font-headline text-display-lg-mobile font-bold tabular-nums text-light-on-surface">
              {formatUsd(equity)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex flex-col">
              <span className="font-body text-label-sm text-light-on-surface-variant">Balance</span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatUsd(balance)}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Margin Level
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-primary">
                {marginLevel === null
                  ? '—'
                  : `${marginLevel.toLocaleString('en-US', {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}%`}
              </span>
            </div>
          </div>
        </section>

        {/* Live Account Lock Notice */}
        <section
          aria-label="Jurisdiction status"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-title-md font-semibold text-light-on-surface">
              Live Trading Status
            </span>
            <span className="font-body text-label-sm font-semibold px-2 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container border border-light-outline-variant whitespace-nowrap">
              Not Approved
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Real-money deposits, withdrawals, and live FX/CFD execution remain disabled until jurisdiction and regulatory approvals are verified.
          </p>
        </section>

        {/* Demo Balance Action */}
        <section
          aria-label="Demo controls"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm"
        >
          <span className="font-headline text-title-md font-semibold text-light-on-surface">
            Simulated Funds
          </span>
          <button
            type="button"
            onClick={resetDemoAccount}
            className="w-full py-2 rounded-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change font-body text-label-lg font-semibold cursor-pointer"
          >
            Reset Demo Balance to $100,000
          </button>
          {lastResetNotice && (
            <p className="font-body text-body-sm text-light-primary">{lastResetNotice}</p>
          )}
        </section>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav activeTab="portal" />

      {/* ==================== DESKTOP CLIENT PORTAL LAYOUT (>= md) ==================== */}
      <div className="hidden md:flex flex-col flex-1">
        {/* Portal Summary Strip */}
        <section
          aria-label="Client portal summary"
          className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-xl py-gutter-md"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-center">
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Simulated Equity
              </span>
              <span className="font-mono text-mono-lg font-bold tabular-nums text-light-on-surface">
                {formatUsd(equity)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Account Mode
              </span>
              <span className="font-headline text-title-md font-semibold text-light-on-surface">
                Demo Educational Only
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Real-Money Funding
              </span>
              <span className="font-headline text-title-md font-semibold text-light-error">
                Disabled (Not Approved)
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Client Agreement / Risk Disclosure
              </span>
              <span className="font-mono text-mono-md text-light-primary">
                v1.0-SANDBOX Signed
              </span>
            </div>
          </div>
        </section>

        {/* Main Portal Workspace */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left / Center Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg">
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg font-semibold text-light-on-surface">
                  CinaTrading Client Portal
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Manage simulated trading accounts, review jurisdiction eligibility, and inspect transparent execution statements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('terminal')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Open Trading Terminal
              </button>
            </div>

            {/* Accounts Table */}
            <section
              aria-label="Trading accounts"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm"
            >
              <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
                <h2 className="font-headline text-title-md font-semibold text-light-on-surface">
                  Trading Accounts
                </h2>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Real-money accounts locked by default
                </span>
              </div>
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 text-light-on-surface-variant font-body text-label-md font-medium">
                        Account ID
                      </th>
                      <th scope="col" className="px-4 py-2.5 text-light-on-surface-variant font-body text-label-md font-medium">
                        Classification
                      </th>
                      <th scope="col" className="px-4 py-2.5 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Max Leverage
                      </th>
                      <th scope="col" className="px-4 py-2.5 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Balance
                      </th>
                      <th scope="col" className="px-4 py-2.5 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change">
                      <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface">
                        DEMO-USD-100K
                      </td>
                      <td className="px-4 py-3 font-body text-body-md text-light-on-surface">
                        Simulated Multi-Asset (Spot FX, Rolling FX, Futures)
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                        30:1
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums text-light-on-surface">
                        {formatUsd(balance)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant font-body text-label-sm font-semibold whitespace-nowrap">
                          Active Demo
                        </span>
                      </td>
                    </tr>
                    <tr className="bg-light-surface-container-low">
                      <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface-variant">
                        LIVE-USD-001
                      </td>
                      <td className="px-4 py-3 font-body text-body-md text-light-on-surface-variant">
                        Live Institutional Execution Account
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums text-light-on-surface-variant">
                        —
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums text-light-on-surface-variant">
                        $0.00
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container border border-light-outline-variant font-body text-label-sm font-semibold whitespace-nowrap">
                          Not Approved
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Interactive Portal Tabs */}
            <section
              aria-label="Account management sections"
              className="w-full border border-light-outline-variant bg-light-surface-container-lowest rounded-sm"
            >
              <div
                role="tablist"
                aria-label="Portal sections"
                className="flex items-center border-b border-light-outline-variant bg-light-surface-container-low px-gutter-md gap-1 overflow-x-auto"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'funding'}
                  onClick={() => setActiveTab('funding')}
                  className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'funding'
                      ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Funding &amp; Demo Top-Up
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'kyc'}
                  onClick={() => setActiveTab('kyc')}
                  className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'kyc'
                      ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  KYC &amp; Agreements
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'statements'}
                  onClick={() => setActiveTab('statements')}
                  className={`px-3 py-2.5 border-b-2 whitespace-nowrap font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
                    activeTab === 'statements'
                      ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Execution Statements
                </button>
              </div>

              {activeTab === 'funding' && (
                <div role="tabpanel" className="p-gutter-lg flex flex-col gap-gutter-lg">
                  <div className="p-gutter-md rounded-sm bg-warning-container border border-light-outline-variant text-on-warning-container flex items-start gap-gutter-md">
                    <Lock className="w-[18px] h-[18px] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <span className="font-body text-label-lg font-semibold">
                        Real-Money Deposits &amp; Withdrawals Disabled
                      </span>
                      <p className="font-body text-body-sm text-pretty">
                        Payment rails and cross-border remittances remain disabled until your jurisdiction achieves Authorized &amp; Approved status and banking partners are verified.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md border border-light-outline-variant rounded-sm bg-light-surface-container-low">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-headline text-title-md font-semibold text-light-on-surface">
                        Reset Simulated Balance
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Restore DEMO-USD-100K virtual funds to $100,000.00 for strategy testing.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={resetDemoAccount}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
                    >
                      Reset to $100,000.00
                    </button>
                  </div>
                  {lastResetNotice && (
                    <p className="font-body text-body-sm text-light-primary">{lastResetNotice}</p>
                  )}
                </div>
              )}

              {activeTab === 'kyc' && (
                <div role="tabpanel" className="p-gutter-lg">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="p-gutter-md border border-light-outline-variant rounded-sm bg-light-surface-container-low flex flex-col gap-1">
                      <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                        Residency &amp; Citizenship Check
                      </span>
                      <span className="font-body text-label-lg font-semibold text-light-on-surface">
                        Demo Sandbox Declaration
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Full KYC / AML verification required prior to any live onboarding.
                      </span>
                    </div>
                    <div className="p-gutter-md border border-light-outline-variant rounded-sm bg-light-surface-container-low flex flex-col gap-1">
                      <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                        Client Agreement &amp; Risk Disclosure
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface">
                        Version 1.0-DEMO
                      </span>
                      <span className="font-body text-body-sm text-light-primary">
                        Acknowledged (Simulated Use Only)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'statements' && (
                <div role="tabpanel" className="p-gutter-lg">
                  <div className="w-full overflow-x-auto border border-light-outline-variant rounded-sm">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <tr>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Statement Period
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Gross Sim P&amp;L
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Commission
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Swap
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        <tr>
                          <td className="px-3 py-2.5 font-mono text-mono-md">Dec 2026 (MTD)</td>
                          <td
                            className={`px-3 py-2.5 text-right font-mono text-mono-md tabular-nums ${
                              grossSimPnl >= 0 ? 'text-light-primary' : 'text-light-error'
                            }`}
                          >
                            {formatUsd(grossSimPnl, true)}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                            {formatUsd(-totalCommission)}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                            {formatUsd(swapEstimate)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Column (4 cols): Jurisdiction & Compliance Guardrails */}
          <aside
            aria-label="Jurisdiction and compliance status"
            className="lg:col-span-4 flex flex-col gap-gutter-lg"
          >
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                <h2 className="font-headline text-title-md font-semibold text-light-on-surface">
                  Jurisdiction Guardrails
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container border border-light-outline-variant font-body text-label-sm font-semibold whitespace-nowrap">
                  Default: Not Approved
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between py-1 border-b border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Live Spot FX
                  </span>
                  <span className="font-body text-label-sm font-semibold text-light-error">
                    Disabled
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Live Rolling FX / CFDs
                  </span>
                  <span className="font-body text-label-sm font-semibold text-light-error">
                    Disabled
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Live Futures
                  </span>
                  <span className="font-body text-label-sm font-semibold text-light-error">
                    Disabled
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Demo Educational Mode
                  </span>
                  <span className="font-body text-label-sm font-semibold text-light-primary">
                    Enabled (Sandbox)
                  </span>
                </div>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty pt-gutter-sm border-t border-light-outline-variant">
                CinaTrading does not claim any regulatory licence or live liquidity-provider partnership in this environment.
              </p>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

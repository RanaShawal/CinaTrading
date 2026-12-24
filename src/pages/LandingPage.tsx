import {
  ArrowRight,
  BarChart3,
  CandlestickChart,
  ClipboardCheck,
  FlaskConical,
  Globe,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import { formatPrice } from '../data/seedData';

export function LandingPage() {
  const { instruments, navigate, setActiveSymbol } = useTrading();
  const featuredSymbols = ['EUR/USD', 'XAU/USD', 'ES1!'];
  const featured = instruments.filter((i) => featuredSymbols.includes(i.symbol));

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Public Site Navigation */}
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-xl py-gutter-md">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-sm bg-light-primary flex items-center justify-center text-light-on-primary shrink-0">
              <BarChart3 className="w-[18px] h-[18px]" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md font-semibold text-light-on-surface leading-none whitespace-nowrap">
                CinaTrading
              </span>
              <span className="font-body text-label-sm font-medium text-light-on-surface-variant whitespace-nowrap">
                Trade Smarter. Trade Globally.
              </span>
            </div>
          </button>

          <nav aria-label="Primary website navigation" className="hidden md:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => scrollToSection('architecture')}
              className="font-body text-label-lg font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('ecosystem')}
              className="font-body text-label-lg font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              Ecosystem
            </button>
            <button
              type="button"
              onClick={() => navigate('api')}
              className="font-body text-label-lg font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              API Docs
            </button>
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="font-body text-label-lg font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              Compliance
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => navigate('portal')}
              className="inline-flex items-center justify-center px-3 py-2 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
            >
              Client Portal
            </button>
            <button
              type="button"
              onClick={() => navigate('terminal')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
            >
              Launch Demo Terminal
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        aria-label="Platform overview"
        className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-xl py-section"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-section items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-warning-container text-on-warning-container border border-light-outline-variant"
            >
              <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-body text-label-sm font-semibold uppercase tracking-wider">
                Simulated Sandbox Release • Real-Money Disabled
              </span>
            </span>

            <h1 className="font-headline text-display-lg font-bold text-light-on-surface text-balance">
              Trade Smarter. Trade Globally.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              CinaTrading is an independent Forex and multi-asset brokerage technology platform engineered for institutional liquidity connectivity, jurisdiction-gated compliance, and transparent execution reporting.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('terminal')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
              >
                <CandlestickChart className="w-4 h-4 shrink-0" aria-hidden="true" />
                Open Simulated Terminal
              </button>
              <button
                type="button"
                onClick={() => navigate('api')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change font-body text-label-lg font-semibold whitespace-nowrap cursor-pointer"
              >
                Read CinaTrading API
              </button>
            </div>
          </div>

          {/* Right Hero Card: Live Sandbox Reference Snapshot */}
          <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                <span className="font-headline text-title-md font-semibold text-light-on-surface">
                  Sandbox Market Feed
                </span>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                SIM-SANDBOX-01
              </span>
            </div>

            <div className="divide-y divide-light-outline-variant bg-light-surface-container-lowest border border-light-outline-variant">
              {featured.map((inst) => (
                <button
                  key={inst.symbol}
                  type="button"
                  onClick={() => {
                    setActiveSymbol(inst.symbol);
                    navigate('terminal');
                  }}
                  className="w-full px-gutter-md py-gutter-sm flex items-center justify-between text-left hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                >
                  <div className="flex flex-col">
                    <span className="font-headline text-label-lg font-semibold text-light-on-surface">
                      {inst.symbol}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {inst.shortDesc}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                      {formatPrice(inst.bid, inst)} / {formatPrice(inst.ask, inst)}
                    </span>
                    <span
                      className={`font-mono text-mono-sm tabular-nums ${
                        inst.positive ? 'text-light-primary' : 'text-light-error'
                      }`}
                    >
                      {inst.change}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Quotes above reflect simulated reference feeds. All countries default to NOT APPROVED for live trading until regulatory clearance.
            </p>
          </div>
        </div>
      </section>

      {/* Core Architecture Pillars (2x2 Quant Grid) */}
      <section
        id="architecture"
        aria-label="Brokerage architecture pillars"
        className="max-w-[1440px] w-full mx-auto px-gutter-xl py-section flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-lg font-semibold text-light-on-surface">
            Brokerage Infrastructure Pillars
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Modular architecture separating simulated execution, institutional liquidity adapters, and jurisdiction compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
                Provider-Independent Liquidity
              </h3>
              <Network className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Standardized FIX 4.4, Market Data, and Execution Gateways with automatic failover, latency/slippage telemetry, and encrypted server-side credential vaults.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
                Jurisdiction-Gated Expansion
              </h3>
              <Globe className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every country defaults to NOT APPROVED with explicit launch statuses, leverage caps, marketing restrictions, and dedicated local regulatory profiles such as Pakistan (SBP/SECP/FERA).
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
                Explicit Product Classification
              </h3>
              <ClipboardCheck className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Strict separation between deliverable Spot FX, leveraged Rolling Spot FX / CFDs, and Futures contracts—each backed by versioned spread, commission, and margin schedules.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm h-full">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-md font-semibold text-light-on-surface">
                Maker-Checker Operations
              </h3>
              <ShieldCheck className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Dedicated dashboards across Brokerage, Liquidity, Risk, Finance, Compliance, Support, Tech Ops, and Senior Admin with dual-control approvals and immutable audit logs.
            </p>
          </article>
        </div>
      </section>

      {/* Ecosystem Workspaces */}
      <section
        id="ecosystem"
        aria-label="CinaTrading ecosystem applications"
        className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-xl py-section"
      >
        <div className="max-w-[1440px] mx-auto flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg font-semibold text-light-on-surface">
            Complete CinaTrading Ecosystem
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <button
              type="button"
              onClick={() => navigate('terminal')}
              className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change h-full cursor-pointer"
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-light-on-surface">
                  Trading Terminal
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Multi-asset charting, order ticket, and execution reports.
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-label-md font-medium text-light-primary">
                Launch Terminal <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('portal')}
              className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change h-full cursor-pointer"
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-light-on-surface">
                  Client Portal
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Demo accounts, KYC status, and transparent fee statements.
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-label-md font-medium text-light-primary">
                Open Portal <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('admin')}
              className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change h-full cursor-pointer"
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-light-on-surface">
                  Admin Console
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Jurisdiction rules, LP adapters, revenue, and audit trails.
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-label-md font-medium text-light-primary">
                Open Console <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('api')}
              className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change h-full cursor-pointer"
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-light-on-surface">
                  CinaTrading API
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  REST, WebSocket, and FIX 4.4 sandbox specifications.
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-label-md font-medium text-light-primary">
                View API Docs <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Compliance & Legal Footer */}
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-xl py-gutter-lg mt-auto">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-headline text-label-lg font-semibold text-light-on-surface">
              CinaTrading • Trade Smarter. Trade Globally.
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              compliance@cinatrading.example
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Important Notice: CinaTrading is an independent brokerage technology platform currently operating in simulated sandbox mode only. CinaTrading does not claim any regulatory licence or established liquidity-provider partnership. Real-money services remain disabled across all jurisdictions until applicable legal, regulatory, and operational approvals are verified.
          </p>
        </div>
      </footer>
    </div>
  );
}

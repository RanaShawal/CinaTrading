import { useMemo, useState } from 'react';
import { BarChart3, CandlestickChart, FileText, Search, X } from 'lucide-react';
import { CandlestickChart as PriceChartSvg } from '../components/CandlestickChart';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { useTrading } from '../context/TradingContext';
import {
  calculatePositionMargin,
  calculatePositionPnl,
  formatPrice,
  formatUsd,
  getCandlesForTimeframe,
} from '../data/seedData';
import type { AssetClass, OrderSide, OrderType, Timeframe } from '../types/trading';

const ASSET_FILTERS: Array<'ALL' | AssetClass> = ['ALL', 'Spot FX', 'Rolling FX', 'Futures'];
const TIMEFRAMES: Timeframe[] = ['5M', '15M', '1H', '4H', '1D'];
const LOT_PRESETS = [0.1, 0.5, 1.0, 2.0];
const MOBILE_SYMBOLS = ['EUR/USD', 'GBP/USD', 'XAU/USD', 'ES1!'];

export function TradingTerminalPage() {
  const {
    navigate,
    instruments,
    activeSymbol,
    setActiveSymbol,
    balance,
    equity,
    unrealizedPnl,
    usedMargin,
    freeMargin,
    marginLevel,
    positions,
    workingOrders,
    executions,
    placeOrder,
    closePosition,
    cancelWorkingOrder,
  } = useTrading();

  const [searchQuery, setSearchQuery] = useState('');
  const [assetFilter, setAssetFilter] = useState<'ALL' | AssetClass>('ALL');
  const [instrumentTab, setInstrumentTab] = useState<'chart' | 'specs'>('chart');
  const [timeframe, setTimeframe] = useState<Timeframe>('1H');
  const [blotterTab, setBlotterTab] = useState<'positions' | 'orders' | 'executions'>('positions');
  const [orderSide, setOrderSide] = useState<OrderSide>('BUY');
  const [orderType, setOrderType] = useState<OrderType>('Market');
  const [lotsInput, setLotsInput] = useState('1.00');
  const [mobileLotsInput, setMobileLotsInput] = useState('0.50');
  const [targetPriceInput, setTargetPriceInput] = useState('');
  const [stopLossInput, setStopLossInput] = useState('');
  const [takeProfitInput, setTakeProfitInput] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [hoveredOhlc, setHoveredOhlc] = useState<{
    open: number;
    high: number;
    low: number;
    close: number;
  } | null>(null);

  const activeInstrument = useMemo(
    () => instruments.find((i) => i.symbol === activeSymbol) ?? instruments[0],
    [instruments, activeSymbol]
  );

  const instrumentMap = useMemo(() => {
    const map = new Map(instruments.map((inst) => [inst.symbol, inst]));
    return map;
  }, [instruments]);

  const filteredInstruments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return instruments.filter((item) => {
      const matchesClass = assetFilter === 'ALL' || item.cls === assetFilter;
      const matchesQuery =
        !q || item.symbol.toLowerCase().includes(q) || item.cls.toLowerCase().includes(q);
      return matchesClass && matchesQuery;
    });
  }, [instruments, assetFilter, searchQuery]);

  const chartCandles = useMemo(
    () => getCandlesForTimeframe(activeInstrument.candles, timeframe),
    [activeInstrument.candles, timeframe]
  );

  const summaryOhlc = useMemo(() => {
    if (hoveredOhlc) return hoveredOhlc;
    const first = chartCandles[0];
    const last = chartCandles[chartCandles.length - 1];
    return {
      open: first,
      high: Math.max(...chartCandles),
      low: Math.min(...chartCandles),
      close: last,
    };
  }, [chartCandles, hoveredOhlc]);

  const parsedLots = Math.max(0.01, parseFloat(lotsInput) || 1.0);
  const parsedMobileLots = Math.max(0.01, parseFloat(mobileLotsInput) || 0.5);
  const estMargin = calculatePositionMargin(parsedLots, activeInstrument);
  const estMobileMargin = calculatePositionMargin(parsedMobileLots, activeInstrument);
  const estComm = parsedLots * activeInstrument.commPerLot;
  const estSpreadCost = parsedLots * activeInstrument.spreadDollarPerLot;

  const handleSelectInstrument = (sym: string) => {
    setActiveSymbol(sym);
    setHoveredOhlc(null);
    const nextInst = instrumentMap.get(sym);
    if (nextInst) {
      setTargetPriceInput(formatPrice(orderSide === 'BUY' ? nextInst.bid : nextInst.ask, nextInst));
    }
  };

  const handleSubmitOrder = (lotsVal: number) => {
    const parsedTarget = targetPriceInput ? parseFloat(targetPriceInput) : undefined;
    const result = placeOrder({
      symbol: activeInstrument.symbol,
      side: orderSide,
      type: orderType,
      lots: lotsVal,
      targetPrice: parsedTarget,
      sl: stopLossInput,
      tp: takeProfitInput,
    });
    setFeedbackMsg(result.message);
    if (orderType !== 'Market') {
      setBlotterTab('orders');
    } else {
      setBlotterTab('positions');
    }
  };

  const handleClosePosition = (posId: string) => {
    const result = closePosition(posId);
    setFeedbackMsg(result.message);
  };

  const marginHealthLabel =
    marginLevel === null
      ? 'No Exposure'
      : marginLevel >= 300
        ? 'Healthy'
        : marginLevel >= 120
          ? 'Watch'
          : 'Margin Call';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Desktop Workspace Header */}
      <WorkspaceHeader
        activeRoute="terminal"
        modeLabel="Demo / Simulated Execution"
        contextCode="DEMO-USD-100K"
        contextSublabel="Sandbox"
        hideOnMobile
      />

      {/* Mobile Terminal Top Bar (matching CinaTrading_Mobile___Terminal.html) */}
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

      {/* ==================== MOBILE TERMINAL LAYOUT (< md) ==================== */}
      <main className="md:hidden flex-1 flex flex-col gap-gutter-md p-gutter-lg pb-24 w-full">
        {/* Active Instrument Strip */}
        <section
          aria-label="Selected instrument"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex items-center justify-between gap-gutter-sm"
        >
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-gutter-xs">
              <h1 className="font-headline text-headline-md font-semibold text-light-on-surface">
                {activeInstrument.symbol}
              </h1>
              <span className="font-body text-label-sm font-semibold px-1.5 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant whitespace-nowrap">
                {activeInstrument.cls}
              </span>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant truncate">
              Spread {activeInstrument.spreadLabel} • SIM-SANDBOX
            </span>
          </div>
          <div className="flex flex-col items-end shrink-0">
            <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
              {formatPrice(activeInstrument.bid, activeInstrument)} /{' '}
              {formatPrice(activeInstrument.ask, activeInstrument)}
            </span>
            <span
              className={`font-mono text-mono-sm tabular-nums ${
                activeInstrument.positive ? 'text-light-primary' : 'text-light-error'
              }`}
            >
              {activeInstrument.change}
            </span>
          </div>
        </section>

        {/* Quick Instrument Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Quick instruments">
          {MOBILE_SYMBOLS.map((sym) => {
            const active = activeInstrument.symbol === sym;
            return (
              <button
                key={sym}
                type="button"
                onClick={() => handleSelectInstrument(sym)}
                className={`px-2.5 py-1 rounded-sm border font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant'
                }`}
              >
                {sym}
              </button>
            );
          })}
        </div>

        {/* Compact Candlestick Chart */}
        <section
          aria-label="Mobile price chart"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
              1H Simulated Reference
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">14ms</span>
          </div>
          <PriceChartSvg
            instrument={activeInstrument}
            data={getCandlesForTimeframe(activeInstrument.candles, '1H')}
            compact
          />
        </section>

        {/* Quick Simulated Order Ticket */}
        <section
          aria-label="Quick simulated order ticket"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-md"
        >
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => setOrderSide('BUY')}
              className={`p-gutter-sm rounded-sm border flex flex-col items-center cursor-pointer transition-colors duration-state-change ${
                orderSide === 'BUY'
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
              }`}
            >
              <span className="font-body text-label-sm font-semibold uppercase">Buy</span>
              <span className="font-mono text-mono-md tabular-nums">
                {formatPrice(activeInstrument.ask, activeInstrument)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOrderSide('SELL')}
              className={`p-gutter-sm rounded-sm border flex flex-col items-center cursor-pointer transition-colors duration-state-change ${
                orderSide === 'SELL'
                  ? 'bg-light-error text-light-on-error border-light-error'
                  : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
              }`}
            >
              <span className="font-body text-label-sm font-semibold uppercase">Sell</span>
              <span className="font-mono text-mono-md tabular-nums">
                {formatPrice(activeInstrument.bid, activeInstrument)}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-gutter-md">
            <label className="flex flex-col gap-0.5 flex-1">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Lots
              </span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={mobileLotsInput}
                onChange={(e) => setMobileLotsInput(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-mono text-mono-md tabular-nums"
              />
            </label>
            <div className="flex flex-col items-end">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Est. Margin
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatUsd(estMobileMargin)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSubmitOrder(parsedMobileLots)}
            className={`w-full inline-flex items-center justify-center py-2.5 rounded-sm border font-body text-label-lg font-semibold cursor-pointer transition-colors duration-state-change ${
              orderSide === 'BUY'
                ? 'bg-light-primary text-light-on-primary border-light-primary hover:bg-light-primary-container'
                : 'bg-light-error text-light-on-error border-light-error hover:bg-light-tertiary'
            }`}
          >
            Place Simulated {orderSide === 'BUY' ? 'Buy' : 'Sell'}
          </button>

          {feedbackMsg && (
            <p className="font-body text-body-sm text-light-primary">{feedbackMsg}</p>
          )}
        </section>

        {/* Open Positions Compact List */}
        <section
          aria-label="Open simulated positions"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm"
        >
          <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
            <span className="font-headline text-title-md font-semibold text-light-on-surface">
              Open Positions ({positions.length})
            </span>
            <span
              className={`font-mono text-mono-sm tabular-nums ${
                unrealizedPnl >= 0 ? 'text-light-primary' : 'text-light-error'
              }`}
            >
              {formatUsd(unrealizedPnl, true)}
            </span>
          </div>
          {positions.length === 0 ? (
            <p className="p-gutter-md font-body text-body-sm text-light-on-surface-variant">
              No open positions. Place a simulated order above.
            </p>
          ) : (
            <div className="divide-y divide-light-outline-variant">
              {positions.map((pos) => {
                const inst = instrumentMap.get(pos.symbol);
                if (!inst) return null;
                const pnl = calculatePositionPnl(pos, inst);
                return (
                  <div
                    key={pos.id}
                    className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="flex flex-col">
                      <span className="font-headline text-label-lg font-semibold text-light-on-surface">
                        {pos.symbol} • {pos.side} {pos.lots.toFixed(2)}
                      </span>
                      <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                        {formatPrice(pos.entryPrice, inst)} → {formatPrice(inst.bid, inst)}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-mono-md tabular-nums ${
                        pnl >= 0 ? 'text-light-primary' : 'text-light-error'
                      }`}
                    >
                      {formatUsd(pnl, true)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav activeTab="terminal" />

      {/* ==================== DESKTOP TERMINAL LAYOUT (>= md) ==================== */}
      <div className="hidden md:flex flex-col flex-1">
        {/* Portfolio & Risk Margin Strip */}
        <section
          aria-label="Simulated account margin summary"
          className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-xl py-gutter-md"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-lg items-center">
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Simulated Balance
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface font-bold">
                {formatUsd(balance)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Account Equity
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface font-bold">
                {formatUsd(equity)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Unrealized P&amp;L
              </span>
              <span
                className={`font-mono text-mono-md tabular-nums font-bold ${
                  unrealizedPnl >= 0 ? 'text-light-primary' : 'text-light-error'
                }`}
              >
                {formatUsd(unrealizedPnl, true)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Used Margin
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatUsd(usedMargin)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Free Margin
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatUsd(freeMargin)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                Margin Level (Stop-Out 50%)
              </span>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-md tabular-nums text-light-primary font-bold">
                  {marginLevel === null
                    ? '—'
                    : `${marginLevel.toLocaleString('en-US', {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}%`}
                </span>
                <span className="font-body text-label-sm font-semibold px-1.5 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant whitespace-nowrap">
                  {marginHealthLabel}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Three-Column Terminal Workspace */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Column: Market Watchlist (3 cols) */}
          <aside
            aria-label="Market watchlist"
            className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col"
          >
            <div className="p-gutter-lg border-b border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-md font-semibold text-light-on-surface">
                  Market Watchlist
                </h2>
                <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                  {filteredInstruments.length} Instruments
                </span>
              </div>

              <label className="flex flex-col gap-1 w-full">
                <span className="sr-only">Search instruments</span>
                <div className="relative flex items-center">
                  <Search
                    className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-2.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter EUR/USD, XAU, ES1!..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-sm bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Asset class filter">
                {ASSET_FILTERS.map((flt) => {
                  const isActive = assetFilter === flt;
                  return (
                    <button
                      key={flt}
                      type="button"
                      onClick={() => setAssetFilter(flt)}
                      className={`px-2 py-1 rounded-sm border font-body text-label-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-state-change ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                      }`}
                    >
                      {flt === 'ALL' ? 'All' : flt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-light-outline-variant">
              {filteredInstruments.length === 0 ? (
                <p className="p-gutter-lg font-body text-body-sm text-light-on-surface-variant">
                  No instruments match &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                filteredInstruments.map((item) => {
                  const isSelected = item.symbol === activeInstrument.symbol;
                  return (
                    <button
                      key={item.symbol}
                      type="button"
                      onClick={() => handleSelectInstrument(item.symbol)}
                      className={`w-full text-left px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer ${
                        isSelected
                          ? 'bg-light-surface-variant border-l-2 border-light-primary'
                          : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-headline text-label-lg font-semibold text-light-on-surface">
                          {item.symbol}
                        </span>
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          {item.cls} • {item.spreadLabel}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-0.5">
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {formatPrice(item.bid, item)}
                        </span>
                        <span
                          className={`font-mono text-mono-sm tabular-nums ${
                            item.positive ? 'text-light-primary' : 'text-light-error'
                          }`}
                        >
                          {item.change}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="p-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant">
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Deliverable Spot FX, Rolling Spot FX, and Futures are classified separately per contract specification.
              </p>
            </div>
          </aside>

          {/* Center Column: Chart, Contract Specs & Blotter (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            {/* Active Instrument & Chart Card */}
            <section
              aria-label="Price chart and contract specifications"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm flex flex-col"
            >
              {/* Instrument Header */}
              <div className="p-gutter-lg border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-gutter-sm">
                    <h1 className="font-headline text-headline-lg font-semibold text-light-on-surface">
                      {activeInstrument.symbol}
                    </h1>
                    <span
                      role="status"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-variant text-light-primary border border-light-outline-variant"
                    >
                      <span className="font-body text-label-sm font-semibold">
                        {activeInstrument.cls}
                      </span>
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {activeInstrument.desc}
                  </span>
                </div>

                <div className="flex items-center gap-gutter-lg">
                  <div className="flex flex-col items-end">
                    <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                      Simulated Bid / Ask
                    </span>
                    <div className="flex items-baseline gap-gutter-sm">
                      <span className="font-mono text-mono-lg font-bold tabular-nums text-light-on-surface">
                        {formatPrice(activeInstrument.bid, activeInstrument)}
                      </span>
                      <span className="text-light-on-surface-variant font-mono text-mono-md">/</span>
                      <span className="font-mono text-mono-lg font-bold tabular-nums text-light-primary">
                        {formatPrice(activeInstrument.ask, activeInstrument)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end border-l border-light-outline-variant pl-gutter-md">
                    <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                      24h Change
                    </span>
                    <span
                      className={`font-mono text-mono-md tabular-nums font-bold ${
                        activeInstrument.positive ? 'text-light-primary' : 'text-light-error'
                      }`}
                    >
                      {activeInstrument.change}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tabs: Chart vs Contract Specs */}
              <div className="w-full">
                <div className="flex flex-wrap items-center justify-between border-b border-light-outline-variant bg-light-surface-container-low px-gutter-md">
                  <div role="tablist" aria-label="Instrument views" className="flex items-center gap-1">
                    <button
                      role="tab"
                      type="button"
                      aria-selected={instrumentTab === 'chart'}
                      onClick={() => setInstrumentTab('chart')}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                        instrumentTab === 'chart'
                          ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                          : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <CandlestickChart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="font-body text-label-lg font-semibold">Price Chart</span>
                    </button>
                    <button
                      role="tab"
                      type="button"
                      aria-selected={instrumentTab === 'specs'}
                      onClick={() => setInstrumentTab('specs')}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 border-b-2 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                        instrumentTab === 'specs'
                          ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                          : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="font-body text-label-lg font-semibold">Contract Specs</span>
                    </button>
                  </div>

                  {/* Timeframe Controls */}
                  <div className="flex items-center gap-1 py-1.5" role="group" aria-label="Chart timeframe">
                    {TIMEFRAMES.map((tf) => {
                      const active = timeframe === tf;
                      return (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => {
                            setTimeframe(tf);
                            setHoveredOhlc(null);
                          }}
                          className={`px-2 py-0.5 rounded-sm font-mono text-label-sm cursor-pointer transition-colors duration-state-change ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
                          }`}
                        >
                          {tf}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {instrumentTab === 'chart' ? (
                  <div role="tabpanel" className="p-gutter-lg">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-sm">
                      <div className="flex items-center gap-gutter-md font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                        <span>
                          O:{' '}
                          <strong className="text-light-on-surface">
                            {formatPrice(summaryOhlc.open, activeInstrument)}
                          </strong>
                        </span>
                        <span>
                          H:{' '}
                          <strong className="text-light-on-surface">
                            {formatPrice(summaryOhlc.high, activeInstrument)}
                          </strong>
                        </span>
                        <span>
                          L:{' '}
                          <strong className="text-light-on-surface">
                            {formatPrice(summaryOhlc.low, activeInstrument)}
                          </strong>
                        </span>
                        <span>
                          C:{' '}
                          <strong className="text-light-primary">
                            {formatPrice(summaryOhlc.close, activeInstrument)}
                          </strong>
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        Venue: SIM-SANDBOX-01 (14ms)
                      </span>
                    </div>

                    <PriceChartSvg
                      instrument={activeInstrument}
                      data={chartCandles}
                      onHoverCandle={setHoveredOhlc}
                    />
                  </div>
                ) : (
                  <div role="tabpanel" className="p-gutter-lg">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-lg">
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Legal Classification
                        </span>
                        <span className="font-body text-label-lg font-semibold text-light-on-surface">
                          {activeInstrument.shortDesc}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Contract Size (1 Lot)
                        </span>
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {activeInstrument.contractSizeLabel}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Max Leverage (Demo)
                        </span>
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {activeInstrument.leverageLabel}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Commission Schedule
                        </span>
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {activeInstrument.commLabel}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Swap Long / Short
                        </span>
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {activeInstrument.swapLabel}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          Execution Policy
                        </span>
                        <span className="font-body text-label-lg font-semibold text-light-on-surface">
                          Simulated Sandbox Only
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Bottom Blotter: Positions, Working Orders & Execution Reports */}
            <section aria-label="Trading blotter" className="w-full">
              <div className="w-full border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
                <div
                  role="tablist"
                  aria-label="Blotter views"
                  className="flex items-center border-b border-light-outline-variant bg-light-surface-container-low px-gutter-md gap-1 overflow-x-auto"
                >
                  <button
                    role="tab"
                    type="button"
                    aria-selected={blotterTab === 'positions'}
                    onClick={() => setBlotterTab('positions')}
                    className={`inline-flex items-center gap-gutter-sm px-3 py-2.5 border-b-2 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      blotterTab === 'positions'
                        ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-body text-label-lg font-semibold">Open Positions</span>
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-sm bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-mono text-label-sm tabular-nums">
                      {positions.length}
                    </span>
                  </button>

                  <button
                    role="tab"
                    type="button"
                    aria-selected={blotterTab === 'orders'}
                    onClick={() => setBlotterTab('orders')}
                    className={`inline-flex items-center gap-gutter-sm px-3 py-2.5 border-b-2 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      blotterTab === 'orders'
                        ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-body text-label-lg font-semibold">Working Orders</span>
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-sm bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-mono text-label-sm tabular-nums">
                      {workingOrders.length}
                    </span>
                  </button>

                  <button
                    role="tab"
                    type="button"
                    aria-selected={blotterTab === 'executions'}
                    onClick={() => setBlotterTab('executions')}
                    className={`inline-flex items-center gap-gutter-sm px-3 py-2.5 border-b-2 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      blotterTab === 'executions'
                        ? 'border-light-primary text-light-primary bg-light-surface-container-lowest'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-body text-label-lg font-semibold">Execution Reports</span>
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-sm bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-mono text-label-sm tabular-nums">
                      {executions.length}
                    </span>
                  </button>
                </div>

                {/* Panel: Open Positions */}
                {blotterTab === 'positions' && (
                  <div role="tabpanel" className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <tr>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Instrument
                          </th>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Side
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Lots
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Entry
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Mark
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Unrealized P&amp;L
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {positions.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-3 py-6 text-center font-body text-body-sm text-light-on-surface-variant">
                              No open simulated positions. Use the Order Ticket to place a simulated trade.
                            </td>
                          </tr>
                        ) : (
                          positions.map((pos) => {
                            const inst = instrumentMap.get(pos.symbol);
                            if (!inst) return null;
                            const pnl = calculatePositionPnl(pos, inst);
                            return (
                              <tr
                                key={pos.id}
                                className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                              >
                                <td className="px-3 py-2.5 font-headline text-label-lg font-semibold text-light-on-surface">
                                  {pos.symbol}
                                </td>
                                <td
                                  className={`px-3 py-2.5 font-body text-label-sm font-semibold ${
                                    pos.side === 'BUY' ? 'text-light-primary' : 'text-light-error'
                                  }`}
                                >
                                  {pos.side}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                                  {pos.lots.toFixed(2)}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                                  {formatPrice(pos.entryPrice, inst)}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                                  {formatPrice(inst.bid, inst)}
                                </td>
                                <td
                                  className={`px-3 py-2.5 text-right font-mono text-mono-md tabular-nums font-bold ${
                                    pnl >= 0 ? 'text-light-primary' : 'text-light-error'
                                  }`}
                                >
                                  {formatUsd(pnl, true)}
                                </td>
                                <td className="px-3 py-2.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleClosePosition(pos.id)}
                                    className="inline-flex items-center px-2 py-0.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-error-container hover:text-light-on-error-container font-body text-label-sm font-semibold cursor-pointer transition-colors duration-state-change"
                                  >
                                    Close
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Panel: Working Orders */}
                {blotterTab === 'orders' && (
                  <div role="tabpanel" className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <tr>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Order ID
                          </th>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Instrument
                          </th>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Type / Side
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Target Price
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {workingOrders.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-3 py-6 text-center font-body text-body-sm text-light-on-surface-variant">
                              No working limit or stop orders.
                            </td>
                          </tr>
                        ) : (
                          workingOrders.map((ord) => {
                            const inst = instrumentMap.get(ord.symbol) ?? activeInstrument;
                            return (
                              <tr key={ord.id} className="hover:bg-light-surface-container-low">
                                <td className="px-3 py-2.5 font-mono text-mono-sm tabular-nums">
                                  {ord.id}
                                </td>
                                <td className="px-3 py-2.5 font-headline text-label-lg font-semibold">
                                  {ord.symbol}
                                </td>
                                <td
                                  className={`px-3 py-2.5 font-body text-label-sm font-semibold ${
                                    ord.side === 'BUY' ? 'text-light-primary' : 'text-light-error'
                                  }`}
                                >
                                  {ord.type} {ord.side} {ord.lots.toFixed(2)}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                                  {formatPrice(ord.targetPrice, inst)}
                                </td>
                                <td className="px-3 py-2.5 text-right">
                                  <div className="inline-flex items-center gap-2">
                                    <span className="font-body text-label-sm text-light-on-surface-variant">
                                      {ord.status}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => cancelWorkingOrder(ord.id)}
                                      title="Cancel working order"
                                      aria-label={`Cancel order ${ord.id}`}
                                      className="p-0.5 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:text-light-error hover:border-light-error cursor-pointer"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Panel: Execution Reports */}
                {blotterTab === 'executions' && (
                  <div role="tabpanel" className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <tr>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Exec ID
                          </th>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Instrument
                          </th>
                          <th scope="col" className="px-3 py-2 text-light-on-surface-variant font-body text-label-md font-medium">
                            Venue
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Fill Price
                          </th>
                          <th scope="col" className="px-3 py-2 text-right text-light-on-surface-variant font-body text-label-md font-medium">
                            Ack Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {executions.map((ex) => {
                          const inst = instrumentMap.get(ex.symbol) ?? activeInstrument;
                          return (
                            <tr key={ex.execId} className="hover:bg-light-surface-container-low">
                              <td className="px-3 py-2.5 font-mono text-mono-sm tabular-nums">
                                {ex.execId}
                              </td>
                              <td className="px-3 py-2.5 font-headline text-label-lg font-semibold">
                                {ex.symbol}
                              </td>
                              <td className="px-3 py-2.5 font-mono text-mono-sm">{ex.venue}</td>
                              <td className="px-3 py-2.5 text-right font-mono text-mono-md tabular-nums">
                                {formatPrice(ex.fillPrice, inst)}
                              </td>
                              <td className="px-3 py-2.5 text-right font-body text-label-sm font-semibold text-light-primary">
                                {ex.ackStatus}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Simulated Order Ticket (3 cols) */}
          <aside
            aria-label="Simulated order ticket"
            className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col">
                <h2 className="font-headline text-title-md font-semibold text-light-on-surface">
                  Order Ticket
                </h2>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {activeInstrument.symbol} • {activeInstrument.cls}
                </span>
              </div>
              <span className="font-body text-label-sm font-semibold px-2 py-0.5 rounded-sm bg-warning-container text-on-warning-container border border-light-outline-variant whitespace-nowrap">
                Simulated
              </span>
            </div>

            {/* Side Toggle (Buy vs Sell) */}
            <div className="grid grid-cols-2 gap-gutter-sm" role="group" aria-label="Order side">
              <button
                type="button"
                onClick={() => setOrderSide('BUY')}
                className={`p-gutter-md rounded-sm border flex flex-col items-center gap-0.5 transition-colors duration-state-change cursor-pointer ${
                  orderSide === 'BUY'
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span className="font-body text-label-sm font-semibold uppercase">Buy / Long</span>
                <span className="font-mono text-mono-md tabular-nums font-bold">
                  {formatPrice(activeInstrument.ask, activeInstrument)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setOrderSide('SELL')}
                className={`p-gutter-md rounded-sm border flex flex-col items-center gap-0.5 transition-colors duration-state-change cursor-pointer ${
                  orderSide === 'SELL'
                    ? 'bg-light-error text-light-on-error border-light-error'
                    : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-error'
                }`}
              >
                <span className="font-body text-label-sm font-semibold uppercase">Sell / Short</span>
                <span className="font-mono text-mono-md tabular-nums font-bold">
                  {formatPrice(activeInstrument.bid, activeInstrument)}
                </span>
              </button>
            </div>

            {/* Execution Type */}
            <div className="flex flex-col gap-1">
              <span className="font-body text-label-md font-medium text-light-on-surface">
                Execution Type
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(['Market', 'Limit', 'Stop'] as OrderType[]).map((type) => {
                  const active = orderType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setOrderType(type);
                        if (type !== 'Market' && !targetPriceInput) {
                          setTargetPriceInput(
                            formatPrice(
                              orderSide === 'BUY' ? activeInstrument.bid : activeInstrument.ask,
                              activeInstrument
                            )
                          );
                        }
                      }}
                      className={`py-1.5 rounded-sm border font-body text-label-md font-medium cursor-pointer transition-colors duration-state-change ${
                        active
                          ? 'bg-light-surface-variant text-light-primary border-light-primary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Target Price for Limit / Stop */}
            {orderType !== 'Market' && (
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-md font-medium text-light-on-surface">
                  Target {orderType} Price
                </span>
                <input
                  type="number"
                  step={activeInstrument.decimals === 2 ? '0.01' : activeInstrument.decimals === 3 ? '0.001' : '0.00001'}
                  value={targetPriceInput}
                  onChange={(e) => setTargetPriceInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-mono text-mono-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
            )}

            {/* Volume Input */}
            <div className="flex flex-col gap-gutter-sm">
              <label className="flex flex-col gap-1 w-full">
                <span className="font-body text-label-md font-medium text-light-on-surface">
                  Volume (Lots)
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={lotsInput}
                  onChange={(e) => setLotsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-mono text-mono-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  1.00 lot = {activeInstrument.contractSizeLabel}
                </span>
              </label>
              <div className="grid grid-cols-4 gap-1">
                {LOT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setLotsInput(preset.toFixed(2))}
                    className="py-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    {preset.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>

            {/* Protective Levels */}
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                  Stop Loss
                </span>
                <input
                  type="text"
                  value={stopLossInput}
                  onChange={(e) => setStopLossInput(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-2.5 py-1.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-mono text-mono-sm tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-body text-label-sm font-medium text-light-on-surface-variant">
                  Take Profit
                </span>
                <input
                  type="text"
                  value={takeProfitInput}
                  onChange={(e) => setTakeProfitInput(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-2.5 py-1.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-mono text-mono-sm tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
            </div>

            {/* Transparent Cost & Margin Breakdown */}
            <div className="p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Est. Margin ({activeInstrument.leverageRatio}:1)
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                  {formatUsd(estMargin)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Quoted Spread
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                  {activeInstrument.spreadLabel} ({formatUsd(estSpreadCost)})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Commission
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                  {formatUsd(estComm)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-light-outline-variant pt-gutter-xs">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Execution Engine
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface">SIM-SANDBOX-01</span>
              </div>
            </div>

            {/* Primary Submit CTA */}
            <button
              type="button"
              onClick={() => handleSubmitOrder(parsedLots)}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border font-body text-label-lg font-semibold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                orderSide === 'BUY'
                  ? 'bg-light-primary text-light-on-primary border-light-primary hover:bg-light-primary-container'
                  : 'bg-light-error text-light-on-error border-light-error hover:bg-light-tertiary'
              }`}
            >
              Place Simulated {orderType === 'Market' ? '' : `${orderType} `}
              {orderSide === 'BUY' ? 'Buy' : 'Sell'} Order
            </button>

            {/* Order Ack Feedback */}
            {feedbackMsg && (
              <div className="p-gutter-md rounded-sm bg-light-surface-variant border border-light-primary text-light-on-surface">
                <p className="font-body text-body-sm">{feedbackMsg}</p>
              </div>
            )}

            {/* Compliance Notice */}
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty border-t border-light-outline-variant pt-gutter-md">
              Simulated execution only. Real-money trading is disabled by default until jurisdiction, liquidity, and regulatory approvals are verified.
            </p>
          </aside>
        </main>
      </div>
    </div>
  );
}

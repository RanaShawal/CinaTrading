import type {
  ApiEndpointDoc,
  AuditQueueItem,
  ExecutionReport,
  Instrument,
  JurisdictionRecord,
  LiquidityProvider,
  Position,
  Timeframe,
  WorkingOrder,
} from '../types/trading';

export const INITIAL_BALANCE = 100000.0;

export const INITIAL_INSTRUMENTS: Instrument[] = [
  {
    symbol: 'EUR/USD',
    cls: 'Spot FX',
    desc: 'Euro / US Dollar • Deliverable Spot Reference',
    shortDesc: 'Deliverable Spot FX',
    bid: 1.0842,
    ask: 1.08426,
    baseSpread: 0.00006,
    spreadLabel: '0.6 pip',
    spreadDollarPerLot: 6.0,
    change: '+0.34%',
    positive: true,
    contractSizeLabel: '100,000 EUR',
    contractUnits: 100000,
    leverageLabel: '30:1 (3.33%)',
    leverageRatio: 30,
    commLabel: '$3.50 / lot / side',
    commPerLot: 3.5,
    swapLabel: '-4.20 / +1.85 pts',
    decimals: 5,
    quoteIsUsd: true,
    quoteIsInvertedUsd: false,
    pipMultiplier: 10000,
    candles: [1.0812, 1.0818, 1.0809, 1.0821, 1.0826, 1.082, 1.0831, 1.0838, 1.0834, 1.084, 1.0836, 1.0842],
  },
  {
    symbol: 'GBP/USD',
    cls: 'Spot FX',
    desc: 'British Pound / US Dollar • Deliverable Spot Reference',
    shortDesc: 'Deliverable Spot FX',
    bid: 1.26815,
    ask: 1.26824,
    baseSpread: 0.00009,
    spreadLabel: '0.9 pip',
    spreadDollarPerLot: 9.0,
    change: '+0.21%',
    positive: true,
    contractSizeLabel: '100,000 GBP',
    contractUnits: 100000,
    leverageLabel: '30:1 (3.33%)',
    leverageRatio: 30,
    commLabel: '$3.50 / lot / side',
    commPerLot: 3.5,
    swapLabel: '-3.10 / +1.10 pts',
    decimals: 5,
    quoteIsUsd: true,
    quoteIsInvertedUsd: false,
    pipMultiplier: 10000,
    candles: [1.265, 1.2656, 1.2662, 1.2658, 1.2665, 1.2671, 1.2668, 1.2675, 1.2679, 1.2674, 1.268, 1.26815],
  },
  {
    symbol: 'USD/JPY',
    cls: 'Spot FX',
    desc: 'US Dollar / Japanese Yen • Deliverable Spot Reference',
    shortDesc: 'Deliverable Spot FX',
    bid: 154.32,
    ask: 154.331,
    baseSpread: 0.011,
    spreadLabel: '1.1 pip',
    spreadDollarPerLot: 7.13,
    change: '-0.18%',
    positive: false,
    contractSizeLabel: '100,000 USD',
    contractUnits: 100000,
    leverageLabel: '30:1 (3.33%)',
    leverageRatio: 30,
    commLabel: '$3.50 / lot / side',
    commPerLot: 3.5,
    swapLabel: '+6.40 / -8.90 pts',
    decimals: 3,
    quoteIsUsd: false,
    quoteIsInvertedUsd: true,
    pipMultiplier: 100,
    candles: [154.65, 154.58, 154.61, 154.5, 154.45, 154.48, 154.4, 154.38, 154.42, 154.35, 154.3, 154.32],
  },
  {
    symbol: 'XAU/USD',
    cls: 'Rolling FX',
    desc: 'Gold Spot / US Dollar • Rolling Spot FX / CFD',
    shortDesc: 'Rolling Spot FX / CFD',
    bid: 2642.1,
    ask: 2642.45,
    baseSpread: 0.35,
    spreadLabel: '3.5 ticks',
    spreadDollarPerLot: 35.0,
    change: '+0.62%',
    positive: true,
    contractSizeLabel: '100 troy oz',
    contractUnits: 100,
    leverageLabel: '20:1 (5.00%)',
    leverageRatio: 20,
    commLabel: '$4.00 / lot / side',
    commPerLot: 4.0,
    swapLabel: '-12.40 / +3.20 pts',
    decimals: 2,
    quoteIsUsd: true,
    quoteIsInvertedUsd: false,
    pipMultiplier: 10,
    candles: [2625, 2628, 2626, 2631, 2634, 2630, 2635, 2638, 2636, 2640, 2639, 2642.1],
  },
  {
    symbol: 'ES1!',
    cls: 'Futures',
    desc: 'E-mini S&P 500 Futures • Authorized Venue Reference',
    shortDesc: 'Index Futures Reference',
    bid: 5984.25,
    ask: 5984.5,
    baseSpread: 0.25,
    spreadLabel: '0.25 pt',
    spreadDollarPerLot: 12.5,
    change: '+0.45%',
    positive: true,
    contractSizeLabel: '$50 × Index',
    contractUnits: 50,
    leverageLabel: '20:1 (5.00%)',
    leverageRatio: 20,
    commLabel: '$2.25 / contract',
    commPerLot: 2.25,
    swapLabel: 'N/A (Dated Expiry)',
    decimals: 2,
    quoteIsUsd: true,
    quoteIsInvertedUsd: false,
    pipMultiplier: 4,
    candles: [5958, 5962, 5960, 5966, 5970, 5968, 5974, 5978, 5975, 5980, 5982, 5984.25],
  },
  {
    symbol: '6E1!',
    cls: 'Futures',
    desc: 'Euro FX Futures • CME Reference Contract',
    shortDesc: 'FX Futures Reference',
    bid: 1.0851,
    ask: 1.0852,
    baseSpread: 0.0001,
    spreadLabel: '1.0 tick',
    spreadDollarPerLot: 12.5,
    change: '+0.31%',
    positive: true,
    contractSizeLabel: '125,000 EUR',
    contractUnits: 125000,
    leverageLabel: '25:1 (4.00%)',
    leverageRatio: 25,
    commLabel: '$2.50 / contract',
    commPerLot: 2.5,
    swapLabel: 'N/A (Dated Expiry)',
    decimals: 5,
    quoteIsUsd: true,
    quoteIsInvertedUsd: false,
    pipMultiplier: 10000,
    candles: [1.082, 1.0825, 1.0822, 1.083, 1.0834, 1.0831, 1.0839, 1.0844, 1.0841, 1.0847, 1.0849, 1.0851],
  },
];

export const INITIAL_POSITIONS: Position[] = [
  {
    id: 'POS-1001',
    symbol: 'EUR/USD',
    side: 'BUY',
    lots: 1.0,
    entryPrice: 1.0794,
    openedAt: '2026-12-24 08:14 UTC',
  },
  {
    id: 'POS-1002',
    symbol: 'XAU/USD',
    side: 'BUY',
    lots: 0.5,
    entryPrice: 2621.8,
    openedAt: '2026-12-24 07:42 UTC',
  },
  {
    id: 'POS-1003',
    symbol: 'USD/JPY',
    side: 'SELL',
    lots: 0.5,
    entryPrice: 153.67,
    openedAt: '2026-12-23 19:20 UTC',
  },
];

export const INITIAL_WORKING_ORDERS: WorkingOrder[] = [
  {
    id: 'SIM-ORD-8821',
    symbol: 'GBP/USD',
    type: 'LIMIT',
    side: 'BUY',
    lots: 0.5,
    targetPrice: 1.264,
    status: 'Working',
    createdAt: '2026-12-24 09:05 UTC',
  },
  {
    id: 'SIM-ORD-8819',
    symbol: 'ES1!',
    type: 'STOP',
    side: 'SELL',
    lots: 1.0,
    targetPrice: 5960.0,
    status: 'Working',
    createdAt: '2026-12-24 08:51 UTC',
  },
];

export const INITIAL_EXECUTIONS: ExecutionReport[] = [
  {
    execId: 'ACK-94012',
    symbol: 'EUR/USD',
    side: 'BUY',
    lots: 1.0,
    venue: 'SIM-SANDBOX-01',
    fillPrice: 1.0794,
    ackStatus: 'Verified Sim Ack',
    action: 'OPEN',
    commission: 3.5,
    timestamp: '2026-12-24 08:14:02 UTC',
  },
  {
    execId: 'ACK-94008',
    symbol: 'XAU/USD',
    side: 'BUY',
    lots: 0.5,
    venue: 'SIM-SANDBOX-01',
    fillPrice: 2621.8,
    ackStatus: 'Verified Sim Ack',
    action: 'OPEN',
    commission: 2.0,
    timestamp: '2026-12-24 07:42:18 UTC',
  },
  {
    execId: 'ACK-94004',
    symbol: 'USD/JPY',
    side: 'SELL',
    lots: 0.5,
    venue: 'SIM-SANDBOX-01',
    fillPrice: 153.67,
    ackStatus: 'Verified Sim Ack',
    action: 'OPEN',
    commission: 1.75,
    timestamp: '2026-12-23 19:20:44 UTC',
  },
  {
    execId: 'ACK-93997',
    symbol: 'ES1!',
    side: 'BUY',
    lots: 1.0,
    venue: 'SIM-SANDBOX-01',
    fillPrice: 5972.5,
    ackStatus: 'Verified Sim Ack',
    action: 'CLOSE',
    commission: 2.25,
    realizedPnl: 28.0,
    timestamp: '2026-12-23 15:11:09 UTC',
  },
];

export const JURISDICTIONS: JurisdictionRecord[] = [
  {
    code: 'PK',
    shortName: 'Pakistan (PK)',
    name: 'Pakistan (PK) — Dedicated Config',
    status: 'Not Approved',
    live: 'Disabled',
    demo: 'Configurable',
    reg: 'SBP • SECP • Foreign Exchange Regulation Act',
    entity: 'Unassigned (Counsel Pending)',
    lev: '0:1 Live / Demo Restricted',
    pay: 'Restricted (FERA / SBP)',
    mkt: 'Prohibited',
    note: 'Offshore solicitation of Pakistani residents is blocked. A PSX securities-broker licence does not authorize OTC Forex or CFDs. Real-money FX/CFDs remain disabled without written legal & regulatory confirmation.',
  },
  {
    code: 'GB',
    shortName: 'United Kingdom (GB)',
    name: 'United Kingdom (GB)',
    status: 'Assessment Pending',
    live: 'Disabled',
    demo: 'Enabled',
    reg: 'FCA Perimeter Review',
    entity: 'Pending UK Assessment',
    lev: '30:1 Demo Cap',
    pay: 'Disabled',
    mkt: 'Restricted',
    note: 'Retail CFD/Rolling Spot FX marketing and leverage restrictions apply under FCA rules. Live onboarding disabled.',
  },
  {
    code: 'AE',
    shortName: 'United Arab Emirates (AE)',
    name: 'United Arab Emirates (AE)',
    status: 'Application Pending',
    live: 'Disabled',
    demo: 'Enabled',
    reg: 'SCA / DFSA / ADGM Review',
    entity: 'Pending Local Entity',
    lev: '30:1 Demo Cap',
    pay: 'Disabled',
    mkt: 'Restricted',
    note: 'Requires local regulatory authorization prior to client solicitation.',
  },
  {
    code: 'US',
    shortName: 'United States (US)',
    name: 'United States (US)',
    status: 'Prohibited',
    live: 'Prohibited',
    demo: 'Disabled',
    reg: 'CFTC / NFA',
    entity: 'Not Offered',
    lev: 'N/A',
    pay: 'Prohibited',
    mkt: 'Prohibited',
    note: 'US residents and citizens are excluded from OTC FX/CFD onboarding.',
  },
];

export const LIQUIDITY_PROVIDERS: LiquidityProvider[] = [
  {
    id: 'LP-SANDBOX-FIX-01',
    protocol: 'FIX 4.4 Gateway',
    latencyMs: 14,
    failoverPriority: 'Primary (1)',
    environment: 'Sandbox Connected',
    status: 'Connected',
  },
  {
    id: 'LP-SANDBOX-REST-02',
    protocol: 'REST / WebSocket',
    latencyMs: 21,
    failoverPriority: 'Failover (2)',
    environment: 'Sandbox Standby',
    status: 'Standby',
  },
];

export const INITIAL_AUDIT_QUEUE: AuditQueueItem[] = [
  {
    id: 'MC-2026-041',
    title: 'Spread Schedule v2.4 (Spot FX Majors)',
    detail: 'Maker: Brokerage Ops • Awaiting Risk Management Checker',
    status: 'Pending Checker',
    badgeTone: 'warning',
    maker: 'Brokerage Ops',
    updatedAt: '2026-12-24 08:30 UTC',
  },
  {
    id: 'MC-2026-039',
    title: 'Pakistan (PK) Demo Educational Flag Review',
    detail: 'Maker: Compliance • Awaiting Written Legal Counsel Sign-Off',
    status: 'Blocked on Counsel',
    badgeTone: 'error',
    maker: 'Compliance',
    updatedAt: '2026-12-22 14:15 UTC',
  },
];

export const API_ENDPOINTS: ApiEndpointDoc[] = [
  {
    id: 'sim-order',
    method: 'POST',
    path: '/orders/simulated',
    title: 'Submit Simulated Order',
    desc: 'Routes a simulated order through the CinaTrading Sandbox Execution Gateway. An order is only marked filled once a verified execution acknowledgement is returned.',
    params: [
      ['symbol', 'string', 'Instrument code (e.g. EUR/USD, ES1!)'],
      ['side', 'enum', 'BUY or SELL'],
      ['lots', 'number', 'Contract volume in lots (min 0.01)'],
      ['classification', 'enum', 'SPOT_FX, ROLLING_FX, or FUTURES'],
    ],
    defaultRequest: JSON.stringify(
      {
        symbol: 'EUR/USD',
        side: 'BUY',
        lots: 1.0,
        classification: 'SPOT_FX',
      },
      null,
      2
    ),
    defaultResponse: JSON.stringify(
      {
        status: 'FILLED_SIMULATED',
        execId: 'ACK-94015',
        venue: 'SIM-SANDBOX-01',
        fillPrice: 1.08426,
        slippagePips: 0.0,
      },
      null,
      2
    ),
  },
  {
    id: 'quotes',
    method: 'GET',
    path: '/quotes/{symbol}',
    title: 'Get Simulated Market Quote',
    desc: 'Returns current simulated Bid/Ask, quoted spread, and venue timestamp from the Market Data Gateway.',
    params: [
      ['symbol', 'path', 'URL-encoded symbol (EUR-USD)'],
      ['depth', 'query', 'Optional level-2 depth tiers'],
    ],
    defaultRequest: 'GET /v1/quotes/EUR-USD',
    defaultResponse: JSON.stringify(
      {
        symbol: 'EUR/USD',
        bid: 1.0842,
        ask: 1.08426,
        spreadPips: 0.6,
        feed: 'SIM-SANDBOX-01',
      },
      null,
      2
    ),
  },
  {
    id: 'jurisdiction',
    method: 'GET',
    path: '/jurisdictions/{country}',
    title: 'Inspect Jurisdiction Rules',
    desc: 'Returns country eligibility, launch status (default NOT_APPROVED), leverage caps, and product flags.',
    params: [['country', 'path', 'ISO 3166-1 alpha-2 code (e.g. PK)']],
    defaultRequest: 'GET /v1/jurisdictions/PK',
    defaultResponse: JSON.stringify(
      {
        country: 'PK',
        launchStatus: 'NOT_APPROVED',
        liveFxEnabled: false,
        demoConfigurable: true,
        regulators: ['SBP', 'SECP'],
      },
      null,
      2
    ),
  },
];

export function formatPrice(val: number, instrument: Pick<Instrument, 'decimals'>): string {
  return val.toFixed(instrument.decimals);
}

export function formatUsd(val: number, showSign = false): string {
  const abs = Math.abs(val);
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (val < 0) return `-$${formatted}`;
  if (showSign && val > 0) return `+$${formatted}`;
  return `$${formatted}`;
}

export function getCandlesForTimeframe(baseCandles: number[], timeframe: Timeframe): number[] {
  if (timeframe === '1H') return baseCandles;
  const factors: Record<Timeframe, number[]> = {
    '5M': [0.00018, -0.00012, 0.00014, 0.00009, -0.00016, 0.00021, 0.00008, -0.00011, 0.00015, 0.00007, -0.00009, 0],
    '15M': [-0.00032, 0.00024, -0.00018, 0.00035, 0.00012, -0.00025, 0.00028, -0.00014, 0.00019, 0.00011, -0.00008, 0],
    '1H': Array(12).fill(0),
    '4H': [-0.0012, -0.0008, 0.0004, -0.0005, 0.0009, 0.0003, -0.0004, 0.0008, 0.0006, -0.0002, 0.0003, 0],
    '1D': [-0.0028, -0.0021, -0.0014, -0.0019, -0.0008, -0.0004, 0.0003, -0.0002, 0.0009, 0.0004, 0.0007, 0],
  };
  const offsets = factors[timeframe];
  const last = baseCandles[baseCandles.length - 1];
  return baseCandles.map((val, i) => {
    if (i === baseCandles.length - 1) return last;
    const blended = val + last * offsets[i];
    return blended;
  });
}

export function calculatePositionPnl(pos: Position, instrument: Instrument): number {
  const markPrice = instrument.bid;
  const priceDiff = pos.side === 'BUY' ? markPrice - pos.entryPrice : pos.entryPrice - markPrice;
  const rawUnits = pos.lots * instrument.contractUnits;
  if (instrument.quoteIsInvertedUsd) {
    return (priceDiff * rawUnits) / markPrice;
  }
  return priceDiff * rawUnits;
}

export function calculatePositionMargin(lots: number, instrument: Instrument): number {
  const price = instrument.ask;
  if (instrument.quoteIsInvertedUsd) {
    return (lots * instrument.contractUnits) / instrument.leverageRatio;
  }
  return (lots * instrument.contractUnits * price) / instrument.leverageRatio;
}

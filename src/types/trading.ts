export type AppRoute = 'home' | 'terminal' | 'portal' | 'admin' | 'api';

export type AssetClass = 'Spot FX' | 'Rolling FX' | 'Futures';

export type Timeframe = '5M' | '15M' | '1H' | '4H' | '1D';

export type OrderSide = 'BUY' | 'SELL';

export type OrderType = 'Market' | 'Limit' | 'Stop';

export interface Instrument {
  symbol: string;
  cls: AssetClass;
  desc: string;
  shortDesc: string;
  bid: number;
  ask: number;
  baseSpread: number;
  spreadLabel: string;
  spreadDollarPerLot: number;
  change: string;
  positive: boolean;
  contractSizeLabel: string;
  contractUnits: number;
  leverageLabel: string;
  leverageRatio: number;
  commLabel: string;
  commPerLot: number;
  swapLabel: string;
  decimals: number;
  quoteIsUsd: boolean;
  quoteIsInvertedUsd: boolean;
  pipMultiplier: number;
  candles: number[];
}

export interface Position {
  id: string;
  symbol: string;
  side: OrderSide;
  lots: number;
  entryPrice: number;
  openedAt: string;
  sl?: string;
  tp?: string;
}

export interface WorkingOrder {
  id: string;
  symbol: string;
  type: 'LIMIT' | 'STOP';
  side: OrderSide;
  lots: number;
  targetPrice: number;
  status: 'Working';
  createdAt: string;
  sl?: string;
  tp?: string;
}

export interface ExecutionReport {
  execId: string;
  symbol: string;
  side: OrderSide;
  lots: number;
  venue: string;
  fillPrice: number;
  ackStatus: string;
  action: 'OPEN' | 'CLOSE';
  commission: number;
  realizedPnl?: number;
  timestamp: string;
}

export interface JurisdictionRecord {
  code: string;
  shortName: string;
  name: string;
  status: 'Not Approved' | 'Assessment Pending' | 'Application Pending' | 'Prohibited';
  live: string;
  demo: string;
  reg: string;
  entity: string;
  lev: string;
  pay: string;
  mkt: string;
  note: string;
}

export interface LiquidityProvider {
  id: string;
  protocol: string;
  latencyMs: number;
  failoverPriority: string;
  environment: string;
  status: 'Connected' | 'Standby';
}

export interface AuditQueueItem {
  id: string;
  title: string;
  detail: string;
  status: 'Pending Checker' | 'Blocked on Counsel' | 'Logged for Review' | 'Rejected';
  badgeTone: 'warning' | 'error' | 'neutral';
  maker: string;
  updatedAt: string;
}

export interface ApiEndpointDoc {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  title: string;
  desc: string;
  params: Array<[string, string, string]>;
  defaultRequest: string;
  defaultResponse: string;
}

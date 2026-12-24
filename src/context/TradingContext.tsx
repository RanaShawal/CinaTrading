import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  INITIAL_AUDIT_QUEUE,
  INITIAL_BALANCE,
  INITIAL_EXECUTIONS,
  INITIAL_INSTRUMENTS,
  INITIAL_POSITIONS,
  INITIAL_WORKING_ORDERS,
  calculatePositionMargin,
  calculatePositionPnl,
  formatPrice,
} from '../data/seedData';
import type {
  AppRoute,
  AuditQueueItem,
  ExecutionReport,
  Instrument,
  OrderSide,
  OrderType,
  Position,
  WorkingOrder,
} from '../types/trading';

const STORAGE_KEY = 'cinatrading_sandbox_state_v1';

interface PersistedState {
  balance: number;
  positions: Position[];
  workingOrders: WorkingOrder[];
  executions: ExecutionReport[];
  auditQueue: AuditQueueItem[];
  execCounter: number;
  orderCounter: number;
  posCounter: number;
}

interface PlaceOrderPayload {
  symbol: string;
  side: OrderSide;
  type: OrderType;
  lots: number;
  targetPrice?: number;
  sl?: string;
  tp?: string;
}

interface PlaceOrderResult {
  ok: boolean;
  message: string;
  execId?: string;
  orderId?: string;
  fillPrice?: number;
}

interface TradingContextValue {
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;
  instruments: Instrument[];
  activeSymbol: string;
  setActiveSymbol: (symbol: string) => void;
  balance: number;
  equity: number;
  unrealizedPnl: number;
  usedMargin: number;
  freeMargin: number;
  marginLevel: number | null;
  totalRealizedPnl: number;
  totalCommission: number;
  positions: Position[];
  workingOrders: WorkingOrder[];
  executions: ExecutionReport[];
  auditQueue: AuditQueueItem[];
  placeOrder: (payload: PlaceOrderPayload) => PlaceOrderResult;
  closePosition: (positionId: string) => PlaceOrderResult;
  cancelWorkingOrder: (orderId: string) => void;
  resetDemoAccount: () => void;
  updateAuditItemStatus: (
    id: string,
    status: AuditQueueItem['status'],
    badgeTone: AuditQueueItem['badgeTone']
  ) => void;
  lastResetNotice: string | null;
  clearResetNotice: () => void;
}

const TradingContext = createContext<TradingContextValue | null>(null);

function readInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (hash === 'terminal' || hash === 'portal' || hash === 'admin' || hash === 'api') {
    return hash;
  }
  return 'home';
}

function loadPersistedState(): PersistedState {
  const fallback: PersistedState = {
    balance: INITIAL_BALANCE,
    positions: INITIAL_POSITIONS,
    workingOrders: INITIAL_WORKING_ORDERS,
    executions: INITIAL_EXECUTIONS,
    auditQueue: INITIAL_AUDIT_QUEUE,
    execCounter: 94013,
    orderCounter: 8822,
    posCounter: 1004,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (
      typeof parsed.balance === 'number' &&
      Array.isArray(parsed.positions) &&
      Array.isArray(parsed.workingOrders) &&
      Array.isArray(parsed.executions)
    ) {
      return {
        balance: parsed.balance,
        positions: parsed.positions,
        workingOrders: parsed.workingOrders,
        executions: parsed.executions,
        auditQueue: Array.isArray(parsed.auditQueue) ? parsed.auditQueue : INITIAL_AUDIT_QUEUE,
        execCounter: typeof parsed.execCounter === 'number' ? parsed.execCounter : 94013,
        orderCounter: typeof parsed.orderCounter === 'number' ? parsed.orderCounter : 8822,
        posCounter: typeof parsed.posCounter === 'number' ? parsed.posCounter : 1004,
      };
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function utcTimestamp(): string {
  const now = new Date();
  const iso = now.toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 19)} UTC`;
}

export function TradingProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [instruments] = useState<Instrument[]>(INITIAL_INSTRUMENTS);
  const [activeSymbol, setActiveSymbol] = useState<string>('EUR/USD');
  const [state, setState] = useState<PersistedState>(loadPersistedState);
  const [lastResetNotice, setLastResetNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes.
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = nextRoute === 'home' ? '' : `#${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const instrumentMap = useMemo(() => {
    const map = new Map<string, Instrument>();
    instruments.forEach((inst) => map.set(inst.symbol, inst));
    return map;
  }, [instruments]);

  const metrics = useMemo(() => {
    let unrealizedPnl = 0;
    let usedMargin = 0;
    for (const pos of state.positions) {
      const inst = instrumentMap.get(pos.symbol);
      if (!inst) continue;
      unrealizedPnl += calculatePositionPnl(pos, inst);
      usedMargin += calculatePositionMargin(pos.lots, inst);
    }
    const equity = state.balance + unrealizedPnl;
    const freeMargin = equity - usedMargin;
    const marginLevel = usedMargin > 0 ? (equity / usedMargin) * 100 : null;

    let totalRealizedPnl = 0;
    let totalCommission = 0;
    for (const ex of state.executions) {
      totalCommission += ex.commission;
      if (typeof ex.realizedPnl === 'number') {
        totalRealizedPnl += ex.realizedPnl;
      }
    }

    return {
      unrealizedPnl,
      usedMargin,
      equity,
      freeMargin,
      marginLevel,
      totalRealizedPnl,
      totalCommission,
    };
  }, [state.balance, state.positions, state.executions, instrumentMap]);

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): PlaceOrderResult => {
      const inst = instrumentMap.get(payload.symbol);
      if (!inst) {
        return { ok: false, message: `Unknown instrument: ${payload.symbol}` };
      }
      const cleanLots = Number.isFinite(payload.lots) ? Math.max(0.01, Number(payload.lots.toFixed(2))) : 1.0;

      if (payload.type === 'Market') {
        const fillPrice = payload.side === 'BUY' ? inst.ask : inst.bid;
        const formattedFill = formatPrice(fillPrice, inst);
        const execId = `ACK-${state.execCounter}`;
        const posId = `POS-${state.posCounter}`;
        const commission = Number((cleanLots * inst.commPerLot).toFixed(2));
        const ts = utcTimestamp();

        const newPosition: Position = {
          id: posId,
          symbol: inst.symbol,
          side: payload.side,
          lots: cleanLots,
          entryPrice: fillPrice,
          openedAt: ts,
          sl: payload.sl?.trim() || undefined,
          tp: payload.tp?.trim() || undefined,
        };

        const newExecution: ExecutionReport = {
          execId,
          symbol: inst.symbol,
          side: payload.side,
          lots: cleanLots,
          venue: 'SIM-SANDBOX-01',
          fillPrice,
          ackStatus: 'Verified Sim Ack',
          action: 'OPEN',
          commission,
          timestamp: ts,
        };

        setState((prev) => ({
          ...prev,
          positions: [newPosition, ...prev.positions],
          executions: [newExecution, ...prev.executions],
          execCounter: prev.execCounter + 1,
          posCounter: prev.posCounter + 1,
        }));

        return {
          ok: true,
          execId,
          fillPrice,
          message: `${execId}: Simulated ${payload.side} ${cleanLots.toFixed(2)} ${inst.symbol} filled at ${formattedFill} via SIM-SANDBOX-01.`,
        };
      }

      const defaultTarget = payload.side === 'BUY' ? inst.bid : inst.ask;
      const targetPrice =
        payload.targetPrice && Number.isFinite(payload.targetPrice) && payload.targetPrice > 0
          ? payload.targetPrice
          : defaultTarget;
      const orderId = `SIM-ORD-${state.orderCounter}`;
      const newOrder: WorkingOrder = {
        id: orderId,
        symbol: inst.symbol,
        type: payload.type === 'Limit' ? 'LIMIT' : 'STOP',
        side: payload.side,
        lots: cleanLots,
        targetPrice,
        status: 'Working',
        createdAt: utcTimestamp(),
        sl: payload.sl?.trim() || undefined,
        tp: payload.tp?.trim() || undefined,
      };

      setState((prev) => ({
        ...prev,
        workingOrders: [newOrder, ...prev.workingOrders],
        orderCounter: prev.orderCounter + 1,
      }));

      return {
        ok: true,
        orderId,
        message: `${orderId}: Working ${newOrder.type} ${payload.side} ${cleanLots.toFixed(2)} ${inst.symbol} staged at ${formatPrice(targetPrice, inst)}.`,
      };
    },
    [instrumentMap, state.execCounter, state.orderCounter, state.posCounter]
  );

  const closePosition = useCallback(
    (positionId: string): PlaceOrderResult => {
      const pos = state.positions.find((p) => p.id === positionId);
      if (!pos) return { ok: false, message: 'Position not found.' };
      const inst = instrumentMap.get(pos.symbol);
      if (!inst) return { ok: false, message: 'Instrument metadata unavailable.' };

      const closePrice = pos.side === 'BUY' ? inst.bid : inst.ask;
      const realized = calculatePositionPnl(pos, inst);
      const commission = Number((pos.lots * inst.commPerLot).toFixed(2));
      const execId = `ACK-${state.execCounter}`;
      const ts = utcTimestamp();

      const closeExecution: ExecutionReport = {
        execId,
        symbol: pos.symbol,
        side: pos.side === 'BUY' ? 'SELL' : 'BUY',
        lots: pos.lots,
        venue: 'SIM-SANDBOX-01',
        fillPrice: closePrice,
        ackStatus: 'Verified Sim Ack',
        action: 'CLOSE',
        commission,
        realizedPnl: realized,
        timestamp: ts,
      };

      setState((prev) => ({
        ...prev,
        balance: Number((prev.balance + realized - commission).toFixed(2)),
        positions: prev.positions.filter((p) => p.id !== positionId),
        executions: [closeExecution, ...prev.executions],
        execCounter: prev.execCounter + 1,
      }));

      return {
        ok: true,
        execId,
        fillPrice: closePrice,
        message: `${execId}: Closed ${pos.symbol} ${pos.side} ${pos.lots.toFixed(2)} at ${formatPrice(closePrice, inst)}. Realized P&L ${realized >= 0 ? '+' : '-'}$${Math.abs(realized).toFixed(2)}.`,
      };
    },
    [instrumentMap, state.execCounter, state.positions]
  );

  const cancelWorkingOrder = useCallback((orderId: string) => {
    setState((prev) => ({
      ...prev,
      workingOrders: prev.workingOrders.filter((o) => o.id !== orderId),
    }));
  }, []);

  const resetDemoAccount = useCallback(() => {
    setState((prev) => ({
      balance: INITIAL_BALANCE,
      positions: [],
      workingOrders: [],
      executions: prev.executions,
      auditQueue: prev.auditQueue,
      execCounter: prev.execCounter,
      orderCounter: prev.orderCounter,
      posCounter: prev.posCounter,
    }));
    setLastResetNotice('Simulated balance reset to $100,000.00 on DEMO-USD-100K.');
  }, []);

  const clearResetNotice = useCallback(() => setLastResetNotice(null), []);

  const updateAuditItemStatus = useCallback(
    (id: string, status: AuditQueueItem['status'], badgeTone: AuditQueueItem['badgeTone']) => {
      setState((prev) => ({
        ...prev,
        auditQueue: prev.auditQueue.map((item) =>
          item.id === id ? { ...item, status, badgeTone, updatedAt: utcTimestamp() } : item
        ),
      }));
    },
    []
  );

  const value: TradingContextValue = {
    route,
    navigate,
    instruments,
    activeSymbol,
    setActiveSymbol,
    balance: state.balance,
    equity: metrics.equity,
    unrealizedPnl: metrics.unrealizedPnl,
    usedMargin: metrics.usedMargin,
    freeMargin: metrics.freeMargin,
    marginLevel: metrics.marginLevel,
    totalRealizedPnl: metrics.totalRealizedPnl,
    totalCommission: metrics.totalCommission,
    positions: state.positions,
    workingOrders: state.workingOrders,
    executions: state.executions,
    auditQueue: state.auditQueue,
    placeOrder,
    closePosition,
    cancelWorkingOrder,
    resetDemoAccount,
    updateAuditItemStatus,
    lastResetNotice,
    clearResetNotice,
  };

  return <TradingContext.Provider value={value}>{children}</TradingContext.Provider>;
}

export function useTrading(): TradingContextValue {
  const ctx = useContext(TradingContext);
  if (!ctx) throw new Error('useTrading must be used inside TradingProvider');
  return ctx;
}

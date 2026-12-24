import { CandlestickChart, Wallet } from 'lucide-react';
import { useTrading } from '../context/TradingContext';

interface MobileBottomNavProps {
  activeTab: 'terminal' | 'portal';
}

export function MobileBottomNav({ activeTab }: MobileBottomNavProps) {
  const { navigate } = useTrading();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-2 py-2 z-20"
    >
      <button
        type="button"
        onClick={() => navigate('terminal')}
        aria-current={activeTab === 'terminal' ? 'page' : undefined}
        className={`flex flex-col items-center gap-0.5 py-0.5 cursor-pointer transition-colors duration-state-change ${
          activeTab === 'terminal'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        <CandlestickChart className="w-[18px] h-[18px]" aria-hidden="true" />
        <span className="font-body text-label-sm font-semibold">Terminal</span>
      </button>
      <button
        type="button"
        onClick={() => navigate('portal')}
        aria-current={activeTab === 'portal' ? 'page' : undefined}
        className={`flex flex-col items-center gap-0.5 py-0.5 cursor-pointer transition-colors duration-state-change ${
          activeTab === 'portal'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        <Wallet className="w-[18px] h-[18px]" aria-hidden="true" />
        <span className="font-body text-label-sm font-semibold">Account</span>
      </button>
    </nav>
  );
}

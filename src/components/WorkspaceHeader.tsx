import { useState } from 'react';
import { BarChart3, FlaskConical, Menu, X } from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import type { AppRoute } from '../types/trading';

interface WorkspaceHeaderProps {
  activeRoute: Exclude<AppRoute, 'home'>;
  modeLabel?: string;
  contextCode: string;
  contextSublabel?: string;
  hideOnMobile?: boolean;
}

const WORKSPACE_LINKS: Array<{ route: Exclude<AppRoute, 'home'>; label: string }> = [
  { route: 'terminal', label: 'Trading Terminal' },
  { route: 'portal', label: 'Client Portal' },
  { route: 'admin', label: 'Admin Console' },
  { route: 'api', label: 'API Docs' },
];

export function WorkspaceHeader({
  activeRoute,
  modeLabel = 'Demo / Simulated Execution',
  contextCode,
  contextSublabel,
  hideOnMobile = false,
}: WorkspaceHeaderProps) {
  const { navigate } = useTrading();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`${hideOnMobile ? 'hidden md:block' : 'block'} bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-xl py-gutter-md`}
    >
      <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-gutter-lg">
        {/* Brand & Primary Nav */}
        <div className="flex items-center gap-section min-w-0">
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

          <nav
            aria-label="Ecosystem workspaces"
            className="hidden md:flex items-center gap-gutter-xs border-l border-light-outline-variant pl-gutter-lg"
          >
            {WORKSPACE_LINKS.map((link) => {
              const isActive = link.route === activeRoute;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg font-semibold transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-light-surface-variant text-light-primary border border-light-outline-variant'
                      : 'text-light-on-surface-variant border border-transparent hover:text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Execution Mode & Account Context */}
        <div className="hidden sm:flex flex-wrap items-center gap-gutter-md shrink-0">
          <span
            role="status"
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-sm bg-warning-container text-on-warning-container border border-light-outline-variant whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider">
              {modeLabel}
            </span>
          </span>

          <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant whitespace-nowrap shrink-0">
            <span
              role="status"
              aria-label="Simulated feed connected"
              className="inline-block w-2 h-2 rounded-full bg-success shrink-0"
            />
            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
              {contextCode}
            </span>
            {contextSublabel && (
              <span className="font-body text-label-sm font-semibold text-light-on-surface-variant">
                {contextSublabel}
              </span>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle workspace navigation"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile workspace links"
          className="md:hidden mt-gutter-md pt-gutter-md border-t border-light-outline-variant flex flex-col gap-1"
        >
          {WORKSPACE_LINKS.map((link) => {
            const isActive = link.route === activeRoute;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => {
                  navigate(link.route);
                  setMobileMenuOpen(false);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2 rounded-sm font-body text-label-lg font-semibold transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'bg-light-surface-variant text-light-primary border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              navigate('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-sm font-body text-label-lg font-semibold text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            Platform Overview
          </button>
        </nav>
      )}
    </header>
  );
}

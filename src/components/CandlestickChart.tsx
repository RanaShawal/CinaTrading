import { useMemo, useState } from 'react';
import { formatPrice } from '../data/seedData';
import type { Instrument } from '../types/trading';

interface CandlePoint {
  open: number;
  high: number;
  low: number;
  close: number;
  isUp: boolean;
}

interface CandlestickChartProps {
  instrument: Instrument;
  data: number[];
  compact?: boolean;
  onHoverCandle?: (candle: CandlePoint | null) => void;
}

export function CandlestickChart({
  instrument,
  data,
  compact = false,
  onHoverCandle,
}: CandlestickChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const chart = useMemo(() => {
    const minVal = Math.min(...data) * 0.9992;
    const maxVal = Math.max(...data) * 1.0008;
    const range = maxVal - minVal || 1;

    const candles: CandlePoint[] = data.map((close, idx) => {
      const open = idx === 0 ? close * 0.9997 : data[idx - 1];
      const isUp = close >= open;
      const high = Math.max(open, close) + range * 0.06;
      const low = Math.min(open, close) - range * 0.06;
      return { open, high, low, close, isUp };
    });

    return { minVal, maxVal, range, candles };
  }, [data]);

  const width = compact ? 340 : 640;
  const height = compact ? 150 : 280;
  const plotRight = compact ? 340 : 570;
  const topPad = compact ? 18 : 20;
  const plotHeight = compact ? 114 : 220;
  const gridSteps = compact ? 2 : 4;
  const startX = compact ? 20 : 28;
  const stepX = compact ? 28 : 44;
  const candleWidth = compact ? 12 : 20;

  const yForPrice = (price: number) => topPad + ((chart.maxVal - price) / chart.range) * plotHeight;

  return (
    <div className="w-full border border-light-outline-variant rounded-sm bg-light-surface p-gutter-sm">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Simulated candlestick price chart for ${instrument.symbol}`}
        onMouseLeave={() => {
          setHoveredIndex(null);
          onHoverCandle?.(null);
        }}
      >
        {/* Horizontal dashed gridlines */}
        {Array.from({ length: gridSteps + 1 }).map((_, idx) => {
          const y = topPad + (idx / gridSteps) * plotHeight;
          const priceVal = chart.maxVal - (idx / gridSteps) * chart.range;
          return (
            <g key={idx}>
              <line
                x1={0}
                y1={y}
                x2={plotRight}
                y2={y}
                stroke="#BECABC"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {!compact && (
                <text
                  x={576}
                  y={y + 4}
                  fill="#3F493F"
                  fontFamily="Space Mono, monospace"
                  fontSize="11"
                >
                  {formatPrice(priceVal, instrument)}
                </text>
              )}
            </g>
          );
        })}

        {/* Candles */}
        {chart.candles.map((candle, idx) => {
          const x = startX + idx * stepX;
          const yHigh = yForPrice(candle.high);
          const yLow = yForPrice(candle.low);
          const yOpen = yForPrice(candle.open);
          const yClose = yForPrice(candle.close);
          const color = candle.isUp ? '#00652C' : '#BA1A1A';
          const bodyTop = Math.min(yOpen, yClose);
          const bodyH = Math.max(Math.abs(yClose - yOpen), 3);
          const isHovered = hoveredIndex === idx;

          return (
            <g
              key={idx}
              className="cursor-crosshair"
              onMouseEnter={() => {
                setHoveredIndex(idx);
                onHoverCandle?.(candle);
              }}
            >
              {/* Invisible wide hit target */}
              <rect
                x={x - stepX / 2}
                y={topPad}
                width={stepX}
                height={plotHeight}
                fill={isHovered ? 'rgba(0, 101, 44, 0.06)' : 'transparent'}
              />
              <line
                x1={x}
                y1={yHigh}
                x2={x}
                y2={yLow}
                stroke={color}
                strokeWidth="1.5"
              />
              <rect
                x={x - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyH}
                fill={color}
                rx="1"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

import React from 'react';
import { Icon, RESOURCE_ICONS } from './Icon';
import { RESOURCE_META, type Resource } from '@/game/types';

/**
 * Via Roma — resource stat bar.
 * Animated fill, themed per-resource color, shows deltas on change.
 */

interface StatBarProps {
  resource: Resource;
  value: number;
  /** Previous value, for showing +/- delta. */
  previousValue?: number;
  compact?: boolean;
}

export function StatBar({ resource, value, previousValue, compact }: StatBarProps) {
  const meta = RESOURCE_META[resource];
  const icon = RESOURCE_ICONS[resource];
  const delta = previousValue !== undefined ? value - previousValue : 0;
  const widthPercent = `${Math.max(0, Math.min(100, value))}%`;

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Icon name={icon} size={compact ? 14 : 16} className={meta.colorClass} />
          <span
            className={`font-display font-semibold ${meta.colorClass} ${
              compact ? 'text-[11px]' : 'text-xs'
            } uppercase tracking-wide`}
          >
            {meta.label}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {delta !== 0 && (
            <span
              className={`font-display text-[11px] font-bold animate-fade-in ${
                delta > 0 ? 'text-stability' : 'text-porphyry-600'
              }`}
            >
              {delta > 0 ? '+' : ''}
              {delta}
            </span>
          )}
          <span
            className={`font-display font-bold text-marble-800 ${
              compact ? 'text-xs' : 'text-sm'
            } tabular-nums`}
          >
            {value}
          </span>
        </div>
      </div>
      <div className="stat-track h-2 w-full overflow-hidden rounded-full">
        <div
          className="stat-fill h-full rounded-full"
          style={{ width: widthPercent, backgroundColor: meta.colorVar }}
        />
      </div>
    </div>
  );
}

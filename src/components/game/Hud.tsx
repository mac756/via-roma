'use client';

import React from 'react';
import { StatBar } from '../ui/StatBar';
import { RESOURCE_KEYS, type GameState, type Resources } from '@/game/types';
import { ERAS } from '@/game/content/eras';
import { currentEvent } from '@/game/state/gameReducer';
import { formatYear } from '@/game/engine';

/**
 * Via Roma — heads-up display.
 * A persistent strip showing era context + the four resource bars.
 * Sits above the event card during play.
 */

interface HudProps {
  state: GameState;
  previousResources?: Resources;
}

export function Hud({ state, previousResources }: HudProps) {
  const era = ERAS[state.eraIndex];
  const { ev } = currentEvent(state);

  return (
    <div className="rounded-lg surface-marble px-5 py-4 shadow-slab">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Era context */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-bronze-500 bg-bronze-300/20">
            <span className="font-display text-sm font-bold text-bronze-600">
              {era.numeral}
            </span>
          </div>
          <div>
            <div className="font-display text-sm font-bold uppercase tracking-wide text-marble-800">
              {era.name}
            </div>
            <div className="font-body text-xs italic text-marble-500">
              {era.period}
              {ev?.year !== undefined && (
                <>
                  <span className="mx-1.5 text-bronze-400">·</span>
                  {formatYear(ev.year)}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Resource bars */}
        <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 md:max-w-xl md:grid-cols-4">
          {RESOURCE_KEYS.map((key) => (
            <StatBar
              key={key}
              resource={key}
              value={state.resources[key]}
              previousValue={previousResources?.[key]}
              compact
            />
          ))}
        </div>
      </div>
    </div>
  );
}

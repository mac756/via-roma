'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import {
  RESOURCE_KEYS,
  RESOURCE_META,
  type Choice,
  type Resources,
} from '@/game/types';

/**
 * Via Roma — event result panel.
 * Shown after the player picks a choice. Reveals the outcome narration
 * and the resource deltas, before advancing.
 */

interface EventResultProps {
  choice: Choice;
  previousResources: Resources;
  newResources: Resources;
  onContinue: () => void;
}

export function EventResult({
  choice,
  previousResources,
  newResources,
  onContinue,
}: EventResultProps) {
  return (
    <article className="animate-scale-in relative rounded-lg surface-marble shadow-slab">
      <div className="bronze-rule h-[3px] w-full rounded-t-lg" />

      <div className="p-6 sm:p-8">
        {/* Label */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-bronze-300/20 px-3 py-1">
          <Icon name="laurel-left" size={14} className="text-bronze-600" />
          <span className="font-display text-xs font-bold uppercase tracking-wider text-bronze-700">
            The Outcome
          </span>
        </div>

        {/* What you chose */}
        <p className="font-body text-sm italic text-marble-500">
          You chose:{' '}
          <span className="font-semibold not-italic text-marble-700">
            {choice.label}
          </span>
        </p>

        {/* Result narration */}
        {choice.resultText && (
          <p className="font-body mt-4 text-[17px] leading-relaxed text-marble-800 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-porphyry-700 first-letter:mr-1 first-letter:float-left first-letter:leading-[0.85]">
            {choice.resultText}
          </p>
        )}

        {/* Resource changes */}
        <div className="mt-6 rounded-md border border-marble-300/50 bg-marble-100/40 p-4">
          <div className="mb-3 font-display text-xs font-bold uppercase tracking-wider text-marble-600">
            Your Standing Changes
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
            {RESOURCE_KEYS.map((key) => {
              const before = previousResources[key];
              const after = newResources[key];
              const delta = after - before;
              const meta = RESOURCE_META[key];
              return (
                <div key={key} className="flex items-center gap-2">
                  <Icon name={RES_ICON[key]} size={16} className={meta.colorClass} />
                  <div>
                    <div className="font-display text-[11px] font-semibold uppercase text-marble-500">
                      {meta.label}
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-sm font-bold tabular-nums text-marble-800">
                        {before}
                      </span>
                      <Icon name="arrow-right" size={11} className="text-marble-400" />
                      <span className="font-display text-sm font-bold tabular-nums text-marble-800">
                        {after}
                      </span>
                      {delta !== 0 && (
                        <span
                          className={`font-display text-[11px] font-bold ${
                            delta > 0 ? 'text-stability' : 'text-porphyry-600'
                          }`}
                        >
                          ({delta > 0 ? '+' : ''}
                          {delta})
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Continue */}
        <div className="mt-6 flex justify-end">
          <Button variant="primary" onClick={onContinue}>
            Continue
            <Icon name="arrow-right" size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
}

const RES_ICON = {
  wealth: 'coin' as const,
  influence: 'wreath' as const,
  might: 'sword' as const,
  stability: 'column' as const,
};

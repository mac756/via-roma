'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import {
  RESOURCE_KEYS,
  RESOURCE_META,
  type Choice,
  type GameEvent,
  type PersonaId,
  type Resources,
} from '@/game/types';
import { CITIES } from '@/game/content/cities';
import { canChoose, formatYear } from '@/game/engine';

/**
 * Via Roma — event card.
 * The dramatic core: a narrative scene, a "Did you know" fact,
 * and the choices the player may make.
 */

interface EventCardProps {
  event: GameEvent;
  persona: PersonaId;
  resources: Resources;
  onChoose: (choice: Choice) => void;
}

export function EventCard({ event, persona, resources, onChoose }: EventCardProps) {
  const [revealedFact, setRevealedFact] = useState(false);
  const city = event.location ? CITIES[event.location] : undefined;

  return (
    <article
      key={event.id}
      className="animate-scale-in relative rounded-lg surface-marble shadow-slab"
    >
      {/* Top accent bar */}
      <div className="bronze-rule h-[3px] w-full rounded-t-lg" />

      <div className="p-6 sm:p-8">
        {/* Meta row: year + location */}
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-marble-500">
          {event.year !== undefined && (
            <span className="font-display font-semibold uppercase tracking-wider text-bronze-600">
              {formatYear(event.year)}
            </span>
          )}
          {city && (
            <span className="inline-flex items-center gap-1 italic">
              <Icon name="map-pin" size={13} className="text-porphyry-500" />
              {city.name}
              {city.modern && (
                <span className="text-marble-400">({city.modern})</span>
              )}
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="font-display text-2xl font-bold leading-snug text-marble-900 sm:text-3xl">
          {event.title}
        </h2>

        {/* Narrative */}
        <p className="font-body mt-5 text-[17px] leading-relaxed text-marble-800 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-porphyry-700 first-letter:mr-1 first-letter:float-left first-letter:leading-[0.85]">
          {event.text}
        </p>

        {/* "Did you know" — collapsible */}
        {event.fact && (
          <div className="mt-6">
            {!revealedFact ? (
              <button
                onClick={() => setRevealedFact(true)}
                className="inline-flex items-center gap-2 rounded-md border border-bronze-400/50 bg-bronze-300/15 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-bronze-700 transition-colors hover:bg-bronze-300/30"
              >
                <Icon name="scroll" size={14} />
                {event.fact.title ?? 'Did you know?'}
              </button>
            ) : (
              <div className="animate-fade-up rounded-md border-l-4 border-bronze-400 bg-bronze-300/15 px-4 py-3">
                <div className="mb-1 flex items-center gap-2">
                  <Icon name="laurel-left" size={14} className="text-bronze-600" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-bronze-700">
                    {event.fact.title ?? 'Did you know?'}
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-marble-700">
                  {event.fact.text}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Divider before choices */}
        <div className="my-6 flex items-center gap-3">
          <div className="bronze-rule flex-1" />
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.3em] text-marble-400">
            Your Choice
          </span>
          <div className="bronze-rule flex-1" />
        </div>

        {/* Choices */}
        <div className="flex flex-col gap-3">
          {event.choices.map((choice, i) => {
            const check = canChoose(choice, resources, persona);
            return (
              <ChoiceButton
                key={choice.id}
                choice={choice}
                disabled={!check.ok}
                lockReason={check.reason}
                index={i}
                onChoose={() => onChoose(choice)}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}

// ---- Choice button sub-component ----

interface ChoiceButtonProps {
  choice: Choice;
  disabled: boolean;
  lockReason?: string;
  index: number;
  onChoose: () => void;
}

function ChoiceButton({ choice, disabled, lockReason, index, onChoose }: ChoiceButtonProps) {
  return (
    <button
      onClick={onChoose}
      disabled={disabled}
      className={[
        'choice-tablet group animate-fade-up rounded-md p-4 text-left',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400',
        choice.fateful ? 'border-porphyry-300/60' : '',
      ].join(' ')}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start gap-3">
        <span
          className={[
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors',
            disabled
              ? 'border-marble-400 text-marble-400'
              : choice.fateful
                ? 'border-porphyry-500 text-porphyry-600 group-hover:bg-porphyry-500 group-hover:text-parchment-50'
                : 'border-bronze-500 text-bronze-600 group-hover:bg-bronze-400 group-hover:text-parchment-50',
          ].join(' ')}
        >
          {String.fromCharCode(65 + index)}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-semibold text-marble-900">
              {choice.label}
            </span>
            {choice.fateful && (
              <span className="inline-flex items-center gap-1 rounded-full bg-porphyry-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-porphyry-700">
                <Icon name="sword" size={11} />
                Fateful
              </span>
            )}
          </div>
          {choice.description && (
            <p className="font-body mt-1 text-sm leading-relaxed text-marble-600">
              {choice.description}
            </p>
          )}

          {/* Effects hint (when not locked) */}
          {!disabled && choice.effects && (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              {RESOURCE_KEYS.map((key) => {
                const val = choice.effects?.[key];
                if (!val) return null;
                return (
                  <span
                    key={key}
                    className={[
                      'inline-flex items-center gap-1 text-xs font-semibold tabular-nums',
                      val > 0 ? 'text-stability' : 'text-porphyry-600',
                    ].join(' ')}
                  >
                    <Icon name={RES_ICON[key]} size={12} />
                    {val > 0 ? '+' : ''}
                    {val} {RESOURCE_META[key].label}
                  </span>
                );
              })}
            </div>
          )}

          {/* Lock reason */}
          {disabled && lockReason && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-marble-400/20 px-2 py-0.5 text-xs font-semibold text-marble-500">
              <Icon name="sword" size={12} className="rotate-45" />
              {lockReason}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}

const RES_ICON = {
  wealth: 'coin' as const,
  influence: 'wreath' as const,
  might: 'sword' as const,
  stability: 'column' as const,
};

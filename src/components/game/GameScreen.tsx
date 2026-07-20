'use client';

import React, { useRef } from 'react';
import { Hud } from './Hud';
import { EventCard } from './EventCard';
import { EventResult } from './EventResult';
import { EmpireMap } from './EmpireMap';
import { useGame } from '@/game/state/GameContext';
import { currentEvent } from '@/game/state/gameReducer';
import { ERAS } from '@/game/content/eras';
import { PERSONAS } from '@/game/content/personas';
import type { Choice, Resources } from '@/game/types';

/**
 * Via Roma — main play layout.
 * Combines the HUD, the current event (or its result), and the interactive map.
 * Two-column on desktop; stacked on mobile.
 */

export function GameScreen() {
  const { state, dispatch } = useGame();
  const { era, ev } = currentEvent(state);

  // Track the resources before a choice, so the result panel can show deltas.
  const resourcesBefore = useRef<Resources>(state.resources);
  if (state.phase === 'playing' || state.phase === 'era-intro') {
    resourcesBefore.current = state.resources;
  }

  const persona = state.persona ? PERSONAS[state.persona] : null;
  if (!persona || !ev) return null;

  const onChoose = (choice: Choice) => {
    dispatch({ type: 'CHOOSE', choice, event: ev });
  };

  const showResult = state.phase === 'event-result' && state.lastChoice;
  const highlightCity = ev.location;

  return (
    <div className="bg-parchment-textured relative min-h-screen w-full px-4 py-6 sm:px-6">
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* HUD */}
        <Hud state={state} previousResources={resourcesBefore.current} />

        {/* Persona tag (small, top-right feel) */}
        <div className="mt-3 mb-4 flex items-center justify-between">
          <p className="font-body text-xs italic text-marble-500">
            Era {era.numeral} of V · {era.name}
          </p>
          <p className="font-body text-xs text-marble-500">
            {state.characterName && (
              <>
                <span className="font-semibold text-marble-800">
                  {state.characterName}
                </span>
                {' · '}
              </>
            )}
            <span className="text-bronze-600">{persona.name}</span>
          </p>
        </div>

        {/* Two-column layout: event + map */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          {/* Event column */}
          <div className="lg:col-span-3">
            {showResult && state.lastChoice ? (
              <EventResult
                choice={state.lastChoice.choice}
                previousResources={resourcesBefore.current}
                newResources={state.resources}
                onContinue={() => dispatch({ type: 'CONTINUE_AFTER_RESULT' })}
              />
            ) : (
              <EventCard
                event={ev}
                persona={persona.id}
                resources={state.resources}
                onChoose={onChoose}
              />
            )}
          </div>

          {/* Map column */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-6">
              <div className="h-[360px] w-full lg:h-[560px]">
                <EmpireMap eraId={era.id} highlightCityId={highlightCity} />
              </div>
              <p className="font-body mt-2 text-center text-xs italic text-marble-400">
                The empire at this moment in your journey. Drag to tilt the 3D relief · click a city to learn more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

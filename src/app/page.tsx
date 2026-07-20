'use client';

import React, { useEffect, useState } from 'react';
import { GameProvider, useGame } from '@/game/state/GameContext';
import { TitleScreen } from '@/components/game/TitleScreen';
import { PersonaSelect } from '@/components/game/PersonaSelect';
import { EraTransition } from '@/components/game/EraTransition';
import { GameScreen } from '@/components/game/GameScreen';
import { Epilogue } from '@/components/game/Epilogue';
import { DeathScreen } from '@/components/game/DeathScreen';
import { ERAS } from '@/game/content/eras';
import { hasContinueableSave, clearSave } from '@/game/state/persistence';
import type { PersonaId } from '@/game/types';

/**
 * Via Roma — root page.
 * Orchestrates the game phases. Hydration-safe: we render a stable shell on
 * the server and only branch on phase once mounted in the browser (the game
 * restores from localStorage after mount).
 */

export default function Page() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  );
}

function GameRouter() {
  const { state, dispatch } = useGame();
  // Avoid hydration mismatch: render nothing phase-specific until mounted.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <LoadingShell />;
  }

  switch (state.phase) {
    case 'title':
      return (
        <TitleScreen
          hasSave={hasContinueableSave()}
          onBegin={() => {
            clearSave();
            dispatch({ type: 'START_NEW_GAME' });
          }}
          onContinue={() => {
            // The provider already restored the saved state on mount, so if we
            // are still showing the title it means the save is fresh/empty.
            // Fall through to beginning a new game in that case.
            dispatch({ type: 'START_NEW_GAME' });
          }}
        />
      );

    case 'persona-select':
      return (
        <PersonaSelect
          onSelect={(id: PersonaId, name: string, age: number) =>
            dispatch({ type: 'SELECT_PERSONA', persona: id, name, age })
          }
          onBack={() => dispatch({ type: 'RESTART' })}
        />
      );

    case 'era-intro': {
      const era = ERAS[state.eraIndex];
      return (
        <EraTransition
          era={era}
          kind="intro"
          onContinue={() => dispatch({ type: 'ENTER_ERA' })}
        />
      );
    }

    case 'era-outro': {
      const era = ERAS[state.eraIndex];
      const nextEra = ERAS[state.eraIndex + 1];
      return (
        <EraTransition
          era={era}
          kind="outro"
          nextEraName={nextEra?.name}
          onContinue={() => dispatch({ type: 'ADVANCE_ERA' })}
        />
      );
    }

    case 'playing':
    case 'event-result':
      return <GameScreen />;

    case 'death': {
      const era = ERAS[state.eraIndex];
      return (
        <DeathScreen
          resources={state.resources}
          eraId={era.id}
          onRestart={() => dispatch({ type: 'RESTART' })}
        />
      );
    }

    case 'epilogue':
      return state.persona ? (
        <Epilogue
          resources={state.resources}
          persona={state.persona}
          characterName={state.characterName}
          onRestart={() => {
            clearSave();
            dispatch({ type: 'RESTART' });
          }}
        />
      ) : null;

    default:
      return <LoadingShell />;
  }
}

function LoadingShell() {
  return (
    <div className="bg-parchment-textured relative flex min-h-screen w-full items-center justify-center">
      <div className="font-display text-sm uppercase tracking-[0.3em] text-marble-500 animate-pulse-soft">
        Via Roma
      </div>
    </div>
  );
}

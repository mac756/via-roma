'use client';

/**
 * Via Roma — global game state provider.
 * Wraps the reducer, auto-persists to localStorage, and exposes a typed hook.
 */

import { createContext, useContext, useEffect, useReducer } from 'react';
import type { GameAction, GameState } from '../types';
import { INITIAL_STATE, reducer } from './gameReducer';
import { loadSave, writeSave } from './persistence';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE, (init) => {
    // On mount, attempt to restore a prior session.
    const saved = loadSave();
    return saved ? saved.state : init;
  });

  // Auto-save whenever state changes (browser only).
  useEffect(() => {
    writeSave(state);
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameProvider');
  return ctx;
}

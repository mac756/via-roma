/**
 * Via Roma — localStorage persistence.
 * Auto-saves on every state change; offers a manual continue.
 */

import type { GameState, SaveData } from '../types';

const SAVE_KEY = 'via-roma:save:v1';
export const SAVE_VERSION = 1;

/** True only in the browser (avoids SSR issues in `next build`). */
function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function loadSave(): SaveData | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (data.version !== SAVE_VERSION) return null;
    return data;
  } catch {
    return null;
  }
}

export function writeSave(state: GameState): void {
  if (!isBrowser()) return;
  try {
    const data: SaveData = {
      version: SAVE_VERSION,
      savedAt: Date.now(),
      state,
    };
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    /* storage full or unavailable — fail silently */
  }
}

export function clearSave(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    /* ignore */
  }
}

/** Whether a continue is available (not on title/persona screens). */
export function hasContinueableSave(): boolean {
  const save = loadSave();
  if (!save) return false;
  const p = save.state.phase;
  return p !== 'title' && p !== 'persona-select';
}

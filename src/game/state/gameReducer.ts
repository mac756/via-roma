/**
 * Via Roma — game state reducer.
 * Owns all transitions between phases. Pure reducer; persistence is separate.
 */

import {
  type GameAction,
  type GameState,
  type PersonaId,
} from '../types';
import { applyEffects, isDead, startingResourcesFor } from '../engine';
import { ERAS } from '../content/eras';
import { eventsForEra } from '../content/events';

export const INITIAL_STATE: GameState = {
  phase: 'title',
  persona: null,
  resources: { wealth: 50, influence: 50, might: 50, stability: 50 },
  eraIndex: 0,
  eventIndex: 0,
  log: [],
  seenEvents: [],
  turn: 0,
  characterName: '',
  age: 0,
  reputation: 50,
};

/** Begin a brand-new game: title → persona select. */
function startNewGame(): GameState {
  return { ...INITIAL_STATE, phase: 'persona-select' };
}

/** Persona chosen → apply starting resources, jump to first era intro. */
function selectPersona(
  persona: PersonaId,
  name: string,
  age: number,
): GameState {
  const resources = startingResourcesFor(persona);
  return {
    ...INITIAL_STATE,
    phase: 'era-intro',
    persona,
    resources,
    eraIndex: 0,
    eventIndex: 0,
    characterName: name,
    age,
    reputation: 50,
  };
}

/** Look up the current event in the timeline. */
export function currentEvent(state: GameState) {
  const era = ERAS[state.eraIndex];
  const events = eventsForEra(era.id);
  const ev = events[state.eventIndex];
  return { era, events, ev };
}

/** True when there are no more events in the current era. */
export function eraComplete(state: GameState): boolean {
  const { events } = currentEvent(state);
  return state.eventIndex >= events.length;
}

/** True when the current era is the last. */
function isLastEra(state: GameState): boolean {
  return state.eraIndex >= ERAS.length - 1;
}

export function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_NEW_GAME':
      return startNewGame();

    case 'SELECT_PERSONA':
      return selectPersona(action.persona, action.name, action.age);

    case 'CHOOSE': {
      const { choice, event } = action;
      const resources = applyEffects(state.resources, choice.effects);
      const turn = state.turn + 1;
      const log = [
        ...state.log,
        {
          turn,
          era: event.era,
          eventId: event.id,
          eventTitle: event.title,
          choiceId: choice.id,
          choiceLabel: choice.label,
          effects: choice.effects ?? {},
        },
      ];
      return {
        ...state,
        resources,
        turn,
        log,
        seenEvents: [...state.seenEvents, event.id],
        lastChoice: { choice, eventId: event.id },
        phase: 'event-result',
      };
    }

    case 'CONTINUE_AFTER_RESULT': {
      // Did the choice kill us?
      if (isDead(state.resources)) {
        return { ...state, phase: 'death' };
      }
      // Advance to next event in this era.
      const { events } = currentEvent(state);
      const nextIndex = state.eventIndex + 1;
      if (nextIndex < events.length) {
        return {
          ...state,
          eventIndex: nextIndex,
          lastChoice: undefined,
          phase: 'playing',
        };
      }
      // Era finished → go to era outro.
      return { ...state, phase: 'era-outro', lastChoice: undefined };
    }

    case 'ENTER_ERA': {
      // From an era-intro card into the first event of the era.
      return { ...state, phase: 'playing' };
    }

    case 'ADVANCE_ERA': {
      if (isLastEra(state)) {
        return { ...state, phase: 'epilogue' };
      }
      const nextEraIndex = state.eraIndex + 1;
      return {
        ...state,
        eraIndex: nextEraIndex,
        eventIndex: 0,
        phase: 'era-intro',
      };
    }

    case 'RESTART':
      return { ...INITIAL_STATE };

    default:
      return state;
  }
}

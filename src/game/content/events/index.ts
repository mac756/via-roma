import type { EraId, GameEvent } from '../../types';
import { foundationEvents } from './01-foundation';
import { republicEvents } from './02-republic';
import { paxEvents } from './03-pax';
import { crisisEvents } from './04-crisis';
import { fallEvents } from './05-fall';

/**
 * All events, grouped by era. Each era file owns its own timeline.
 * To add content, append an event object — no code changes needed.
 */
const EVENTS_BY_ERA: Record<EraId, GameEvent[]> = {
  foundation: foundationEvents,
  republic: republicEvents,
  pax: paxEvents,
  crisis: crisisEvents,
  fall: fallEvents,
};

export function eventsForEra(era: EraId): GameEvent[] {
  return EVENTS_BY_ERA[era] ?? [];
}

export function allEvents(): GameEvent[] {
  return [
    ...foundationEvents,
    ...republicEvents,
    ...paxEvents,
    ...crisisEvents,
    ...fallEvents,
  ];
}

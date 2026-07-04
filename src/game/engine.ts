/**
 * Via Roma — game engine.
 * Pure functions: no React, no side effects. Easy to test and reason about.
 */

import {
  RESOURCE_KEYS,
  RESOURCE_META,
  type Choice,
  type GameEvent,
  type Persona,
  type PersonaId,
  type Resources,
} from './types';
import { PERSONAS } from './content/personas';

export const RESOURCE_MIN = 0;
export const RESOURCE_MAX = 100;
export const BASE_RESOURCES: Resources = { wealth: 50, influence: 50, might: 50, stability: 50 };

/** Clamp a single resource into [0, 100]. */
export function clampResource(value: number): number {
  return Math.max(RESOURCE_MIN, Math.min(RESOURCE_MAX, value));
}

/** Clamp every resource of a vector. */
export function clampResources(resources: Resources): Resources {
  return RESOURCE_KEYS.reduce((acc, key) => {
    acc[key] = clampResource(resources[key]);
    return acc;
  }, {} as Resources);
}

/** Add two partial resource vectors, clamped. Returns a full vector. */
export function applyEffects(base: Resources, effects: Partial<Resources> = {}): Resources {
  const next: Resources = { ...base };
  for (const key of RESOURCE_KEYS) {
    next[key] = clampResource(base[key] + (effects[key] ?? 0));
  }
  return next;
}

/** Compute the starting resources for a persona. */
export function startingResourcesFor(personaId: PersonaId): Resources {
  const persona = PERSONAS[personaId];
  const bonuses = persona.bonuses;
  const weaknesses = persona.weaknesses;
  const combined: Partial<Resources> = {};
  for (const key of RESOURCE_KEYS) {
    combined[key] = (bonuses[key] ?? 0) - (weaknesses[key] ?? 0);
  }
  return applyEffects(BASE_RESOURCES, combined);
}

/**
 * Can this persona pick this choice right now?
 * Checks both resource requirements and persona gating.
 */
export function canChoose(choice: Choice, resources: Resources, persona: PersonaId | null): {
  ok: boolean;
  reason?: string;
} {
  if (choice.requirePersona && choice.requirePersona !== persona) {
    return {
      ok: false,
      reason: `Requires: ${PERSONAS[choice.requirePersona].name}`,
    };
  }
  if (choice.requires) {
    for (const key of RESOURCE_KEYS) {
      const need = choice.requires[key];
      if (need !== undefined && resources[key] < need) {
        return {
          ok: false,
          reason: `Requires ${RESOURCE_META[key].label} ${need}+`,
        };
      }
    }
  }
  return { ok: true };
}

/** Does the player meet ANY resource-zero death condition? */
export function isDead(resources: Resources): boolean {
  return RESOURCE_KEYS.some((k) => resources[k] <= RESOURCE_MIN);
}

/** Which resource killed the player (first one at zero). */
export function deathCause(resources: Resources): {
  resource: keyof Resources;
  label: string;
} | null {
  for (const key of RESOURCE_KEYS) {
    if (resources[key] <= RESOURCE_MIN) {
      return { resource: key, label: RESOURCE_META[key].label };
    }
  }
  return null;
}

/**
 * Determine the dominant resource at game's end.
 * Used to key the epilogue. Ties broken by RESOURCE_KEYS order.
 */
export function dominantResource(resources: Resources): keyof Resources {
  let best: keyof Resources = 'wealth';
  let bestVal = -1;
  for (const key of RESOURCE_KEYS) {
    if (resources[key] > bestVal) {
      bestVal = resources[key];
      best = key;
    }
  }
  return best;
}

/** A readable Roman-style year string. */
export function formatYear(year: number | undefined): string {
  if (year === undefined) return '';
  if (year < 0) return `${Math.abs(year)} BC`;
  if (year === 0) return '1 BC / 1 AD';
  return `${year} AD`;
}

/** Build a stable id for an event so log lookups are predictable. */
export function eventId(event: GameEvent): string {
  return event.id;
}

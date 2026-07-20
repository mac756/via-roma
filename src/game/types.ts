/**
 * Via Roma — core type definitions.
 * The entire game is data-driven; these types describe that data.
 */

// ---- Resources -------------------------------------------------------

export type Resource = 'wealth' | 'influence' | 'might' | 'stability';

export type Resources = Record<Resource, number>;

export const RESOURCE_KEYS: Resource[] = ['wealth', 'influence', 'might', 'stability'];

export const RESOURCE_META: Record<
  Resource,
  { label: string; icon: string; blurb: string; colorClass: string; colorVar: string }
> = {
  wealth: {
    label: 'Wealth',
    icon: 'coin',
    blurb: 'Aurei in your purse and favors in your ledger.',
    colorClass: 'text-wealth',
    colorVar: 'var(--wealth)',
  },
  influence: {
    label: 'Influence',
    icon: 'wreath',
    blurb: 'Your standing among patricians, soldiers, and the mob.',
    colorClass: 'text-influence',
    colorVar: 'var(--influence)',
  },
  might: {
    label: 'Might',
    icon: 'sword',
    blurb: 'The strength of your arm and the legions at your back.',
    colorClass: 'text-might',
    colorVar: 'var(--might)',
  },
  stability: {
    label: 'Stability',
    icon: 'column',
    blurb: 'Your health, your fortune, and the steadiness of the world.',
    colorClass: 'text-stability',
    colorVar: 'var(--stability)',
  },
};

// ---- Personas --------------------------------------------------------

export type PersonaId = 'soldier' | 'senator' | 'merchant' | 'scholar';

export interface Persona {
  id: PersonaId;
  name: string;
  title: string;
  description: string;
  /** Additive modifiers applied to the base resource vector. */
  bonuses: Partial<Resources>;
  /** What this persona is weak at — shown as flavor. */
  weaknesses: Partial<Resources>;
  /** A flavor line spoken on the persona card. */
  motto: string;
  /** Inline-SVG icon key. */
  icon: string;
}

// ---- Choices & Events ------------------------------------------------

export interface Choice {
  id: string;
  label: string;
  description?: string;
  effects?: Partial<Resources>;
  /** Minimum resource thresholds required to pick this choice. */
  requires?: Partial<Resources>;
  /** Restrict to a single persona. */
  requirePersona?: PersonaId;
  /** Short narration shown after picking (before advancing). */
  resultText?: string;
  /** Event id revealed next, regardless of linear order. */
  unlocksEvent?: string;
  /** If true, picking this marks a decisive, risky moment. */
  fateful?: boolean;
}

export interface DidYouKnow {
  title?: string;
  text: string;
}

export interface GameEvent {
  id: string;
  /** Roman-context year; negative = BC, positive = AD. For display only. */
  year?: number;
  title: string;
  era: EraId;
  /** City id (see cities.ts) this event happens in/near. */
  location?: CityId;
  /** Dramatic narrative text. */
  text: string;
  fact?: DidYouKnow;
  choices: Choice[];
}

// ---- Eras ------------------------------------------------------------

export type EraId =
  | 'foundation'
  | 'republic'
  | 'pax'
  | 'crisis'
  | 'fall';

export interface Era {
  id: EraId;
  /** Display number, e.g. "I". */
  numeral: string;
  name: string;
  period: string;
  /** Short poetic descriptor. */
  blurb: string;
  intro: EraNarration;
  outro: EraNarration;
  /** Map extent this era uses (see cities / geo). */
  mapExtent: MapExtentId;
  startYear: number;
  endYear: number;
  /** Order in the timeline. */
  order: number;
}

export interface EraNarration {
  headline: string;
  text: string;
}

// ---- Map -------------------------------------------------------------

export type MapExtentId = 'latium' | 'italy' | 'republic' | 'pax-117ad' | 'crisis' | 'fall';

export interface City {
  id: CityId;
  name: string;
  /** Modern name for orientation. */
  modern?: string;
  /** [longitude, latitude] in degrees. */
  coords: [number, number];
  /** Which eras this city is visible/relevant. */
  eras: EraId[];
  /** Short flavor shown on click. */
  flavor: string;
}

// `CityId` and `EraId` must be string-literal unions exported from their data
// files; we declare them here for cross-referencing and import them where needed.
export type CityId = string;

// ---- Game state & phases --------------------------------------------

export type Phase =
  | 'title'
  | 'persona-select'
  | 'era-intro'
  | 'playing'
  | 'event-result'
  | 'era-outro'
  | 'epilogue'
  | 'death';

export interface GameState {
  phase: Phase;
  persona: PersonaId | null;
  resources: Resources;
  eraIndex: number;
  /** Index into the current era's event list. */
  eventIndex: number;
  /** Most recent choice made (for result narration). */
  lastChoice?: { choice: Choice; eventId: string };
  /** Running tally of decisions, for the epilogue. */
  log: LogEntry[];
  /** Event ids the player has already seen. */
  seenEvents: string[];
  /** Total choices made — used for scoring/flavor. */
  turn: number;

  // ---- Character (Phase 2) ---------------------------------------------
  /** The player's chosen Roman name. Empty until set on the persona screen. */
  characterName: string;
  /** Age in years. Starts at persona-select, advances with the eras. */
  age: number;
  /**
   * Reputation (0..100). A long-term standing score, distinct from the four
   * resources — it accumulates across the whole run from fateful choices and
   * flavors the epilogue. Starts at 50.
   */
  reputation: number;
}

export interface LogEntry {
  turn: number;
  era: EraId;
  eventId: string;
  eventTitle: string;
  choiceId: string;
  choiceLabel: string;
  effects: Partial<Resources>;
}

// ---- Actions (reducer) ----------------------------------------------

export type GameAction =
  | { type: 'START_NEW_GAME' }
  | { type: 'SELECT_PERSONA'; persona: PersonaId; name: string; age: number }
  | { type: 'ENTER_ERA' }
  | { type: 'CHOOSE'; choice: Choice; event: GameEvent }
  | { type: 'CONTINUE_AFTER_RESULT' }
  | { type: 'ADVANCE_ERA' }
  | { type: 'RESTART' };

// ---- Persistence -----------------------------------------------------

export interface SaveData {
  version: number;
  savedAt: number;
  state: GameState;
}

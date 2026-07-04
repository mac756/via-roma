import type { Persona, PersonaId } from '../types';

/**
 * The four playable origins. Each shifts the starting resource vector.
 */
export const PERSONAS: Record<PersonaId, Persona> = {
  soldier: {
    id: 'soldier',
    name: 'The Soldier',
    title: 'Legionary of Rome',
    description:
      'You have marched under the eagle and bled for standards you barely understand. ' +
      'The legions are your family, the camp your home. Where Rome goes, you follow — and where you stand, Rome holds.',
    bonuses: { might: 20, stability: 10 },
    weaknesses: { influence: 15 },
    motto: 'Roma victrix. Stand, hold, endure.',
    icon: 'soldier',
  },
  senator: {
    id: 'senator',
    name: 'The Senator',
    title: 'Patrician of the Curia',
    description:
      'Your family has sat in the Senate since before the kings were driven out. ' +
      'You have read Cicero and shaken hands with Caesar. Words are your weapon, and the Republic your stage.',
    bonuses: { influence: 20, wealth: 10 },
    weaknesses: { might: 15 },
    motto: 'The Senate and the People. So it has been, so it shall be.',
    icon: 'senator',
  },
  merchant: {
    id: 'merchant',
    name: 'The Merchant',
    title: 'Trader of the Mediterranean',
    description:
      'You measure the world in amphorae and talents. From Ostia to Alexandria, your ships carry grain, garum, and quiet ambition. ' +
      'Gold is patient; empires are not. You intend to outlast both.',
    bonuses: { wealth: 20, stability: 10 },
    weaknesses: { might: 15 },
    motto: 'A rising tide lifts the cleverest ship.',
    icon: 'merchant',
  },
  scholar: {
    id: 'scholar',
    name: 'The Scholar',
    title: 'Keeper of Scrolls',
    description:
      'You have read Polybius and walked the schools of Athens. ' +
      'Where others see battles, you see patterns; where others seek glory, you seek what endures. ' +
      'Rome is your great subject — and your slow grief.',
    bonuses: { stability: 20, influence: 10 },
    weaknesses: { wealth: 15 },
    motto: 'All that is written may yet be understood.',
    icon: 'scholar',
  },
};

export const PERSONA_LIST: Persona[] = [
  PERSONAS.soldier,
  PERSONAS.senator,
  PERSONAS.merchant,
  PERSONAS.scholar,
];

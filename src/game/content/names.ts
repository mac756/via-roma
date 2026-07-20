/**
 * Via Roma — Roman name generator.
 *
 * Generates plausible Roman names from curated praenomina (given names),
 * nomina (clan/gens names), and cognomina (family nicknames). Names are
 * drawn from real Republican/Imperial practice.
 *
 * Convention: <Praenomen> <Nomen> <Cognomen>, e.g. "Gaius Marius Cicero".
 * Roman women were typically named the feminine of their nomen (e.g. Julia,
 * Claudia) sometimes with an ordinal (Julia Secunda); we model that too.
 */

// Praenomina — the personal given name, of which Rome used only ~18.
const PRAENOMINA_M = [
  'Gaius', 'Lucius', 'Marcus', 'Quintus', 'Publius', 'Gnaeus', 'Aulus',
  'Titus', 'Sextus', 'Decimus', 'Manius', 'Servius', 'Numerius', 'Tiberius',
];

// Nomina — the gens/clan name, inherited.
const NOMINA_M = [
  'Julius', 'Claudius', 'Cornelius', 'Sempronius', 'Aemilius', 'Fabius',
  'Valerius', 'Antonius', 'Domitius', 'Junius', 'Cassius', 'Pompeius',
  'Livius', 'Tullius', 'Octavius', 'Flavius', 'Aurelius', 'Septimius',
  'Constantius', 'Theodosius',
];

// Cognomina — the family branch / nickname.
const COGNOMINA_M = [
  'Cicero', 'Brutus', 'Crassus', 'Scipio', 'Cato', 'Sulla', 'Marius',
  'Africanus', 'Rufus', 'Longus', 'Niger', 'Albus', 'Severus', 'Magnus',
  'Tacitus', 'Trajanus', 'Hadrianus', 'Aurelianus', 'Constantinus',
];

// Feminine nomina — Roman women took the feminine of their gens.
const NOMINA_F = [
  'Julia', 'Claudia', 'Cornelia', 'Livia', 'Aemilia', 'Valeria', 'Antonia',
  'Domitia', 'Junia', 'Cassia', 'Flavia', 'Aurelia', 'Septimia', 'Pompeia',
];

// Agnomina for women — often ordinals or distinguishing traits.
const COGNOMINA_F = [
  'Prima', 'Secunda', 'Tertia', 'Major', 'Minor', 'Paulina', 'Lepida',
  'Drusilla', 'Messa', 'Silana', 'Procilla', 'Marcella', 'Avita',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export type RomanNameGender = 'm' | 'f';

export interface RomanName {
  full: string;
  praenomen?: string;
  nomen: string;
  cognomen: string;
}

/**
 * Generate a Roman name. Default gender 'm'; pass 'f' for feminine names.
 * Persona-neutral — the caller decides gender mapping if it wants to.
 */
export function generateRomanName(gender: RomanNameGender = 'm'): RomanName {
  if (gender === 'f') {
    const nomen = pick(NOMINA_F);
    const cognomen = pick(COGNOMINA_F);
    return { full: `${nomen} ${cognomen}`, nomen, cognomen };
  }
  const praenomen = pick(PRAENOMINA_M);
  const nomen = pick(NOMINA_M);
  const cognomen = pick(COGNOMINA_M);
  return { full: `${praenomen} ${nomen} ${cognomen}`, praenomen, nomen, cognomen };
}

/** Lightly validate/sanitize a user-typed name. */
export function cleanName(input: string): string {
  const trimmed = input.trim().replace(/\s+/g, ' ');
  if (!trimmed) return '';
  if (trimmed.length > 40) return trimmed.slice(0, 40);
  return trimmed;
}

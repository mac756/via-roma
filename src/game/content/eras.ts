import type { Era, EraId } from '../types';

/**
 * The five eras of the Roman timeline, in chronological order.
 * Each carries poetic intro/outro narration and a map-extent reference.
 */
export const ERAS: Era[] = [
  {
    id: 'foundation',
    numeral: 'I',
    name: 'Foundation & Kings',
    period: '753 – 509 BC',
    blurb: 'A handful of huts on seven hills, dreamed into an empire.',
    intro: {
      headline: 'Ab Urbe Condita — From the Founding of the City',
      text: 'Before the legions, before the Senate, before the name Rome meant anything at all, there were hills and shepherds and a she-wolf. This is the age of myth made flesh — of brothers and blood, of kings and the women who shaped a people. The city is not yet born. You arrive at its first breath.',
    },
    outro: {
      headline: 'The Last King Is Driven Out',
      text: 'Tarquin the Proud flees into exile. The monarchy is dead. In its place, something untried: a Res Publica, a public thing, owned by no one man. The Senate swears it will never again bow to a crown. Whether that oath holds — whether you believe it — is a question for the centuries to come.',
    },
    mapExtent: 'latium',
    startYear: -753,
    endYear: -509,
    order: 0,
  },
  {
    id: 'republic',
    numeral: 'II',
    name: 'The Republic',
    period: '509 – 27 BC',
    blurb: 'Senates, consuls, and the long duel with Carthage.',
    intro: {
      headline: 'Senatus Populusque Romanus',
      text: 'The Republic is young and hungry. Its armies march beyond Latium, beyond Italy, into a wider and more dangerous world. To the south, a merchant empire called Carthage rules the sea and covets the same shores you do. Two civilizations cannot share one Mediterranean. One will burn.',
    },
    outro: {
      headline: 'The Republic Dies in its Own Triumph',
      text: 'Caesar is dead on the Senate floor, and the Republic he crossed a river to rule dies with him — slowly, in civil wars, until a single name rises above the rest. Octavian will be called Augustus. The Republic will keep its forms and lose its soul. A new age dawns, draped in the old words.',
    },
    mapExtent: 'republic',
    startYear: -509,
    endYear: -27,
    order: 1,
  },
  {
    id: 'pax',
    numeral: 'III',
    name: 'Pax Romana',
    period: '27 BC – 180 AD',
    blurb: 'The long peace, and the price of keeping it.',
    intro: {
      headline: 'Pax Augusta — The Peace of Augustus',
      text: 'An emperor sits where consuls once stood, and calls it tradition. Rome is at peace — a peace bought with legions and silence. The borders creep outward toward their farthest reach. Roads, aqueducts, marble. For a century and more, the world calls this civilization. It is the high noon of an empire.',
    },
    outro: {
      headline: 'The Last Good Emperor',
      text: 'Marcus Aurelius dies in a tent on the Danube, leaving the empire to a son unworthy of it. The plague walks the streets of Rome alongside his funeral procession. The golden century is over. What follows will test whether an empire built for peace can survive an age of fire.',
    },
    mapExtent: 'pax-117ad',
    startYear: -27,
    endYear: 180,
    order: 2,
  },
  {
    id: 'crisis',
    numeral: 'IV',
    name: 'The Crisis of the Third Century',
    period: '235 – 284 AD',
    blurb: 'Fifty years of emperors, plagues, and fracture.',
    intro: {
      headline: 'The Empire Breaks in Three',
      text: "In a single year, six men may claim the purple; in a single decade, twenty. The frontiers buckle. A plague takes thousands a day. In the east, Palmyra rises; in the west, a Gallic empire declares itself free. Rome still stands, but Rome no longer rules all it once did. This is the empire's longest night.",
    },
    outro: {
      headline: 'An Empire Cut to Size to Survive',
      text: 'Diocletian does the unthinkable: he divides the imperial office, shares it, tethers it to four hands. The bleeding stops — for now. But a house divided cannot help but remember the crack. From here, there will always be an East and a West. The map will never be quite whole again.',
    },
    mapExtent: 'crisis',
    startYear: 235,
    endYear: 284,
    order: 3,
  },
  {
    id: 'fall',
    numeral: 'V',
    name: 'Division & Fall',
    period: '284 – 476 AD',
    blurb: 'Two Romes, one faith, and the long, slow ending.',
    intro: {
      headline: 'A New Rome, a New God',
      text: "Constantine builds a second capital on the Bosphorus and places a new sign on his banners. Christ, once a criminal of a minor province, will soon be the empire's lord. The center of gravity drifts east. In the west, the old capital grows thinner, poorer, lonelier — a city of memory, waiting for visitors it will not welcome.",
    },
    outro: {
      headline: 'The Last Emperor',
      text: 'Odoacer does not bother to kill the boy on the throne. He simply sends the imperial regalia to Constantinople and says: there is no need of a western emperor now. The year is 476. The city Romulus founded, a child named Romulus closes. The empire in the west does not fall so much as exhale, after twelve hundred years, and is still.',
    },
    mapExtent: 'fall',
    startYear: 284,
    endYear: 476,
    order: 4,
  },
];

export const ERA_BY_ID: Record<EraId, Era> = Object.fromEntries(
  ERAS.map((e) => [e.id, e]),
) as Record<EraId, Era>;

export function getEra(id: EraId): Era {
  return ERA_BY_ID[id];
}

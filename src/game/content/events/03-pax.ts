import type { GameEvent } from '../../types';

/**
 * Era III — Pax Romana (27 BC – 180 AD)
 * The long peace, and the price of keeping it.
 */
export const paxEvents: GameEvent[] = [
  {
    id: 'pax-augustus',
    year: -27,
    title: 'The First Emperor',
    era: 'pax',
    location: 'rome',
    text: "Octavian — adoptive son of the murdered Caesar, victor of every civil war — stands before the Senate and, with perfect theatre, hands back all his extraordinary powers. He declares the Republic restored. The Senate, as though scripted, refuses, and showers him instead with new honours and a new name: Augustus, \"the revered one.\" He has, in truth, kept every real power and given up only its names. He has also asked for your counsel — quietly, in a private garden — on how a man may rule a republic that would kill a king. It is a delicate question. He is watching your face.",
    fact: {
      title: 'Did you know?',
      text: "Augustus claimed to have found Rome a city of brick and left it a city of marble. He ruled for 41 years and died in his bed — a feat almost none of his successors would manage. His reign is the template every later emperor measured themselves against.",
    },
    choices: [
      {
        id: 'counsel-civic',
        label: "Counsel him to govern through the Senate's forms",
        description: "Keep the Republic's theatre intact; rule from behind it.",
        effects: { influence: 8, stability: 5, might: -2 },
        resultText:
          "You advise that the safest crown is the one no one can see. Augustus listens, then nods slowly. \"Govern through the consulships, the priesthoods, the tribunes,\" you say. He will take the advice. The Republic will keep its masks for three hundred years — and men will die for the masks long after the face behind them is forgotten.",
        requirePersona: 'senator',
      },
      {
        id: 'build-rome',
        label: "Offer your fortune to rebuild the city's temples",
        description: 'Marble is the most persuasive propaganda there is.',
        effects: { wealth: -8, influence: 9, stability: 4 },
        resultText:
          "You pledge a temple, an aqueduct, a colonnade — far more than you can truly afford. Augustus clasps your hand and weeps, gracefully. When the buildings rise, your family's name is carved into their very stone. You have bought a kind of immortality, and the goodwill of the most powerful man alive.",
        requirePersona: 'merchant',
      },
      {
        id: 'retire-quiet',
        label: 'Bow out and retire to your estates',
        description: 'The powerful are dangerous neighbors. You prefer your vines.',
        effects: { stability: 8, wealth: 4, influence: -4 },
        resultText:
          "You murmur something noncommittal, make your excuses, and leave for the country. Within the month a quiet warning arrives: Augustus noticed your departure, and is not offended, only watchful. You keep your head down, your wine-cellars full, and your opinions to yourself for a long time. It is a good life. Mostly.",
      },
    ],
  },
  {
    id: 'pax-nero-fire',
    year: 64,
    title: 'The Great Fire of Rome',
    era: 'pax',
    location: 'rome',
    text: "For nine days and nights Rome has burned. Ten of her fourteen districts are ash; a million people are homeless, sleeping in the fields or the temples that survived. And the emperor Nero, who was at Antium when it began, has returned — not to organize relief, by many accounts, but to watch the blaze from a tower, singing the Sack of Ilium to his lyre. (He denies it.) Now he has a plan to rebuild the city, grander and more regular — and at its centre, a vast golden palace for himself, the Domus Aurea, on land conveniently cleared by the flames. He is asking the city's elites to contribute. Lavishly. The rumours about who really started the fire are already spreading. You must decide what to do, and quickly, before the blame finds a home on you.",
    fact: {
      title: 'Did you know?',
      text: "Nero almost certainly did not \"fiddle\" while Rome burned — the fiddle didn't exist yet, and he was 35 miles away. But to deflect suspicion he blamed the city's small, strange new cult of Christians, launching the empire's first recorded persecution of them. The fiddle story was invented by his enemies after his death.",
    },
    choices: [
      {
        id: 'relief-effort',
        label: 'Open your granaries and house the homeless',
        description: 'The city needs bread and shelter, not palaces. You provide.',
        effects: { wealth: -9, influence: 8, stability: 6 },
        resultText:
          "You throw open your warehouses and your garden villa to the displaced. The common people, who will long remember who fed them in the ash, bless your name. Nero notices your popularity with a thin smile; the Senate notices it with quiet approval. It costs you dearly in gold. It buys you something gold rarely can.",
      },
      {
        id: 'fund-nero',
        label: "Fund Nero's Golden House and curry favor",
        description: "The surest safety lies in the emperor's good graces.",
        effects: { wealth: -7, influence: 6, stability: -5, might: 2 },
        resultText:
          "You pour a fortune into Nero's Domus Aurea, and he is delighted with you, for a season. You eat at his table, hear his verses, survive. But the common folk spit at your gate, and you have tied your fate to a man everyone is beginning to hate. When he falls — and he will — they will remember who built his palace.",
      },
      {
        id: 'spread-blame',
        label: "Quietly help spread the rumour that Nero did it",
        description: 'A dangerous game, but if he falls, his enemies are your friends.',
        effects: { influence: 4, stability: -6, might: -2 },
        resultText:
          "In wine-shops and bath-houses you let fall the right words into the right ears. The story spreads. It may or may not be true; it hardly matters now. You have made yourself a small part of the machinery that will, in four years, bring Nero down. You sleep less well, but you sleep safer — for the moment.",
      },
    ],
  },
  {
    id: 'pax-hadrian',
    year: 122,
    title: "Hadrian's Wall",
    era: 'pax',
    location: 'hadrianswall',
    text: "The new emperor Hadrian has come to the cold, rain-grey edge of the world. He is a restless man — a traveler, an architect, a Greek in a Roman toga — and he has decided that the empire is large enough. Where his predecessors pushed outward, he will hold. At your feet, on a wind-scoured moor in Britannia, his engineers have staked out a line: a wall of stone and turf, 73 miles coast to coast, with a fort every mile. To the north, the painted Picts; to the south, the edge of civilization. He asks whether you will oversee a section of the build. The work is brutal; the climate, worse. But it is the emperor's direct commission.",
    fact: {
      title: 'Did you know?',
      text: "Hadrian's Wall, begun in AD 122, was held by Roman and auxiliaries for nearly 300 years. It was not primarily a defense against invasion but a controlled border — for taxing trade, monitoring movement, and projecting the simple message: beyond here is not Rome.",
    },
    choices: [
      {
        id: 'build-wall',
        label: 'Take the commission and raise the wall',
        description: 'Hard duty, but the emperor rewards those who serve.',
        effects: { might: 8, influence: 5, stability: -3, wealth: 3 },
        resultText:
          "You spend two damp, freezing years on the northern frontier, bullying masons, fighting off raids, learning the names of every fort from Banna to Maia. When you return to Rome, tanned by no sun and weathered by every wind, Hadrian greets you by name at a banquet. The wall stands. Men will walk it for centuries and call it the edge of the world.",
        fateful: true,
      },
      {
        id: 'study-frontier',
        label: "Survey the peoples and trade routes instead",
        description: 'A wall needs a mind behind it, not just muscle.',
        effects: { influence: 6, stability: 5, wealth: 4, might: -2 },
        resultText:
          "You spend your commission not on stone but on understanding — learning the tongues of the northern tribes, mapping the trade roads, writing reports Hadrian reads personally. The wall goes up a little slower but a great deal wiser. You return with a manuscript that will outlast the wall itself.",
        requirePersona: 'scholar',
      },
      {
        id: 'request-transfer',
        label: 'Beg a transfer to a warmer province',
        description: 'Life is short and Britannia is cold.',
        effects: { stability: 7, influence: -4, wealth: -2 },
        resultText:
          "You plead ill health and are reassigned, gratefully, to a quiet post in sunny Baetica. The wall rises without you. You never see it, and you tell yourself you do not mind — though sometimes, in warm southern evenings, you wonder what it would have meant to have built the edge of an empire.",
      },
    ],
  },
  {
    id: 'pax-marcus',
    year: 166,
    title: 'The Plague & the Philosopher',
    era: 'pax',
    location: 'rome',
    text: "Marcus Aurelius — the last of the so-called Five Good Emperors — is a philosopher forced to spend his life at war. For years he has campaigned on the Danube against Germanic tribes, writing his Meditations in his tent by lamplight. Now a pestilence has crossed the frontier with the returning soldiers: the Antonine Plague, perhaps smallpox, perhaps measles. A quarter of the empire may die. Bodies lie in the streets; carts cannot clear them fast enough. The emperor himself is in the field, writing about death and duty while the empire sickens behind him. He has written to you — an old correspondent — asking how a ruler should face a catastrophe that no virtue can prevent. Your reply will be read by him, and perhaps remembered.",
    fact: {
      title: 'Did you know?',
      text: "Marcus Aurelius wrote his Meditations only for himself, in Greek, never intending publication. In it he reminds himself, again and again, to accept death, to do his duty, to be neither proud nor afraid. It is perhaps the most personal document to survive from the ancient world.",
    },
    choices: [
      {
        id: 'organize-care',
        label: "Leave your reply and go organize the city's care",
        description: 'Words are fine; the dying need hands.',
        effects: { stability: 4, influence: 6, might: -3, wealth: -5 },
        resultText:
          "You write a short reply — do your duty, accept what you cannot change — and then you put down the pen and go to work: organizing burial-crews, opening temples as hospitals, importing grain. Thousands live who would have died. When the plague finally recedes, the city remembers. Marcus writes to thank you, briefly, and signs it 'brother.'",
      },
      {
        id: 'write-treatise',
        label: 'Write him a long letter on Stoic acceptance',
        description: 'A ruler steady in soul steadies the realm.',
        effects: { influence: 8, stability: 5, wealth: 2 },
        resultText:
          "You spend a week composing a careful letter on the Stoic principles that govern catastrophe — that what cannot be prevented must be endured with dignity, that a good man does his part though the heavens fall. Marcus reads it twice and writes back that it gave him comfort. Years later, you will find phrases of your letter echoed, faintly, in his Meditations.",
        requirePersona: 'scholar',
      },
      {
        id: 'flee-plague',
        label: 'Flee to your country estate and wait it out',
        description: 'Self-preservation is a kind of philosophy too.',
        effects: { stability: 8, wealth: -3, influence: -5 },
        resultText:
          "You pack your household and leave the city before the plague reaches your district, riding hard for the hills. You survive — most of your household survives — and you return, in time, to a city of empty houses and quiet streets. You do not write to the emperor. He does not write to you. You tell yourself this was wisdom. Some nights it even sounds like wisdom.",
      },
    ],
  },
];

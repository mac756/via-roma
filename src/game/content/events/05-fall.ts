import type { GameEvent } from '../../types';

/**
 * Era V — Division & Fall (284 – 476 AD)
 * Two Romes, one faith, and the long, slow ending.
 */
export const fallEvents: GameEvent[] = [
  {
    id: 'fall-constantine',
    year: 312,
    title: 'In Hoc Signo Vinces',
    era: 'fall',
    location: 'rome',
    text: "Constantine, marching on Rome to seize the western throne, reports a vision: a cross of light in the noon sky, and the words \"In this sign, conquer.\" He has ordered his soldiers to paint the chi-rho, the symbol of the despised Christian god, on their shields. Tomorrow he fights his rival Maxentius at the Milvian Bridge, just north of the city, with the fate of the western empire in the balance. Whatever the truth of the vision, Constantine believes it — or finds it useful to believe. Tonight, in his tent, he has asked you — a figure of the old Roman religion — what you make of this strange new sign and stranger new god. He is genuinely uncertain, and he is listening.",
    fact: {
      title: 'Did you know?',
      text: "Whether Constantine's vision was genuine or political theatre (or both) is still debated. But the consequences are not: within a generation, Christianity went from a persecuted cult to the empire's favored faith, and within two, to its only legal one. The Battle of the Milvian Bridge (AD 312) is one of the hinge-points of Western history.",
    },
    choices: [
      {
        id: 'embrace-christ',
        label: 'Tell him the new god may be the true one',
        description: 'The old gods have not saved the empire. Perhaps this one will.',
        effects: { influence: 7, stability: 6, wealth: 3, might: -2 },
        resultText:
          "You tell Constantine, carefully, that the gods of Rome have seemed absent in this age of troubles, and that perhaps the god of the Christians has shown himself precisely because he is true. He nods slowly, as though he hoped to hear exactly this. Tomorrow he will win at the Milvian Bridge, and within a year he will issue the Edict of Milan, ending the persecution. You will, by then, have been quietly baptized. Your old household gods are packed away in a chest, and not spoken of.",
        fateful: true,
      },
      {
        id: 'counsel-tolerance',
        label: 'Counsel religious tolerance for all faiths',
        description: 'An empire of many gods has held for a thousand years.',
        effects: { influence: 6, stability: 5, might: 2 },
        resultText:
          "You urge him not to bind the empire to a single, narrow cult. \"Rome has room for a thousand gods,\" you say, \"and has prospered by it.\" Constantine listens politely, fights under the Christian banner anyway, and wins. But he remembers your counsel: the Edict of Milan he issues the next year grants tolerance to all religions, not just his own. Your voice is faintly in it.",
      },
      {
        id: 'hold-old-gods',
        label: 'Defend the old Roman religion openly',
        description: 'A dangerous stance, soon to be a forbidden one.',
        effects: { influence: -4, stability: -3, might: 4, wealth: -2 },
        resultText:
          "You speak for Jupiter, for Mars, for the gods under whom Rome conquered the world. Constantine hears you out — he is not yet a persecutor — but his eyes are elsewhere. The battle is won under the cross; within a generation the old temples will be closed, their fires put out. You have spoken for a faith at the moment of its long, slow eclipse. You will keep your own household gods in secret for the rest of your life.",
      },
    ],
  },
  {
    id: 'fall-sack-410',
    year: 410,
    title: 'The City that Took the World is Taken',
    era: 'fall',
    location: 'rome',
    text: "For eight hundred years no foreign enemy has entered Rome. Now, on a summer night, the Visigoths under Alaric have broken through the Salarian Gate. The city that took the world is being taken. The sack will last three days; it will be comparatively restrained, by the standards of sacks — Alaric is a Christian, of a sort, and orders the churches spared — but the psychological wound is mortal. Saint Jerome, far away in Bethlehem, will write that the news has struck him dumb, that the light of the world has gone out. You are in Rome as it falls. The Goths are in the streets. You have minutes to decide what you carry, and what you become.",
    fact: {
      title: 'Did you know?',
      text: "The Sack of Rome in 410 shook the entire Mediterranean world. The historian Augustine of Hippo began writing his City of God largely in response to pagans who blamed the disaster on Rome's abandonment of her old gods for Christianity. The book took him thirteen years and became one of the most influential works in Western thought.",
    },
    choices: [
      {
        id: 'defend-barricade',
        label: 'Seize a sword and hold a barricade',
        description: 'If the city dies, you die with it, standing.',
        effects: { might: 9, stability: -7, influence: 4, wealth: -5 },
        resultText:
          "You rip an old gladius from a wall-display, gather a handful of slaves and neighbours, and block a side-street with carts and furniture. You hold it through the worst of the first night, saving perhaps a hundred lives from the looters. By dawn you are wounded, exhausted, and famous in your district. When the Goths withdraw, your barricade is one of the things the survivors speak of. The city did not save you. You saved a little of the city.",
        fateful: true,
      },
      {
        id: 'ransom-citizens',
        label: 'Buy the freedom of captured citizens',
        description: 'Gold can do what swords cannot, tonight.',
        effects: { wealth: -10, influence: 8, stability: 3 },
        resultText:
          "You take your household gold — generations of it — and walk out into the chaos to buy lives from the Gothic captains. One by one you ransom neighbours, strangers, even enemies. Your treasury is emptied. By the time the Goths leave, dozens of Romans owe their freedom to you. Your fortune is gone; a quieter, stronger kind of wealth has taken its place.",
        requirePersona: 'merchant',
      },
      {
        id: 'flee-to-ravenna',
        label: 'Flee north to the safety of Ravenna',
        description: 'The court moved there for a reason. So can you.',
        effects: { stability: 7, wealth: 4, influence: -3 },
        resultText:
          "You pack what you can carry and slip out through a northern gate before the Goths seal the city. The marsh-road to Ravenna is choked with refugees; you join them, anonymous. In the marsh-city you are safe behind its lagoons and walls, where the emperors already shelter. But you will never see Rome whole again, and you know it. The city you fled is the city of your childhood, and it is no more.",
      },
    ],
  },
  {
    id: 'fall-sack-455',
    year: 455,
    title: 'The Vandals',
    era: 'fall',
    location: 'rome',
    text: "Forty-five years after the Goths, a second sack — and a worse one. The Vandals, under their king Genseric, have sailed up from Carthage (which they took a generation ago) and entered Rome almost unopposed. For fourteen days they strip the city methodically, taking the gilded bronze tiles off the temples, the golden candlesticks from the churches, and — it is said — the ancient treasures looted from Jerusalem itself, carried to Rome by Titus four centuries earlier. The emperor has fled; the bishop, Leo, has gone out to beg Genseric for restraint, and been partly granted it: there will be no general massacre, no burning. But the looting is total. You are still here. You survived the Goths. You must decide how you survive the Vandals.",
    fact: {
      title: 'Did you know?',
      text: "The Vandals' thoroughness gave us the modern word \"vandalism.\" Their sack of Rome in 455 was so complete that, unlike the Goths' restraint in 410, it left the city permanently diminished. Twenty-one years later, the western empire itself would be gone.",
    },
    choices: [
      {
        id: 'hide-treasures',
        label: 'Hide what treasures you can and stay hidden',
        description: 'Survive the looting; preserve what can be preserved.',
        effects: { wealth: 4, stability: 5, influence: -3 },
        resultText:
          "You wall up your silver in a cistern, bury your coins in the garden, and hide your family in the cellar of a church the Vandals have agreed to spare. For two weeks you listen to the sounds of your city being dismantled above you. When the Vandal ships finally sail, you emerge to a gutted Rome — but alive, and with a portion of your fortune intact. You have learned the only lesson left: that to endure is itself a victory.",
      },
      {
        id: 'parley-genseric',
        label: 'Go out and parley with Genseric himself',
        description: 'A king is a man; appeal to the man.',
        effects: { influence: 9, stability: 4, might: -2, wealth: -4 },
        resultText:
          "You walk out, unarmed and in plain clothes, and ask — in the Vandal tongue, which you have spent months learning — for an audience. Astonished, Genseric grants one. You cannot stop the sack, but you secure a promise: your district will be touched last, and lightly. Hundreds of your neighbours survive because you walked out to meet a barbarian king and spoke to him in his own language.",
        requirePersona: 'scholar',
      },
      {
        id: 'lead-evacuation',
        label: 'Lead your district to safety outside the walls',
        description: "Better the road than the looter's hand.",
        effects: { might: 6, influence: 5, stability: -5, wealth: -6 },
        resultText:
          "You organize your entire street — women, children, the old, the sick — into a column and march them out the southern gate before the Vandals close the net. The road is dangerous; two die of exposure in the hills. But dozens live who would have been killed or carried off into slavery. You will be remembered, in the village where you settle, as the one who brought them out of Rome. It is enough. It is almost more than enough.",
      },
    ],
  },
  {
    id: 'fall-odoacer',
    year: 476,
    title: 'The Last Emperor',
    era: 'fall',
    location: 'ravena',
    text: "It ends not with a battle but with a letter. Odoacer, a Germanic chieftain commanding Rome's own armies in Italy, has deposed the boy-emperor Romulus Augustulus — a child nicknamed, cruelly, \"Little Augustus.\" Odoacer does not kill him; he simply sends the imperial regalia, the purple cloak and diadem, east to Constantinople, with the message that there is no longer any need of a western emperor. One emperor in the east will do. And so, twelve hundred and twenty-nine years after a twin named Romulus founded a city, a boy named Romulus closes it. You are old now. You have lived through plagues, sacks, the rise of a new god and the slow death of an old empire. You are among those who must decide, in these last days, what you will carry forward into whatever comes next.",
    fact: {
      title: 'Did you know?',
      text: "The year 476 is the conventional date for the \"fall of Rome,\" but almost no one at the time thought of it that way. The eastern empire in Constantinople continued for nearly another thousand years, until 1453. To contemporaries, Odoacer's act was a bureaucratic rearrangement, not a cataclysm. The idea that Rome \"fell\" was a story later ages told themselves.",
    },
    choices: [
      {
        id: 'preserve-knowledge',
        label: 'Devote your remaining years to copying the old books',
        description: 'Empires die. Their books need not.',
        effects: { influence: 8, stability: 6, wealth: -3 },
        resultText:
          "You gather what scrolls you can — Virgil, Livy, the Stoics, the engineers — and sit down to copy them, by lamplight, into fresh parchment, for whoever comes after. The empire is gone; the words remain. Long after your hand has stilled, a monk in some future century will open one of your codices and read a line of Cicero, and the thread will not have broken. This is, perhaps, the only kind of immortality worth having.",
        fateful: true,
      },
      {
        id: 'serve-new-order',
        label: 'Offer your service to Odoacer and his kingdom',
        description: 'The land endures; only its masters change.',
        effects: { influence: 7, stability: 5, wealth: 4, might: 2 },
        resultText:
          "You ride to Odoacer's camp and offer him the only thing you have left: your knowledge of how this land is administered — the taxes, the aqueducts, the grain-ration. He accepts, gruffly. Under his rough kingdom, the aqueducts keep flowing, the laws keep functioning, and most people's lives go on much as before. You have helped to build a bridge between one world and the next. History will not record your name. The aqueducts will run.",
      },
      {
        id: 'walk-to-east',
        label: 'Take ship east, to the Rome that still stands',
        description: 'The empire is not dead — it has only moved.',
        effects: { stability: 7, wealth: -5, influence: 3 },
        resultText:
          "You sell what little remains and book passage to Constantinople, the New Rome, where the empire lives on. You will spend your final years under its golden domes, speaking Greek, watching processions of an emperor who still calls himself Roman. Sometimes, in the eastern evenings, you tell the young men there about the old city, the seven hills, the forum where the world was governed. They listen politely. They cannot quite believe it was ever real.",
      },
    ],
  },
];

import type { GameEvent } from '../../types';

/**
 * Era II — The Republic (509 – 27 BC)
 * Carthage, slave revolts, and the man who broke the Republic to rule it.
 */
export const republicEvents: GameEvent[] = [
  {
    id: 'republic-cannae',
    year: -216,
    title: 'Hannibal at the Gates',
    era: 'republic',
    location: 'cannae',
    text: "For two years the Carthaginian Hannibal has camped in Italy, untouchable, having crossed the Alps with elephants, snow, and war. Now, at a place called Cannae, he has done the impossible: encircled and annihilated a Roman army eighty thousand strong. The dust has not settled. Fifty thousand citizens lie dead on the plain — a generation of senators' sons among them. In Rome there is panic; men speak of abandoning the city. The Senate convenes, and the question is whether to beg terms or fight on. You are summoned.",
    fact: {
      title: 'Did you know?',
      text: "Hannibal's double-envelopment at Cannae (216 BC) is still studied in every military academy on earth as the perfect battle of annihilation. After it, Rome refused to negotiate, raised new legions from boys and slaves, and simply outlasted him — for sixteen more years.",
    },
    choices: [
      {
        id: 'fight-on',
        label: 'Refuse surrender — "Rome does not treat with enemies on her soil"',
        description: 'You vote to raise new legions and fight, whatever the cost.',
        effects: { might: 8, influence: 5, stability: -5, wealth: -4 },
        resultText:
          "You stand and refuse even to hear an envoy from Hannibal. The Senate roars approval. Boys too young to shave will be given men's armor; slaves will be freed to fight. It is monstrous — and it is Rome. The war will grind on, and Rome will outlast her genius enemy.",
        fateful: true,
      },
      {
        id: 'cautious',
        label: 'Counsel a war of delay — harass, do not engage',
        description: 'Strategy of Fabius: starve Hannibal of battles.',
        effects: { influence: 6, stability: 4, might: -2 },
        resultText:
          "You argue for the tactics of old Fabius — the Delayer — who refuses to meet Hannibal in the field and instead nips at his supply lines. The hot-bloods sneer at cowardice, but it is working. Hannibal cannot feed an army forever in a hostile land. Your counsel is remembered.",
      },
      {
        id: 'flee-south',
        label: 'Take your household south, out of his reach',
        description: 'Survive first; glory can wait.',
        effects: { wealth: -6, stability: 6, influence: -4 },
        resultText:
          "You load your wagons and leave the city before dawn. The roads south are choked with the fearful. You survive — but Rome remembers who stayed and who fled, and your name is quietly struck from certain guest-lists.",
      },
    ],
  },
  {
    id: 'republic-spartacus',
    year: -73,
    title: "The Gladiators' Revolt",
    era: 'republic',
    location: 'capua',
    text: "It began with a break-out from a gladiator school in Capua — seventy-odd slaves with kitchen knives. Now, two years on, it is an army of seventy thousand, led by a Thracian named Spartacus, and it has beaten every legion Rome has sent against it. The slaves are burning the villas of the rich along the southern coast; the road to Rome is open and undefended. The Senate, humiliated, has given the command to a rich man named Crassus, who is raising a new army by decimating — killing every tenth man of — the cowardly legions that fled. He is asking for volunteers, and for money.",
    fact: {
      title: 'Did you know?',
      text: "The revolt of Spartacus (73–71 BC) terrified Rome for two full years. After Crassus crushed it, six thousand captured rebels were crucified along the Appian Way from Capua to Rome — a line of dying men two hundred kilometers long, left as a warning.",
    },
    choices: [
      {
        id: 'join-crassus',
        label: 'Take a commission under Crassus and march',
        description: 'You will help crush the revolt by force.',
        effects: { might: 8, influence: 4, wealth: -3, stability: -3 },
        resultText:
          "You ride south with the new legions. Crassus is brutal and effective; under his whip the army learns to hold. The final battle is a slaughter, and the Appian Way grows its terrible orchard of crosses. You return hardened, and known to powerful men.",
        fateful: true,
      },
      {
        id: 'fund-legions',
        label: 'Bankroll a legion in your own name',
        description: 'Gold buys glory — and a debt Crassus will owe you.',
        effects: { wealth: -10, influence: 10, might: 3 },
        resultText:
          "You do not lift a sword. Instead you pay — for armor, for grain, for mules — and a legion marches under a standard you funded. When the victory is won, Crassus himself seeks you out to offer his thanks and a future favor. Money, as ever, makes friends.",
        requirePersona: 'merchant',
      },
      {
        id: 'shelter-runaways',
        label: 'Quietly help runaways escape by ship',
        description: 'A risky mercy. If discovered, it is treason.',
        effects: { stability: -3, wealth: -4, influence: -2, might: -2 },
        resultText:
          "You arrange for a fishing boat and a quiet cove. A few dozen souls reach freedom because of you — and you tell no one, ever. The risk was real; the reward is yours alone, a thing to think on in the dark. Some nights it is enough.",
      },
    ],
  },
  {
    id: 'republic-rubicon',
    year: -49,
    title: 'Crossing the Rubicon',
    era: 'republic',
    location: 'rubicon',
    text: "The Republic is tearing itself apart. Julius Caesar — conqueror of Gaul, beloved of his soldiers, hated by the Senate — has been ordered to disband his army and return to Rome a private citizen, or be declared an enemy of the state. He has instead marched his legions south to a small river called the Rubicon, the boundary beyond which no general may bring troops. On its bank, at dawn, he hesitates. To cross is civil war. He turns to the officers around him. You are among them. The river is narrow enough to spit across.",
    fact: {
      title: 'Did you know?',
      text: "Caesar's own words, as he stood at the Rubicon, were recorded by the historian Suetonius as a half-line of Greek verse: \"Anerrifthi kybos\" — \"Let the die be cast.\" The phrase has never faded in two thousand years.",
    },
    choices: [
      {
        id: 'cross-with-caesar',
        label: 'Urge him forward — "The die is cast"',
        description: "You will ride at Caesar's side into Rome.",
        effects: { might: 7, influence: 6, stability: -5, wealth: 3 },
        resultText:
          "You meet his eye and nod. He laughs — a strange, high laugh — and spurs his horse into the water. The whole army pours after. Within sixty days Caesar will be master of Italy, and you, who urged him on, will be among his inner circle. The Republic dies at a river no wider than a street.",
        fateful: true,
      },
      {
        id: 'plead-peace',
        label: 'Beg him to turn back and negotiate',
        description: 'There is still a road that does not run with Roman blood.',
        effects: { influence: 5, stability: 5, might: -3 },
        resultText:
          "You kneel in the mud and beg him to send envoys instead of legions. He hears you out — he always does — and then crosses anyway. But he remembers that you tried, and when the killing starts he keeps you close, perhaps as a conscience he refused to heed.",
        requirePersona: 'senator',
      },
      {
        id: 'ride-to-senate',
        label: 'Slip away and warn the Senate',
        description: 'You choose the Republic over the man.',
        effects: { influence: 7, might: -4, stability: -4, wealth: -5 },
        resultText:
          "In the night you ride hard for Rome and the Senate. Your warning lets many escape south — but it cannot save the Republic. When Caesar enters the city unopposed, your name is on a list. You will spend the civil war in exile, and your lands will be seized. You chose, and the choice chose you back.",
      },
    ],
  },
  {
    id: 'republic-ides',
    year: -44,
    title: 'The Ides of March',
    era: 'republic',
    location: 'rome',
    text: "Caesar has won every war and forgiven every enemy, and the Republic has repaid him by making him dictator for life. He wears the red boots of the old kings. A crown has been pressed into his hands three times; three times he pushed it away — too slowly, his enemies think. Now, in back rooms and shadowed gardens, a conspiracy of senators plans to do what no foreign army managed: kill him. They have asked you to join. They mean to do it tomorrow, in the Senate house, at the foot of Pompey's statue. They have shown you the daggers.",
    fact: {
      title: 'Did you know?',
      text: "Sixty senators joined the conspiracy against Caesar. They killed him with twenty-three stab wounds — but the first, fatal blow was struck, according to legend, by Caesar's own protégé Brutus, prompting Caesar's last words in Greek: \"Kai su, teknon?\" — \"You too, child?\"",
    },
    choices: [
      {
        id: 'join-conspiracy',
        label: 'Join the conspirators — for the Republic',
        description: 'You will be one of the daggers.',
        effects: { influence: 6, might: 5, stability: -6, wealth: -2 },
        resultText:
          "You take the oath. Tomorrow, beneath the statue of his old rival, you will help kill the man who spared you. The Republic, the conspirators believe, will rise reborn from his blood. (It will not. But that is a tragedy for the next year, not this hour.) You have chosen, and history will not be kind to the choice — or forget it.",
        fateful: true,
      },
      {
        id: 'warn-caesar',
        label: 'Warn Caesar and betray the plot',
        description: 'He spared you once. Now you spare him.',
        effects: { influence: 7, stability: 4, might: -3 },
        resultText:
          "You slip away to Caesar's house in the small hours. He listens, shrugs on his toga, and does not cancel the meeting — he will not be ruled by fear, he says, and besides, he has heard such warnings all his life. He thanks you with a weary smile and goes to the Senate. You will not see him alive again. But you tried.",
      },
      {
        id: 'leave-city',
        label: 'Leave Rome entirely until it is over',
        description: 'This is not your knife and not your war.',
        effects: { stability: 7, wealth: 3, influence: -5 },
        resultText:
          "You hire a fast carriage and are in the hills of Tuscany by the time the shouting begins in the Senate house. When word reaches you — Caesar dead, the city in uproar — you pour a libation to whatever gods watch over survivors, and you stay in the hills a long, long time.",
      },
    ],
  },
];

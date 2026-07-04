import type { GameEvent } from '../../types';

/**
 * Era I — Foundation & Kings (753 – 509 BC)
 * Myth, brothers, and the brutal founding of a city.
 */
export const foundationEvents: GameEvent[] = [
  {
    id: 'foundation-romulus',
    year: -753,
    title: 'The Brothers on the Hill',
    era: 'foundation',
    location: 'rome',
    text: "The Palatine rises above the Tiber, dust-coloured and wind-scoured. You stand among the first shelters — wattled walls, smoke, the smell of hides. Twin brothers pace its crest, and the air between them is a drawn blade. Romulus has dug a furrow in the earth, a sacred line marking his city; Remus, laughing, leapt across it moments ago. \"As if a ditch could keep out anyone,\" he mocked. Romulus did not laugh back. A hand rests on iron. Every eye on the hill turns to you.",
    fact: {
      title: 'Did you know?',
      text: "The founding date of Rome — April 21, 753 BC — was calculated by the scholar Varro and fixed as year 1 of the Roman calendar, ab urbe condita, \"from the founding of the city.\" Romans dated events from it for over a thousand years.",
    },
    choices: [
      {
        id: 'side-romulus',
        label: 'Stand with Romulus — the line must mean something',
        description: 'A city without borders is no city. You back the founder.',
        effects: { might: 6, influence: 4, stability: -3 },
        resultText:
          "You step to Romulus's shoulder. He does not thank you; he simply acts. By sundown Remus lies still at the foot of the furrow, and the new city has its first grave and its first warning: this place keeps its borders.",
      },
      {
        id: 'mediate',
        label: 'Throw yourself between them',
        description: 'Blood for blood is no foundation. You try to make them speak.',
        effects: { influence: 8, might: -4, stability: 5 },
        resultText:
          "You seize Remus by the arm and drag him back from the line. He shoves you off, but the moment breaks. Tonight the brothers will not reconcile — but the killing waits another day. You have bought a city its first mercy.",
      },
      {
        id: 'walk-away',
        label: 'Turn your back and let the gods decide',
        description: 'This is not your quarrel. You go to water your flocks.',
        effects: { stability: 6, wealth: 3, influence: -3 },
        resultText:
          "You walk down the hill toward the river. Behind you there is a cry, cut short. By the time you look back, only one brother stands. The gods have decided. You say a quiet prayer and go on with the living.",
      },
    ],
  },
  {
    id: 'foundation-sabine',
    year: -750,
    title: 'The Sabine Women',
    era: 'foundation',
    location: 'rome',
    text: "Rome has walls now, and men to hold them — but no women, no children, no future. Romulus sent envoys to the neighbouring tribes begging for wives and was laughed home. So he invited them all to a festival. And in the middle of the games, at a lifted cloak, the Romans seized the daughters of their guests by force. Now the Sabine fathers are marching on the Palatine, an army on the plain below. The stolen women are weeping in the huts. You were at the festival. The question of what kind of city this will be falls to you.",
    fact: {
      title: 'Did you know?',
      text: "Whatever the truth of the legend, it ended not in battle but in reconciliation — the Sabine women famously threw themselves between the armies and begged their fathers and new husbands to make peace. The two peoples merged, and the first Romans were half-Sabine.",
    },
    choices: [
      {
        id: 'defend-walls',
        label: 'Man the walls — what is taken is kept',
        description: 'You will hold the city against the Sabine fathers.',
        effects: { might: 7, influence: -4, stability: -3 },
        resultText:
          "You set men along the rampart with javelins. The Sabines come, and come, and the fighting is bitter at the gate. You hold — barely — and the cost is counted in silent huts. Rome will grow, but her first neighbours will not soon forget.",
      },
      {
        id: 'parley',
        label: 'Go down and parley with the Sabine chief',
        description: 'Words now may save more lives than spears ever will.',
        effects: { influence: 8, stability: 5, might: -2 },
        resultText:
          "You walk out unarmed to the Sabine lines. It takes all day, and all your patience, but you arrange a meeting. The women themselves will end this quarrel tomorrow — but you have made the meeting possible, and Rome her first alliance.",
        requirePersona: 'senator',
      },
      {
        id: 'shield-the-women',
        label: 'Guard the women — let them choose their own part',
        description: 'You stand between captor and captive and let them speak.',
        effects: { stability: 7, influence: 4, might: -3 },
        resultText:
          "You bar the door of the hut and tell the women they may go or stay, freely. Most choose to stay — they have nowhere else, and some have come to care for their captors. When the battle is avoided, it is a Sabine wife who carries your name home.",
      },
    ],
  },
  {
    id: 'foundation-tarquin',
    year: -509,
    title: 'Tarquin the Proud',
    era: 'foundation',
    location: 'rome',
    text: "Seven kings have ruled Rome. The last is Lucius Tarquinius Superbus — Tarquin the Proud — and he rules as no king should: by fear, by spies, by the axe. His son has done something unspeakable to a noblewoman named Lucretia, and she has stabbed herself rather than live dishonoured, exacting an oath of vengeance from the men who found her. In the forum the crowd is gathering, and a man named Brutus — long thought a fool — is speaking words no one has dared speak aloud: that there should be no more kings in Rome, ever. The king is away at war. The city is in your hands.",
    fact: {
      title: 'Did you know?',
      text: "Lucius Junius Brutus, who led the revolt, played the simpleton for years to survive Tarquin's suspicions — the very name Brutus means \"the dullard.\" He proved to be neither. His descendant, six centuries later, would be the Brutus who conspired against Julius Caesar.",
    },
    choices: [
      {
        id: 'join-revolt',
        label: 'Raise your voice with Brutus — no more kings',
        description: 'You back the Republic. The age of monarchs ends today.',
        effects: { influence: 8, stability: 4, might: 3, wealth: -3 },
        resultText:
          "You step forward into the light and add your name to the oath. The crowd roars. By nightfall the king's governors have fled and the gates are barred against his return. Rome has its first consuls — and an idea it will die defending: that no man may call himself master of Rome.",
        fateful: true,
      },
      {
        id: 'stay-neutral',
        label: 'Wait and watch from the steps',
        description: 'Kings fall and rise. You will be here for whoever wins.',
        effects: { stability: 5, wealth: 4, influence: -2 },
        resultText:
          "You lean against a column and watch history turn. The Republic is proclaimed; the king will not return. You shrug and go back to your ledgers. Whichever way the wind blows, you intend to have a roof and coin when it settles.",
      },
      {
        id: 'ride-to-king',
        label: 'Slip out to warn Tarquin',
        description: 'Treason, perhaps — or loyalty to the crown you swore to.',
        effects: { wealth: 6, influence: -6, stability: -5 },
        resultText:
          "You ride hard for the king's camp — but you are too slow. By the time you find him, Rome is already lost, her gates shut. Tarquin curses you for a late friend. You will not be welcome in the new city, and the old one has no city left.",
      },
    ],
  },
];

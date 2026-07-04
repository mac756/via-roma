import type { GameEvent } from '../../types';

/**
 * Era IV — Crisis of the Third Century (235 – 284 AD)
 * Fifty years of soldier-emperors, plague, and fracture.
 */
export const crisisEvents: GameEvent[] = [
  {
    id: 'crisis-soldier-emperors',
    year: 251,
    title: 'The Age of Thirty Tyrants',
    era: 'crisis',
    location: 'rome',
    text: "In your lifetime the empire has had more emperors than years. They are raised up by the frontier legions on the points of swords and cut down, a year or a season later, by the next pretender. The present one — a Danubian general with a strong jaw and a nervous eye — has held the purple for seven months, which is nearly a record. He is short of money, short of loyal men, and long on enemies. The Goths have crossed the Danube; the Sassanid king in the east has captured a Roman emperor and uses him as a living footstool. The general at your gate is offering a command — and a share of confiscated senatorial estates — to anyone who will help him hold Italy. It is a devil's bargain. The alternative is to be among the estates confiscated.",
    fact: {
      title: 'Did you know?',
      text: "Between 235 and 284 AD the empire saw more than twenty emperors, almost all of them murdered. The nadir came in 260, when Emperor Valerian was captured alive by the Persian king Shapur I and reportedly kept as a human mounting-block for the rest of his life — the greatest humiliation Rome ever suffered.",
    },
    choices: [
      {
        id: 'take-command',
        label: 'Take the command and march north',
        description: 'Better to wield the sword than feel its edge.',
        effects: { might: 9, influence: 5, stability: -5, wealth: 4 },
        resultText:
          "You accept the command, kiss the general's purple cloak, and ride north with a ragged army to hold the Alpine passes. You win a small battle, lose a worse one, and survive — which is more than can be said for the general, who is murdered by his own guard three months later. The new emperor, whoever he turns out to be, will need men like you. They always do.",
        fateful: true,
      },
      {
        id: 'play-factions',
        label: 'Play the rival generals against each other',
        description: 'When emperors die weekly, the survivor profits.',
        effects: { influence: 8, wealth: 6, stability: -4, might: -2 },
        resultText:
          "You decline the command — loudly, loyally — while quietly sending intelligence and coin to two of the general's rivals. When he falls, as you predicted, the victor remembers your quiet help and spares your estates. You have learned the central lesson of the age: in a world of dying kings, the wise man hedges.",
      },
      {
        id: 'fortify-estate',
        label: 'Fortify your country estate and ride out the storm',
        description: 'The empire can burn around you; your walls are strong.',
        effects: { stability: 7, wealth: -5, might: 3, influence: -3 },
        resultText:
          "You pour your fortune into walls, grain-stores, and a private guard of Gothic mercenaries. From your hilltop you watch the smoke of burning villas in the valleys below. Tax-collectors stop coming. Roads fall to bandits. You are, for a time, a little kingdom of one — safe, isolated, and watching the world you knew come slowly apart.",
      },
    ],
  },
  {
    id: 'crisis-plague',
    year: 259,
    title: 'The Plague of Cyprian',
    era: 'crisis',
    location: 'alexandria',
    text: "A new pestilence is crossing the empire, far worse than the old Antonine one. They are calling it the Plague of Cyprian, after the bishop who has described it. It begins with fever, then the eyes burn and the bowels fail; the dead are counted in thousands a day in Alexandria alone. The farms go untilled; the grain-ships sit empty at the docks; the legions thin out at their posts. In the panic, the old gods seem powerless, and a strange new cult — the Christians, who tend the sick while others flee — is winning converts by the simple act of staying. You are in Alexandria when the carts can no longer keep up with the dead.",
    fact: {
      title: 'Did you know?',
      text: "The Plague of Cyprian (AD 249–262) may have killed the Emperor Claudius Gothicus himself, and is estimated to have carried off millions. Bishop Cyprian's sermons from the plague years survive — he urged Christians to nurse the sick even at the cost of their own lives, and many did. The crisis helped Christianity grow from fringe sect to mainstream faith.",
    },
    choices: [
      {
        id: 'contain-plague',
        label: 'Seal the harbor and quarantine the sick',
        description: 'Hard measures may save the city, if not its soul.',
        effects: { might: 6, influence: 4, stability: -5, wealth: -4 },
        resultText:
          "You command the grain-fleet held in port, the city gates shut, the sick removed to the desert quarantine-camps. Alexandria rages at you; Alexandria survives. The death-toll is half what it might have been. When the pestilence recedes, the merchants who cursed you now owe you their lives, and their trade. You do not forget what the cost felt like.",
        fateful: true,
      },
      {
        id: 'join-christians',
        label: 'Join the Christians in tending the dying',
        description: 'They are the only ones staying. Perhaps they know why.',
        effects: { stability: 4, influence: 5, might: -3, wealth: -2 },
        resultText:
          "You swallow your pride and your old gods, and you go to work beside the despised sect — washing, feeding, burying. You are not yet one of them, not in your heart. But you have seen something in their fearlessness that the temples cannot offer, and you find yourself, on certain nights, praying in a new way to a new name.",
      },
      {
        id: 'flee-inland',
        label: 'Buy passage up the Nile and wait it out',
        description: 'Survival first; theology can wait.',
        effects: { stability: 8, wealth: -6, influence: -4 },
        resultText:
          "You charter a boat south, up the slow brown river, deep into the Thebaid where the plague has not yet reached. You spend a quiet, guilty year among palm-groves and old temples while Alexandria dies behind you. You survive. You prosper, eventually. But you will never speak of the boat, or what it cost you to take it.",
      },
    ],
  },
  {
    id: 'crisis-diocletian',
    year: 284,
    title: 'The Tetrarchy',
    era: 'crisis',
    location: 'rome',
    text: "A new emperor, Diocletian, has done the unthinkable: he has ended the Crisis, not by grabbing more power but by giving it away. He has divided the empire into four parts and appointed three co-rulers — a Tetrarchy, a rule of four — two senior Augusti and two junior Caesars, each governing a quarter. The frontiers are steadying; the coinage is being reformed; the chaos is, for the first time in half a century, ebbing. The price is a strange one: Rome is no longer the centre. Diocletian rules from the east, from Nicomedia, and has not even visited the old capital. He has summoned you — a trusted administrator — to take a senior post in this new, decentralized order. He wants your loyalty, and he is honest about what he offers in return.",
    fact: {
      title: 'Did you know?',
      text: "Diocletian was the only Roman emperor to ever abdicate voluntarily. After twenty years of reform, he simply retired to grow cabbages in Split (modern Croatia). When his successors begged him to return, he famously replied that if they could see his cabbages, they would not ask. He died of old age in his bed — a rare end for a Roman emperor.",
    },
    choices: [
      {
        id: 'serve-tetrarchy',
        label: 'Accept the post and serve the new order',
        description: 'Stability is worth more than tradition.',
        effects: { influence: 7, stability: 6, might: 3, wealth: 4 },
        resultText:
          "You kneel before the senior Augustus and accept the seal of office. For the next decade you will help administer a quarter of the Roman world — a grinding, thankless, necessary work. The empire breathes again. Roads are repaired; granaries fill; the frontiers hold. You will never be famous for it. You will be quietly proud of it to your last day.",
        fateful: true,
      },
      {
        id: 'reform-coinage',
        label: 'Take the post — but focus it on the currency reform',
        description: 'An empire runs on trust in its coin. You will rebuild it.',
        effects: { wealth: 8, influence: 6, stability: 4, might: -2 },
        resultText:
          "You take the seal, then immediately petition to be assigned to the financial administration, where the real crisis is. Diocletian, surprised and pleased, agrees. You spend years wrestling with inflation, debased silver, and an Edict on Maximum Prices that mostly fails. But the coinage slowly, slowly recovers its weight. You understand, perhaps better than anyone, that money is a story a whole empire agrees to believe.",
        requirePersona: 'merchant',
      },
      {
        id: 'retire-rural',
        label: 'Decline, and retire to your provincial estates',
        description: 'You have seen too many reforms undone. Let younger men try.',
        effects: { stability: 8, wealth: 5, influence: -5 },
        resultText:
          "You bow out gracefully, pleading age and infirmity. Diocletian, who respects such restraint, leaves your estates untouched and even sends a courteous letter. You retire to your vines and your olives and your grandchildren, and watch the Tetrarchy hold — for a while — from a comfortable distance. Some years later you read that Diocletian himself has retired, to his cabbages. You smile, and pour a cup of your own wine, and drink to the wisest emperor you ever served.",
      },
    ],
  },
];

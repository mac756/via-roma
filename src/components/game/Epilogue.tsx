'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import {
  RESOURCE_KEYS,
  RESOURCE_META,
  type PersonaId,
  type Resources,
} from '@/game/types';
import { dominantResource, formatYear } from '@/game/engine';
import { PERSONAS } from '@/game/content/personas';

/**
 * Via Roma — epilogue.
 * The player has survived to 476 AD. Their ending is shaped by which
 * resource dominated their journey, plus a reflection of their choices.
 */

interface EpilogueProps {
  resources: Resources;
  persona: PersonaId;
  characterName?: string;
  onRestart: () => void;
}

interface Ending {
  headline: string;
  text: string;
}

const ENDINGS: Record<string, Ending> = {
  wealth: {
    headline: 'Master of the Quiet Fortune',
    text: 'You did not die famous, and you did not die poor. Through a thousand years of upheaval your gold bought you the rarest thing the age offered: the ability to choose where to stand, and when to walk away. You retire, at last, to a villa in sunlit Baiae, and watch the last emperors come and go from a comfortable distance. The empire falls; your wine cellar does not. It is a smaller immortality than the Caesars won, and a great deal more peaceful.',
  },
  influence: {
    headline: 'The One Whose Name Was Remembered',
    text: 'When the last western emperor was packed off and the imperial regalia sent east, there were still men, in the markets and the churches, who spoke your name with respect. You had spent a lifetime building connections — with senators, with bishops, with the barbarian captains who were now the real power. That web outlived the empire that shaped it. Your grandchildren will inherit a world without Rome, but not without friends. They will manage.',
  },
  might: {
    headline: 'The One Who Stood in the Breach',
    text: 'You outlived the empire because you were too useful, and too dangerous, to die. The commanders who succeeded each other in Italy — Gothic king, Roman general, exarch — all kept you close, because when the walls were breached you were the one who could be relied upon to hold the gap. Your legend outlived the city of Rome itself. Centuries later, in the songs of the people who inherited your hills, there is still a warrior whose name no one quite remembers, but who, they say, never broke.',
  },
  stability: {
    headline: 'The One Who Endured',
    text: 'You did not win great fame, or gold, or power. You simply did not die, when so many around you did. Through plague and sack and the slow starvation of a fading world, you kept your household fed, your walls mended, your family alive. It is not a story that will be carved in marble. But when the empire fell, there were still people living in its old cities, speaking something like its old tongue, because of quiet survivors like you. The endurance of ordinary people, it turns out, is what outlasts empires.',
  },
};

export function Epilogue({ resources, persona, characterName, onRestart }: EpilogueProps) {
  const dominant = dominantResource(resources);
  const meta = RESOURCE_META[dominant];
  const ending = ENDINGS[dominant];
  const personaData = PERSONAS[persona];

  return (
    <div className="bg-parchment-textured relative flex min-h-screen w-full items-center justify-center px-6 py-12">
      {/* Warm, golden, bittersweet glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 35%, rgba(214,158,90,0.32), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center animate-fade-in-slow">
        {/* Final flourish */}
        <div className="mb-6 flex items-center justify-center gap-3 text-bronze-500">
          <Icon name="laurel-left" size={36} />
          <Icon name="sun" size={44} className="text-bronze-400 animate-ember" />
          <Icon name="laurel-right" size={36} />
        </div>

        <p className="font-body text-sm uppercase tracking-[0.3em] text-marble-500">
          Anno Domini {formatYear(476)}
        </p>

        <h2 className="font-display mt-3 text-3xl font-bold text-marble-900 sm:text-4xl">
          You Survived the Fall of Rome
        </h2>

        <p className="font-body mt-3 text-base italic text-bronze-600">
          {characterName ? (
            <>
              <span className="font-semibold not-italic text-marble-800">
                {characterName}
              </span>
              , the {personaData.name.toLowerCase()}. Your journey is complete.
            </>
          ) : (
            <>As the {personaData.name}, your journey is complete.</>
          )}
        </p>

        <div className="bronze-rule mx-auto mt-6 w-48" />

        {/* Dominant ending */}
        <h3 className="font-display mt-8 text-xl font-bold text-porphyry-700">
          {ending.headline}
        </h3>
        <p className="font-body mt-4 text-[17px] leading-relaxed text-marble-800">
          {ending.text}
        </p>

        {/* Final standing recap */}
        <div className="mt-8 rounded-md border border-marble-300/50 bg-marble-100/40 p-4">
          <div className="mb-3 font-display text-xs font-bold uppercase tracking-wider text-marble-600">
            Your Final Standing
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
            {RESOURCE_KEYS.map((key) => {
              const m = RESOURCE_META[key];
              const isDominant = key === dominant;
              return (
                <div
                  key={key}
                  className={[
                    'flex flex-col items-center rounded p-2 transition-colors',
                    isDominant ? 'bg-bronze-300/25 ring-1 ring-bronze-400' : '',
                  ].join(' ')}
                >
                  <Icon name={RES_ICON[key]} size={18} className={m.colorClass} />
                  <span className="font-display mt-1 text-[11px] font-semibold uppercase text-marble-500">
                    {m.label}
                  </span>
                  <span className="font-display text-lg font-bold tabular-nums text-marble-800">
                    {resources[key]}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="font-body mt-3 text-xs italic text-marble-400">
            Your path was defined by {meta.label.toLowerCase()}.
          </p>
        </div>

        {/* Closing reflection */}
        <p className="font-body mt-8 text-base italic leading-relaxed text-marble-600">
          The empire in the west does not fall so much as exhale, after twelve
          hundred years, and is still. But the roads remain. The laws remain.
          The language lingers in every tongue that comes after. Rome, in the
          end, was never quite a place. It was an idea — and ideas are harder
          to burn than cities.
        </p>

        {/* Restart */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Button variant="primary" size="lg" onClick={onRestart}>
            <Icon name="laurel-left" size={18} />
            Walk the Road Again
          </Button>
        </div>
      </div>
    </div>
  );
}

const RES_ICON = {
  wealth: 'coin' as const,
  influence: 'wreath' as const,
  might: 'sword' as const,
  stability: 'column' as const,
};

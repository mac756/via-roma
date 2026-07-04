'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { RESOURCE_META, type Resources } from '@/game/types';
import { deathCause, formatYear } from '@/game/engine';
import { ERAS } from '@/game/content/eras';
import type { EraId } from '@/game/types';

/**
 * Via Roma — death screen.
 * Shown when a resource hits zero. Reflective, not punishing.
 * Offers a restart from the persona select screen.
 */

interface DeathScreenProps {
  resources: Resources;
  eraId: EraId;
  onRestart: () => void;
}

const DEATH_FLAVOR: Record<string, { title: string; text: string }> = {
  wealth: {
    title: 'Penniless and Forgotten',
    text: 'The purse ran dry, and with it the friends and favors that had kept you afloat. In Rome, to be poor is to be invisible. You slip out of the story quietly, into the crowd of the nameless poor, and are not heard from again.',
  },
  influence: {
    title: 'A Name No Longer Spoken',
    text: 'Your standing is spent. The invitations have stopped; the doors that once opened now close. You have become one of those Romans of whom nothing more is said — not in hatred, but in the simple forgetting that is worse than hatred.',
  },
  might: {
    title: 'Overcome in Body',
    text: 'Your strength failed at the wrong moment — in a frontier skirmish, perhaps, or in the damp winter cold of a campaign camp. The men who carried you from the field spoke your name kindly. The empire, busy with its next emergency, did not long remember it.',
  },
  stability: {
    title: 'The World Gave Way',
    text: 'There are fates no prudence can prevent — a fever in the wrong season, a falling roof, a road turned treacherous. The world you trusted simply gave way beneath you, as worlds do, and you fell through the gap. It was quick, they say. They would say that.',
  },
};

export function DeathScreen({ resources, eraId, onRestart }: DeathScreenProps) {
  const cause = deathCause(resources);
  const meta = cause ? RESOURCE_META[cause.resource] : null;
  const flavor = cause ? DEATH_FLAVOR[cause.resource] : null;
  const era = ERAS.find((e) => e.id === eraId);
  const yearRange = era ? `${formatYear(era.startYear)} – ${formatYear(era.endYear)}` : '';

  return (
    <div className="bg-parchment-textured relative flex min-h-screen w-full items-center justify-center px-6 py-12">
      {/* Dim, somber glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(40,20,15,0.18), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-xl text-center animate-fade-in-slow">
        {/* Skull mark */}
        <div className="mb-6 flex justify-center text-porphyry-800 animate-pulse-soft">
          <Icon name="skull" size={64} />
        </div>

        <p className="font-body text-sm uppercase tracking-[0.3em] text-marble-500">
          Your Journey Ends
        </p>

        <h2 className="font-display mt-3 text-3xl font-bold text-marble-900 sm:text-4xl">
          {flavor?.title ?? 'The End of the Road'}
        </h2>

        {/* Era + cause */}
        <p className="font-body mt-3 text-sm italic text-bronze-600">
          In the age of {era?.name} ({yearRange})
        </p>

        <div className="bronze-rule mx-auto mt-6 w-40" />

        {/* Narration */}
        <p className="font-body mt-6 text-[17px] leading-relaxed text-marble-700">
          {flavor?.text}
        </p>

        {/* Failing stat */}
        {meta && (
          <p className="font-body mt-6 text-sm italic text-marble-500">
            Your <span className={meta.colorClass}>{meta.label}</span> had run dry.
          </p>
        )}

        {/* Reflection + restart */}
        <p className="font-body mt-8 text-base text-marble-600">
          But Rome endures, and history is patient. You may walk again.
        </p>
        <div className="mt-8 flex justify-center">
          <Button variant="primary" size="lg" onClick={onRestart}>
            <Icon name="laurel-left" size={18} />
            Walk a New Path
          </Button>
        </div>
      </div>
    </div>
  );
}

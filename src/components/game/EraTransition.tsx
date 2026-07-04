'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import type { Era, EraNarration } from '@/game/types';

/**
 * Via Roma — era transition card.
 * A cinematic beat between eras, or between era outro and the next intro.
 * Used for both 'era-intro' and 'era-outro' phases.
 */

interface EraTransitionProps {
  era: Era;
  kind: 'intro' | 'outro';
  /** For outro: the name of the next era, to entice the player. */
  nextEraName?: string;
  onContinue: () => void;
}

export function EraTransition({ era, kind, nextEraName, onContinue }: EraTransitionProps) {
  const narration: EraNarration = kind === 'intro' ? era.intro : era.outro;
  const [shown, setShown] = useState(false);

  // Stagger the reveal for a cinematic feel.
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="bg-parchment-textured relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-12">
      {/* Dramatic radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            kind === 'intro'
              ? 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(214,158,90,0.30), transparent 70%)'
              : 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(125,40,30,0.22), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        {/* Era numeral + flourish */}
        <div
          className={`flex items-center justify-center gap-3 text-bronze-500 transition-all duration-700 ${
            shown ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <Icon name="laurel-left" size={32} />
          <span className="font-display text-4xl font-bold text-marble-700">
            {era.numeral}
          </span>
          <Icon name="laurel-right" size={32} />
        </div>

        {/* Era name */}
        <h2
          className={`font-display mt-5 text-3xl font-bold tracking-wide text-marble-900 transition-all delay-150 duration-700 sm:text-4xl ${
            shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {era.name}
        </h2>

        {/* Period + blurb */}
        <p
          className={`font-body mt-2 text-sm uppercase tracking-[0.25em] text-bronze-600 transition-all delay-300 duration-700 ${
            shown ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {era.period}
        </p>
        <p
          className={`font-body mt-3 text-lg italic text-marble-600 transition-all delay-500 duration-700 ${
            shown ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {era.blurb}
        </p>

        <div
          className={`bronze-rule mx-auto mt-8 w-40 transition-all delay-700 duration-700 ${
            shown ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Narration headline + body */}
        <h3
          className={`font-display mt-8 text-xl font-bold text-porphyry-700 transition-all delay-[900ms] duration-700 ${
            shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {narration.headline}
        </h3>
        <p
          className={`font-body mt-4 text-[17px] leading-relaxed text-marble-800 transition-all delay-[1100ms] duration-700 ${
            shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {narration.text}
        </p>

        {/* Continue button */}
        <div
          className={`mt-10 transition-all delay-[1400ms] duration-700 ${
            shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <Button variant="primary" size="lg" onClick={onContinue}>
            <Icon name="arrow-right" size={18} />
            {kind === 'intro'
              ? 'Enter this Age'
              : nextEraName
                ? `Onward to ${nextEraName}`
                : 'See the End'}
          </Button>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

/**
 * Via Roma — title screen.
 * The first thing the player sees. Sets the tone: ancient, dramatic, a little tragic.
 */

interface TitleScreenProps {
  hasSave: boolean;
  onBegin: () => void;
  onContinue: () => void;
}

export function TitleScreen({ hasSave, onBegin, onContinue }: TitleScreenProps) {
  return (
    <div className="bg-parchment-textured relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-12">
      {/* Faint radial sun/sky glow behind the title */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(214,158,90,0.25), transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center animate-fade-in-slow">
        {/* Top flourish: laurels flanking SPQR rendered as carved text */}
        <div className="mb-8 flex items-center justify-center gap-4 text-bronze-500 animate-fade-in">
          <Icon name="laurel-left" size={42} />
          <span
            className="font-display select-none text-2xl font-bold tracking-[0.25em] text-marble-700 sm:text-3xl"
            aria-label="Senatus Populusque Romanus"
          >
            SPQR
          </span>
          <Icon name="laurel-right" size={42} />
        </div>

        {/* Main title */}
        <h1 className="font-display text-marble-900 text-5xl font-bold leading-tight tracking-wider drop-shadow-sm sm:text-6xl md:text-7xl">
          VIA
          <span className="mt-2 block text-porphyry-600">ROMA</span>
        </h1>

        {/* Subtitle */}
        <div className="mt-6 mb-2">
          <div className="bronze-rule w-48 mx-auto" />
        </div>
        <p className="font-display text-marble-700 text-sm uppercase tracking-[0.3em] sm:text-base">
          Rise &amp; Fall of an Empire
        </p>

        {/* Tagline */}
        <p className="font-body mt-8 max-w-xl text-lg leading-relaxed text-marble-700 italic sm:text-xl">
          Twelve hundred years. Seven hills. One city that took the world —
          and was taken in turn. Walk beside the founders and the fallers,
          the consuls and the caesars. Your choices will not change history.
          <span className="text-porphyry-700"> They will change you.</span>
        </p>

        {/* Era ticker */}
        <div className="font-body mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-marble-500">
          <span>753 BC</span>
          <span className="text-bronze-400">◆</span>
          <span>The Republic</span>
          <span className="text-bronze-400">◆</span>
          <span>Pax Romana</span>
          <span className="text-bronze-400">◆</span>
          <span>The Crisis</span>
          <span className="text-bronze-400">◆</span>
          <span>476 AD</span>
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 animate-fade-up">
          {hasSave && (
            <Button variant="primary" size="lg" onClick={onContinue} className="px-10">
              <Icon name="scroll" size={18} />
              Continue Your Journey
            </Button>
          )}
          <Button
            variant={hasSave ? 'secondary' : 'primary'}
            size="lg"
            onClick={onBegin}
            className="px-10"
          >
            <Icon name="eagle" size={18} />
            {hasSave ? 'Begin Anew' : 'Begin the Journey'}
          </Button>
        </div>

        {/* Footer credit */}
        <p className="font-body mt-16 text-xs text-marble-400">
          A single-player historical game · Built locally · All events based on documented history
        </p>
      </div>
    </div>
  );
}

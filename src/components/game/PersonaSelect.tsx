'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { StatBar } from '../ui/StatBar';
import { PERSONA_LIST } from '@/game/content/personas';
import { startingResourcesFor } from '@/game/engine';
import { generateRomanName, cleanName } from '@/game/content/names';
import { RESOURCE_KEYS, type PersonaId } from '@/game/types';

/**
 * Via Roma — persona selection screen.
 * Browse four origins, see their starting stat balance, name your character,
 * and commit to one.
 */

interface PersonaSelectProps {
  onSelect: (id: PersonaId, name: string, age: number) => void;
  onBack: () => void;
}

const DEFAULT_AGE = 25;

export function PersonaSelect({ onSelect, onBack }: PersonaSelectProps) {
  const [hovered, setHovered] = useState<PersonaId | null>(null);
  const [selected, setSelected] = useState<PersonaId | null>(null);
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(DEFAULT_AGE);

  const activeId = selected ?? hovered;
  const activeResources = activeId ? startingResourcesFor(activeId) : null;
  const cleanCharacterName = cleanName(name);
  const canConfirm = !!selected && cleanCharacterName.length > 0;

  return (
    <div className="bg-parchment-textured relative min-h-screen w-full px-6 py-10">
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center animate-fade-in">
          <div className="mb-3 flex items-center justify-center gap-2 text-bronze-500">
            <Icon name="laurel-left" size={28} />
            <Icon name="laurel-right" size={28} />
          </div>
          <h2 className="font-display text-marble-900 text-3xl font-bold tracking-wide sm:text-4xl">
            Choose Your Path
          </h2>
          <div className="bronze-rule mx-auto mt-4 w-32" />
          <p className="font-body mt-5 text-lg text-marble-600">
            Who are you, in this long pageant of Rome? Your origin shapes your strengths —
            and what you lack.
          </p>
        </div>

        {/* Persona grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PERSONA_LIST.map((persona, i) => {
            const isActive = activeId === persona.id;
            const isSelected = selected === persona.id;
            return (
              <button
                key={persona.id}
                onClick={() => setSelected(persona.id)}
                onMouseEnter={() => setHovered(persona.id)}
                onMouseLeave={() => setHovered((h) => (h === persona.id ? null : h))}
                className={[
                  'choice-tablet group relative rounded-lg p-6 text-left animate-fade-up',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400',
                  isSelected
                    ? 'border-bronze-400 ring-2 ring-bronze-400/40 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.4)]'
                    : isActive
                      ? 'border-bronze-500'
                      : '',
                ].join(' ')}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Header row */}
                <div className="flex items-start gap-4">
                  <div
                    className={[
                      'flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                      isSelected
                        ? 'border-bronze-400 bg-bronze-300/30 text-bronze-600'
                        : 'border-marble-400 bg-marble-100/50 text-marble-600 group-hover:border-bronze-400 group-hover:text-bronze-500',
                    ].join(' ')}
                  >
                    <Icon name={persona.icon as never} size={30} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-marble-900">
                      {persona.name}
                    </h3>
                    <p className="font-body text-sm italic text-bronze-600">
                      {persona.title}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="font-body mt-4 text-[15px] leading-relaxed text-marble-700">
                  {persona.description}
                </p>

                {/* Motto */}
                <p className="font-body mt-4 border-l-2 border-bronze-400 pl-3 text-sm italic text-marble-600">
                  “{persona.motto}”
                </p>
              </button>
            );
          })}
        </div>

        {/* Live stat preview */}
        <div className="mt-8 animate-fade-in rounded-lg surface-marble p-5 shadow-slab">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-marble-700">
              Starting Balance
            </span>
            {activeId && (
              <span className="font-body text-xs italic text-marble-500">
                {PERSONA_LIST.find((p) => p.id === activeId)?.name}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            {RESOURCE_KEYS.map((key) => (
              <StatBar
                key={key}
                resource={key}
                value={activeResources?.[key] ?? 50}
                compact
              />
            ))}
          </div>
          {!activeId && (
            <p className="font-body mt-3 text-center text-xs italic text-marble-400">
              Hover or select a persona to preview its strengths.
            </p>
          )}
        </div>

        {/* Character naming */}
        <div className="mt-6 rounded-lg surface-marble p-5 shadow-slab">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-marble-700">
              Name Your Character
            </span>
            <button
              type="button"
              onClick={() => setName(generateRomanName().full)}
              className="inline-flex items-center gap-1.5 rounded-md border border-bronze-400/50 bg-bronze-300/15 px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-wide text-bronze-700 transition-colors hover:bg-bronze-300/30"
            >
              <Icon name="scroll" size={13} />
              Generate Roman Name
            </button>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Gaius Marius Cicero"
              maxLength={40}
              className="flex-1 rounded-md border border-marble-400/50 bg-parchment-50/80 px-3 py-2 font-body text-base text-marble-900 placeholder:text-marble-400 focus:border-bronze-400 focus:outline-none focus:ring-1 focus:ring-bronze-400"
            />
            <label className="flex items-center gap-2">
              <span className="font-display text-xs font-semibold uppercase tracking-wide text-marble-600">
                Age
              </span>
              <input
                type="number"
                value={age}
                min={16}
                max={70}
                onChange={(e) =>
                  setAge(
                    Math.max(16, Math.min(70, Number(e.target.value) || DEFAULT_AGE)),
                  )
                }
                className="w-20 rounded-md border border-marble-400/50 bg-parchment-50/80 px-3 py-2 text-center font-display text-base text-marble-900 focus:border-bronze-400 focus:outline-none focus:ring-1 focus:ring-bronze-400"
              />
            </label>
          </div>
          {name && !cleanCharacterName && (
            <p className="font-body mt-2 text-xs italic text-porphyry-600">
              A name is required to begin your journey.
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-8 flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-marble-600">
            ← Back
          </Button>
          <Button
            variant="primary"
            size="lg"
            disabled={!canConfirm}
            onClick={() => selected && onSelect(selected, cleanCharacterName, age)}
          >
            <Icon name="arrow-right" size={18} />
            Walk This Path
          </Button>
        </div>
      </div>
    </div>
  );
}

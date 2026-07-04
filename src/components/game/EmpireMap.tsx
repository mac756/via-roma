'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Icon } from '../ui/Icon';
import { CITIES } from '@/game/content/cities';
import { extentForEra, extentToneForEra } from '@/data/geo/romanData';
import { EXTENT_FILL } from './EmpireMapInner';
import type { EraId, City } from '@/game/types';

/**
 * Via Roma — interactive map of the empire (client wrapper).
 *
 * The raw react-simple-maps surface lives in EmpireMapInner and is loaded here
 * via next/dynamic with ssr:false, so the map primitives never run during the
 * static-export build. This wrapper owns the sea backdrop, legend, and the
 * city popup.
 *
 * The empire now renders from real historical territorial-extent data
 * (siriusbontea/roman-empire, BSD-3-Clause), growing from a small Italian
 * foothold (500 BC) to Trajan's maximum extent (AD 117).
 */

const EmpireMapInner = dynamic(
  () => import('./EmpireMapInner').then((m) => m.EmpireMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="font-display text-xs uppercase tracking-widest text-marble-500 animate-pulse-soft">
          Drawing the world…
        </div>
      </div>
    ),
  },
);

interface EmpireMapProps {
  eraId: EraId;
  highlightCityId?: string;
}

export function EmpireMap({ eraId, highlightCityId }: EmpireMapProps) {
  const [selected, setSelected] = useState<City | null>(null);
  const tone = extentToneForEra(eraId);

  // Sanity: confirm the era has extent features (for legend logic).
  const hasExtent = extentForEra(eraId).features.length > 0;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg surface-stone shadow-slab">
      {/* Sea: parchment-tinted Mediterranean backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #ecdcb6 0%, #d9c089 60%, #c4a76a 100%)',
        }}
      />

      {/* The map */}
      <div className="absolute inset-0">
        <EmpireMapInner
          eraId={eraId}
          highlightCityId={highlightCityId}
          onSelectCity={(id) => setSelected(CITIES[id] ?? null)}
        />
      </div>

      {/* City popup */}
      {selected && (
        <div className="absolute bottom-3 left-3 right-3 z-10 animate-fade-up rounded-md surface-marble border border-bronze-500/40 p-4 shadow-slab md:right-auto md:max-w-xs">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Icon name="map-pin" size={15} className="text-porphyry-600" />
              <span className="font-display text-sm font-bold text-marble-900">
                {selected.name}
              </span>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="text-marble-400 hover:text-marble-700"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          {selected.modern && (
            <p className="font-body mb-1 text-xs italic text-marble-400">
              {selected.modern}
            </p>
          )}
          <p className="font-body text-sm leading-relaxed text-marble-700">
            {selected.flavor}
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="absolute right-3 top-3 z-10 rounded-md bg-parchment-100/85 px-3 py-2 backdrop-blur-sm">
        <div className="font-display mb-1 text-[10px] font-bold uppercase tracking-wider text-marble-600">
          Imperium Romanum
        </div>
        <div className="flex flex-col gap-1">
          <LegendItem color="#e8dcbb" label="Known World" border="#c4a76a" />
          {hasExtent && (
            <LegendItem
              color={EXTENT_FILL[tone]}
              label={
                tone === 'rise'
                  ? 'Roman Territory (Rising)'
                  : tone === 'peak'
                    ? 'Roman Territory (Peak)'
                    : 'Roman Territory (Declining)'
              }
              border="#5d1d19"
            />
          )}
        </div>
      </div>

      {/* Data attribution */}
      <div className="absolute bottom-2 right-3 z-10">
        <span className="font-body text-[9px] italic text-marble-500/70">
          Historical boundaries · siriusbontea/roman-empire (BSD-3)
        </span>
      </div>
    </div>
  );
}

function LegendItem({
  color,
  label,
  border,
}: {
  color: string;
  label: string;
  border?: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="inline-block h-2.5 w-2.5 rounded-sm"
        style={{
          backgroundColor: color,
          border: border ? `1px solid ${border}` : undefined,
        }}
      />
      <span className="font-body text-[11px] text-marble-600">{label}</span>
    </div>
  );
}

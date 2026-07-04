'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Canvas } from '@react-three/fiber';
import { Icon } from '../ui/Icon';
import { CITIES } from '@/game/content/cities';
import {
  extentForEra,
  extentToneForEra,
  heldExtentForEra,
  lostExtentForEra,
} from '@/data/geo/romanData';
import type { EraId, City } from '@/game/types';

// The 2D base is the existing react-simple-maps surface.
import { EmpireMapInner, EXTENT_FILL } from './EmpireMapInner';

/**
 * Via Roma — the hybrid 3D empire map (headline Phase 1 feature).
 *
 * Two stacked layers sharing one d3-geo projection:
 *   1. 2D base (react-simple-maps) — accurate land/sea/rivers + territory fill.
 *   2. 3D overlay (react-three-fiber, transparent Canvas) — extruded territory
 *      slabs whose height = era power, 3D city obelisks, warm Roman sun.
 *
 * The 3D scene is loaded via next/dynamic ssr:false so WebGL never runs during
 * the static-export build. This wrapper owns the sea backdrop, legend, popup,
 * and the layer stacking — same shell responsibilities as the old EmpireMap.
 *
 * Bound to a 4:3 box so the 2D viewBox (800×600) and the orthographic 3D
 * camera share an identical NDC frame — territory/cities align exactly.
 */

const EmpireMap3DScene = dynamic(
  () => import('./EmpireMap3DScene').then((m) => m.EmpireMap3DScene),
  { ssr: false },
);

interface EmpireMap3DProps {
  eraId: EraId;
  highlightCityId?: string;
}

export function EmpireMap3D({ eraId, highlightCityId }: EmpireMap3DProps) {
  const [selected, setSelected] = useState<City | null>(null);
  const [enabled3D, setEnabled3D] = useState(true);
  const tone = extentToneForEra(eraId);

  const hasExtent = extentForEra(eraId).features.length > 0;
  const hasLost = lostExtentForEra(eraId).features.length > 0;
  const heldCount = heldExtentForEra(eraId).features.length;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg surface-stone shadow-slab">
      {/* Sea backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #ecdcb6 0%, #d9c089 60%, #c4a76a 100%)',
        }}
      />

      {/* Layer 1: 2D base — pinned to a 4:3 frame so it matches the 3D overlay. */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative aspect-[4/3] w-full max-h-full">
          <div className="absolute inset-0">
            <EmpireMapInner
              eraId={eraId}
              highlightCityId={highlightCityId}
              onSelectCity={(id) => setSelected(CITIES[id] ?? null)}
            />
          </div>

          {/* Layer 2: 3D overlay — transparent Canvas over the base. */}
          {enabled3D && (
            <div className="pointer-events-none absolute inset-0">
              {/* The canvas itself keeps pointer events for OrbitControls; the
                  wrapper swallows them otherwise so city clicks pass to the SVG. */}
              <div className="absolute inset-0 [&_canvas]:!pointer-events-auto">
                <Canvas
                  dpr={[1, 2]}
                  gl={{ alpha: true, antialias: true }}
                  style={{ pointerEvents: 'none' }}
                >
                  <EmpireMap3DScene
                    eraId={eraId}
                    highlightCityId={highlightCityId}
                  />
                </Canvas>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3D toggle */}
      <button
        onClick={() => setEnabled3D((v) => !v)}
        className="absolute left-3 top-3 z-20 rounded-md bg-parchment-100/85 px-2.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider text-marble-700 backdrop-blur-sm transition hover:bg-parchment-200/90"
        title={enabled3D ? 'Hide 3D relief' : 'Show 3D relief'}
      >
        {enabled3D ? '◆ 3D Relief' : '◇ 3D Off'}
      </button>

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
          {hasExtent && heldCount > 0 && (
            <LegendItem
              color={EXTENT_FILL[tone]}
              label={
                tone === 'rise'
                  ? 'Held Territory (Rising)'
                  : tone === 'peak'
                    ? 'Held Territory (Peak)'
                    : 'Held Territory (Declining)'
              }
              border="#5d1d19"
            />
          )}
          {hasLost && (
            <LegendItem
              color="#6b6258"
              label="Lost to Rome"
              border="#3d3833"
            />
          )}
          <LegendItem
            color="#d9b25e"
            label="Cities & Capitals"
            border="#83611f"
          />
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-2 right-3 z-10">
        <span className="font-body text-[9px] italic text-marble-500/70">
          Historical boundaries · siriusbontea/roman-empire (BSD-3) · era extents hand-authored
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

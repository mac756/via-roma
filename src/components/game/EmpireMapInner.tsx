'use client';

import React, { useMemo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from 'react-simple-maps';
import { CITY_LIST } from '@/game/content/cities';
import {
  LAND,
  LAKES,
  RIVERS,
  extentForEra,
  extentToneForEra,
  ERA_VIEW,
} from '@/data/geo/romanData';
import type { EraId } from '@/game/types';

/**
 * Via Roma — the raw react-simple-maps surface (real historical data).
 *
 * Renders accurate world landmasses + rivers + the Roman territorial extent
 * for the current era's historical snapshot. The empire visibly grows from
 * a small Italian foothold (500 BC) to Trajan's maximum extent (AD 117).
 *
 * Loaded via next/dynamic with ssr:false in the parent wrapper.
 */

interface EmpireMapInnerProps {
  eraId: EraId;
  highlightCityId?: string;
  onSelectCity?: (id: string) => void;
}

export function EmpireMapInner({
  eraId,
  highlightCityId,
  onSelectCity,
}: EmpireMapInnerProps) {
  const view = ERA_VIEW[eraId];
  const extent = useMemo(() => extentForEra(eraId), [eraId]);
  const tone = extentToneForEra(eraId);
  const visibleCities = useMemo(
    () => CITY_LIST.filter((c) => c.eras.includes(eraId)),
    [eraId],
  );

  const extentFill = EXTENT_FILL[tone];
  const extentStroke = EXTENT_STROKE[tone];

  return (
    <ComposableMap
      projection="geoEqualEarth"
      projectionConfig={{
        center: view.center,
        scale: view.scale,
      }}
      style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
    >
      {/* Sea is rendered by the parent wrapper's backdrop; here we draw: */}
      {/* 1. Land base (continents) */}
      <Geographies geography={LAND}>
        {({ geographies }: { geographies: any[] }) =>
          geographies.map((geo, i) => (
            <Geography
              key={`land-${i}`}
              geography={geo}
              fill="#e8dcbb"
              stroke="#c4a76a"
              strokeWidth={0.3}
              style={{
                default: { transition: 'fill 0.4s ease' },
                hover: { fill: '#e8dcbb' },
              }}
            />
          ))
        }
      </Geographies>

      {/* 2. Lakes */}
      <Geographies geography={LAKES}>
        {({ geographies }: { geographies: any[] }) =>
          geographies.map((geo, i) => (
            <Geography
              key={`lake-${i}`}
              geography={geo}
              fill="#bcd9d9"
              stroke="#9bbfbf"
              strokeWidth={0.2}
            />
          ))
        }
      </Geographies>

      {/* 3. Rivers */}
      <Geographies geography={RIVERS}>
        {({ geographies }: { geographies: any[] }) =>
          geographies.map((geo, i) => (
            <Geography
              key={`river-${i}`}
              geography={geo}
              fill="none"
              stroke="#9bbfbf"
              strokeWidth={0.4}
            />
          ))
        }
      </Geographies>

      {/* 4. Roman extent for this era — the star of the show.
            Lost/fallen provinces (Crisis/Fall) render as grey ghosts so the
            collapse is visible against the held (porphyry) territory. */}
      <Geographies geography={extent}>
        {({ geographies }: { geographies: any[] }) =>
          geographies.map((geo, i) => {
            const status = geo.properties?.status;
            const isLost = status === 'lost' || status === 'fallen';
            return (
              <Geography
                key={`extent-${eraId}-${i}`}
                geography={geo}
                fill={isLost ? '#7c7464' : extentFill}
                stroke={isLost ? '#5d5749' : extentStroke}
                strokeWidth={0.5}
                style={{
                  default: {
                    transition: 'fill 0.6s ease, opacity 0.8s ease',
                    opacity: isLost ? 0.4 : tone === 'decline' ? 0.85 : 1,
                  },
                  hover: { fill: isLost ? '#7c7464' : extentFill, opacity: 1 },
                }}
              />
            );
          })
        }
      </Geographies>

      {/* 5. City markers */}
      {visibleCities.map((city) => {
        const isHighlight = city.id === highlightCityId;
        return (
          <Marker key={city.id} coordinates={city.coords}>
            <g
              style={{ cursor: onSelectCity ? 'pointer' : 'default' }}
              onClick={() => onSelectCity?.(city.id)}
            >
              {/* Halo for highlighted city */}
              {isHighlight && (
                <circle
                  r={9}
                  fill="none"
                  stroke="#a13428"
                  strokeWidth={1.5}
                  opacity={0.5}
                  className="animate-pulse-soft"
                />
              )}
              <circle
                r={isHighlight ? 4 : 2.5}
                fill={isHighlight ? '#a13428' : '#5d1d19'}
                stroke="#f5ecd6"
                strokeWidth={1}
              />
              <text
                x={6}
                y={3}
                fontSize={8}
                fontFamily="var(--font-cinzel), serif"
                fontWeight={isHighlight ? 700 : 500}
                fill="#2a261f"
                style={{ pointerEvents: 'none', paintOrder: 'stroke' }}
                stroke="#f5ecd6"
                strokeWidth={2}
              >
                {city.name}
              </text>
            </g>
          </Marker>
        );
      })}
    </ComposableMap>
  );
}

// ---- Era-tone theming for the Roman extent fill ----

const EXTENT_FILL: Record<'rise' | 'peak' | 'decline', string> = {
  rise: '#b54a37', // warm porphyry as Rome ascends
  peak: '#a13428', // full imperial red at the height
  decline: '#8a5a4a', // muted, fading red as Rome falls
};

const EXTENT_STROKE: Record<'rise' | 'peak' | 'decline', string> = {
  rise: '#7e2720',
  peak: '#5d1d19',
  decline: '#5d4540',
};

// Kept for potential future use (e.g. drawing road lines directly).
void Line;

export { EXTENT_FILL, EXTENT_STROKE };

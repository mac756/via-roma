/**
 * Via Roma — real historical map data.
 *
 * Uses genuine Roman territorial extent data from the siriusbontea/roman-empire
 * project (BSD-3-Clause), which itself derives from the Ancient World Mapping
 * Centre / Barrington Atlas. Data covers 500 BC → AD 117 (the rise of Rome).
 *
 * All data is bundled locally as TopoJSON (compressed) and converted to GeoJSON
 * at runtime via topojson-client, so the map works fully offline and is
 * geographically accurate.
 *
 * Era → snapshot mapping:
 *   foundation (753–509 BC) → 500 B.C.         (real data)
 *   republic   (509–27 BC)  → 60 B.C.          (real data)
 *   pax       (27 BC–180 AD)→ A.D. 117         (real data, Trajan's max extent)
 *   crisis     (235–284 AD) → A.D. 260         (hand-authored: 3-way fracture)
 *   fall       (284–476 AD) → A.D. 395 / 476   (hand-authored: split, then west falls)
 *
 * Post-117-AD extents are simplified hand-authored GeoJSON based on the
 * documented historical frontiers (Gallic/Palmyrene secession, Diocletian's
 * reunited-but-Dacia-lost borders, the 395 East/West split, and the 476
 * Western collapse). They live in ./eraExtent/.
 *
 * Source: https://github.com/siriusbontea/roman-empire (BSD-3-Clause)
 */

import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { Topology } from 'topojson-specification';
import type { EraId } from '@/game/types';

// Raw TopoJSON imports (bundled locally; .json so webpack parses them).
import extentTopo from './raw/extent.topojson.json';
import landTopo from './raw/land.topojson.json';
import lakesTopo from './raw/lakes.topojson.json';
import riversTopo from './raw/rivers.topojson.json';

// Hand-authored post-peak era extents (simplified GeoJSON, see header doc).
import crisisExtent from './eraExtent/ad260-crisis.json';
import diocletianExtent from './eraExtent/ad300-diocletian.json';
import theodosiusExtent from './eraExtent/ad395-theodosius-split.json';
import finalWestExtent from './eraExtent/ad476-final-west.json';

// ---- TopoJSON → GeoJSON conversion (memoized) ----

const extentTopology = extentTopo as unknown as Topology;
const landTopology = landTopo as unknown as Topology;
const lakesTopology = lakesTopo as unknown as Topology;
const riversTopology = riversTopo as unknown as Topology;

/** All Roman extent features, across all time snapshots. */
export const ALL_EXTENT: FeatureCollection = feature(
  extentTopology,
  extentTopology.objects['CombinedExtentLayers_v6'] as never,
) as unknown as FeatureCollection;

/** The base landmasses of the world (continents). */
export const LAND: FeatureCollection = feature(
  landTopology,
  landTopology.objects['10m_land'] as never,
) as unknown as FeatureCollection;

/** Major lakes. */
export const LAKES: FeatureCollection = feature(
  lakesTopology,
  lakesTopology.objects['CombinedExtentLayers_v2'] as never,
) as unknown as FeatureCollection;

/** Rivers and lake centerlines. */
export const RIVERS: FeatureCollection = feature(
  riversTopology,
  riversTopology.objects['10m_rivers_lake_centerlines'] as never,
) as unknown as FeatureCollection;

// ---- Era → year-snapshot mapping ----

/** The historical snapshot to show for each era. */
export const ERA_YEAR_SNAPSHOT: Record<EraId, string> = {
  foundation: '500 B.C.',
  republic: '60 B.C.',
  // 'All Periods' is the cumulative union of all extent layers = the empire
  // at its widest. (The 'A.D. 117' layer alone is only Trajan's eastern gains.)
  pax: 'All Periods',
  crisis: 'A.D. 260',
  fall: 'A.D. 476',
};

/**
 * The Roman extent for a given era — real territorial polygons for the rise
 * (from the siriusbontea data), and hand-authored era-accurate extents for
 * the Crisis and Fall so the collapse is *visible*, not faked by tint alone.
 *
 * For Crisis/Fall the returned FeatureCollection may include features with
 * `properties.status === 'lost'` / `'fallen'` — regions Rome no longer holds.
 * Callers that only want held territory should filter on status.
 */
export function extentForEra(era: EraId): FeatureCollection {
  // Crisis & Fall use hand-authored simplified extents.
  if (era === 'crisis') return crisisExtent as unknown as FeatureCollection;
  if (era === 'fall') return finalWestExtent as unknown as FeatureCollection;

  // Rise eras use the real snapshot data.
  const year = ERA_YEAR_SNAPSHOT[era];
  const features = ALL_EXTENT.features.filter(
    (f) => (f.properties as { year_string?: string } | null)?.year_string === year,
  );
  return { type: 'FeatureCollection', features };
}

/** Regions Rome *holds* for a given era (excludes 'lost'/'fallen'). */
export function heldExtentForEra(era: EraId): FeatureCollection {
  const all = extentForEra(era);
  return {
    type: 'FeatureCollection',
    features: all.features.filter((f) => {
      const status = (f.properties as { status?: string } | null)?.status;
      return status !== 'lost' && status !== 'fallen';
    }),
  };
}

/** Regions Rome has *lost* for a given era (the visible collapse). */
export function lostExtentForEra(era: EraId): FeatureCollection {
  const all = extentForEra(era);
  return {
    type: 'FeatureCollection',
    features: all.features.filter((f) => {
      const status = (f.properties as { status?: string } | null)?.status;
      return status === 'lost' || status === 'fallen';
    }),
  };
}

/**
 * The "fading" western provinces during the Crisis/Fall — used to visually
 * convey the slow collapse even though the source data ends at AD 117.
 * Returns the full extent minus an approximation of the receded areas.
 *
 * Since the extent data doesn't go past 117 AD, for the Fall era we show the
 * full extent but render it in a desaturated, fading tone to convey decline.
 */
export function extentToneForEra(era: EraId): 'rise' | 'peak' | 'decline' {
  switch (era) {
    case 'foundation':
      return 'rise';
    case 'republic':
      return 'rise';
    case 'pax':
      return 'peak';
    case 'crisis':
      return 'decline';
    case 'fall':
      return 'decline';
  }
}

/**
 * Map view (projection center + zoom) per era.
 * Scales are computed to fit each era's relevant region into the 800×600
 * viewBox with comfortable margins, so territory is always well-framed.
 */
export const ERA_VIEW: Record<
  EraId,
  { center: [number, number]; scale: number }
> = {
  foundation: { center: [12.5, 41.5], scale: 5000 },  // Latium only
  republic: { center: [10, 39], scale: 730 },          // Italy + western Med
  pax: { center: [17, 38], scale: 580 },               // whole empire (cumulative)
  crisis: { center: [17, 38], scale: 610 },            // whole empire, provinces fracturing
  fall: { center: [17, 38], scale: 610 },              // east survivor + fallen west
};

export type { Geometry };

// ---- 3D map support ---------------------------------------------------

/** Diocletian-era reunited extent (potential Crisis-resolution view). */
export const DIOCLETIAN_EXTENT = diocletianExtent as unknown as FeatureCollection;
/** Theodosius-era East/West split (395 AD). */
export const THEODOSIUS_EXTENT = theodosiusExtent as unknown as FeatureCollection;

/**
 * Rough territory "power level" (0..1) per era, drives the height of 3D
 * extrusions in the hybrid map: a small Latium nub grows into a towering
 * Mediterranean-spanning block at the Pax, then erodes through Crisis/Fall.
 */
export const EXTENT_POWER: Record<EraId, number> = {
  foundation: 0.15,
  republic: 0.45,
  pax: 1.0,
  crisis: 0.55,
  fall: 0.25,
};

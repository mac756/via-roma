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
 *   foundation (753–509 BC) → 500 B.C.
 *   republic   (509–27 BC)  → 60 B.C.  (post-Punic-Wars Republic)
 *   pax       (27 BC–180 AD)→ A.D. 117 (Trajan's maximum extent)
 *   crisis     (235–284 AD) → A.D. 117 (still nominally the same borders)
 *   fall       (284–476 AD) → A.D. 117, with the western provinces fading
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
  pax: 'A.D. 117',
  crisis: 'A.D. 117',
  fall: 'A.D. 117',
};

/**
 * The Roman extent for a given era — the real territorial polygons from the
 * snapshot that best represents Rome's reach at that point in history.
 */
export function extentForEra(era: EraId): FeatureCollection {
  const year = ERA_YEAR_SNAPSHOT[era];
  const features = ALL_EXTENT.features.filter(
    (f) => (f.properties as { year_string?: string } | null)?.year_string === year,
  );
  return { type: 'FeatureCollection', features };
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
 * Tuned so each era's relevant territory is nicely framed.
 */
export const ERA_VIEW: Record<
  EraId,
  { center: [number, number]; scale: number }
> = {
  foundation: { center: [12.5, 41.9], scale: 3800 },   // Latium / Italy
  republic: { center: [12.0, 38.0], scale: 1500 },     // central Mediterranean
  pax: { center: [18.0, 39.0], scale: 1050 },          // whole empire
  crisis: { center: [18.0, 39.0], scale: 1050 },
  fall: { center: [14.0, 40.0], scale: 1300 },         // west-focused
};

export type { Geometry };

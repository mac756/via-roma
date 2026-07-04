/**
 * Via Roma — shared geo projection for the hybrid 2D + 3D map.
 *
 * react-simple-maps uses d3-geo under the hood with a fixed 800×600 viewBox.
 * To make the 3D overlay (react-three-fiber) align pixel-perfectly with the
 * 2D base (react-simple-maps SVG), we reconstruct the exact same projection
 * here and convert projected pixel coords into NDC space (−1..1) for the
 * orthographic 3D camera.
 *
 * The map container is constrained to a 4:3 aspect box (matching the 800×600
 * viewBox), so there is no letterboxing mismatch between the two layers.
 */

import { geoEqualEarth } from 'd3-geo';
import type { EraId } from '@/game/types';
import { ERA_VIEW } from './romanData';

/** The viewBox react-simple-maps renders into. */
export const MAP_WIDTH = 800;
export const MAP_HEIGHT = 600;

/**
 * Build the d3 projection for an era, identical to what react-simple-maps
 * produces from `projectionConfig={{ center, scale }}`.
 */
export function projectionForEra(era: EraId) {
  const view = ERA_VIEW[era];
  return geoEqualEarth()
    .center(view.center)
    .scale(view.scale)
    .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
}

/** Project a [lon, lat] coordinate to NDC (−1..1) for the 3D overlay. */
export function projectToNDC(
  projection: ReturnType<typeof projectionForEra>,
  lon: number,
  lat: number,
): [number, number] | null {
  const p = projection([lon, lat]);
  if (!p) return null;
  // Guard against d3 returning NaN/Infinity for points outside the projection.
  if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
  const ndcX = (p[0] / MAP_WIDTH) * 2 - 1;
  // Flip Y: NDC up = +1, but SVG down = +y.
  const ndcY = 1 - (p[1] / MAP_HEIGHT) * 2;
  return [ndcX, ndcY];
}

/**
 * Project a GeoJSON polygon ring to an array of NDC points.
 * Returns null if the ring can't be projected (e.g. wraps the antimeridian).
 */
export function projectRing(
  projection: ReturnType<typeof projectionForEra>,
  ring: number[][],
): [number, number][] | null {
  const out: [number, number][] = [];
  for (const [lon, lat] of ring) {
    const p = projectToNDC(projection, lon, lat);
    if (!p) return null;
    out.push(p);
  }
  return out.length >= 3 ? out : null;
}

'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrthographicCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { EraId, City } from '@/game/types';
import {
  projectionForEra,
  projectToNDC,
  projectRing,
} from '@/data/geo/projection';
import {
  heldExtentForEra,
  lostExtentForEra,
  EXTENT_POWER,
} from '@/data/geo/romanData';
import { CITY_LIST } from '@/game/content/cities';

/**
 * Via Roma — the 3D overlay scene for the hybrid map.
 *
 * Sits in a transparent <Canvas> layered over the 2D react-simple-maps SVG.
 * An orthographic camera maps NDC (−1..1) directly to world XY, so anything
 * we project with the shared d3 projection lands exactly where the 2D base
 * drew it. Extrusions rise in +Z.
 *
 * Contents:
 *   • Territory extrusions — held (porphyry, height = era power) + lost
 *     (grey, low) so the collapse is visible.
 *   • City obelisks — 3D pillars at each visible city; capitals taller.
 *   • A warm low "Roman sun" directional light casting soft shadows.
 *   • Locked OrbitControls so the user can tilt/rotate but the projection
 *     stays aligned (rotate only, no pan/zoom — projection is fixed).
 */

interface SceneProps {
  eraId: EraId;
  highlightCityId?: string;
}

export function EmpireMap3DScene({ eraId, highlightCityId }: SceneProps) {
  const projection = useMemo(() => projectionForEra(eraId), [eraId]);
  const power = EXTENT_POWER[eraId];

  // Project held + lost territory polygons.
  const { heldShapes, lostShapes } = useMemo(() => {
    const held = heldExtentForEra(eraId);
    const lost = lostExtentForEra(eraId);
    const toRings = (fc: typeof held) =>
      fc.features
        .map((f) => {
          const geom = f.geometry as
            | { type: 'Polygon'; coordinates: number[][][] }
            | { type: 'MultiPolygon'; coordinates: number[][][][] };
          if (geom.type === 'Polygon') {
            const rings = geom.coordinates
              .map((r) => projectRing(projection, r))
              .filter((r): r is [number, number][] => !!r);
            return rings.length ? rings[0] : null; // outer ring only, for the slab
          }
          if (geom.type === 'MultiPolygon') {
            // take the largest polygon of the multipolygon
            let best: [number, number][] | null = null;
            for (const poly of geom.coordinates) {
              const r = projectRing(projection, poly[0]);
              if (r && (!best || r.length > best.length)) best = r;
            }
            return best;
          }
          return null;
        })
        .filter((r): r is [number, number][] => !!r);
    return { heldShapes: toRings(held), lostShapes: toRings(lost) };
  }, [eraId, projection]);

  // Project cities.
  const visibleCities = useMemo(
    () => CITY_LIST.filter((c) => c.eras.includes(eraId)),
    [eraId],
  );
  const projectedCities = useMemo(
    () =>
      visibleCities
        .map((c) => {
          const p = projectToNDC(projection, c.coords[0], c.coords[1]);
          return p ? { city: c, pos: p } : null;
        })
        .filter((x): x is { city: City; pos: [number, number] } => !!x),
    [projection, visibleCities],
  );

  return (
    <>
      {/*
        Camera: orthographic, framing the NDC square (-1..1 on both axes).
        drei's OrthographicCamera defaults to a ±100 frustum; we must set
        left/right/top/bottom explicitly so NDC-sized geometry fills the view.
        Position it up-and-back so the extrusions read as 3D immediately.
      */}
      <OrthographicCamera
        makeDefault
        zoom={1}
        left={-1.15}
        right={1.15}
        top={0.86}
        bottom={-0.86}
        near={-100}
        far={100}
        position={[0.6, -0.7, 3]}
        rotation={[0.23, -0.18, 0]}
      />

      {/* Lighting: a warm low Roman sun + cool fill. */}
      <ambientLight intensity={0.55} color="#f5e6c8" />
      <directionalLight
        position={[2.5, -2.5, 4]}
        intensity={1.1}
        color="#ffd98a"
      />
      <directionalLight position={[-3, 2, 2]} intensity={0.25} color="#a9c4d4" />

      {/* Held territory extrusions: height scales with era power. */}
      {heldShapes.map((ring, i) => (
        <TerritorySlab
          key={`held-${eraId}-${i}`}
          ring={ring}
          height={0.18 + power * 0.85}
          color="#a13428"
          edgeColor="#5d1d19"
          emissive="#3a0f0c"
          opacity={0.92}
        />
      ))}

      {/* Lost territory: flat, grey, ghosted — the visible collapse. */}
      {lostShapes.map((ring, i) => (
        <TerritorySlab
          key={`lost-${eraId}-${i}`}
          ring={ring}
          height={0.04}
          color="#6b6258"
          edgeColor="#3d3833"
          emissive="#000000"
          opacity={0.35}
        />
      ))}

      {/* City obelisks. */}
      {projectedCities.map(({ city, pos }) => {
        const isCapital = city.id === 'rome' || city.id === 'constantinople';
        const isHighlight = city.id === highlightCityId;
        return (
          <CityObelisk
            key={city.id}
            position={[pos[0], pos[1], 0.05]}
            height={isCapital ? 0.32 : isHighlight ? 0.24 : 0.14}
            color={isHighlight ? '#ffd98a' : isCapital ? '#d9b25e' : '#83611f'}
            highlight={isHighlight}
          />
        );
      })}

      {/* Locked controls: allow rotate only, no pan/zoom (projection is fixed). */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={true}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.15}
        rotateSpeed={0.5}
        makeDefault
      />
    </>
  );
}

// ---- Territory extrusion ------------------------------------------------

/**
 * A territory slab: extrudes a projected NDC ring into a 3D shape using a
 * THREE.Shape + ExtrudeGeometry. Height = era power.
 */
function TerritorySlab({
  ring,
  height,
  color,
  edgeColor,
  emissive,
  opacity,
}: {
  ring: [number, number][];
  height: number;
  color: string;
  edgeColor: string;
  emissive: string;
  opacity: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    ring.forEach(([x, y], i) => {
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    // Lay flat: ExtrudeGeometry extrudes along +Z by default, which is what we
    // want (height in +Z). No rotation needed.
    return geo;
  }, [ring, height]);

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.35}
          metalness={0.15}
          roughness={0.7}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      {/* Edge outline for definition. */}
      <lineSegments>
        <edgesGeometry args={[geometry, 1]} />
        <lineBasicMaterial color={edgeColor} transparent opacity={opacity} />
      </lineSegments>
    </group>
  );
}

// ---- City obelisk ------------------------------------------------------

function CityObelisk({
  position,
  height,
  color,
  highlight,
}: {
  position: [number, number, number];
  height: number;
  color: string;
  highlight?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  // Subtle bob + glow pulse for the highlighted city.
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    if (highlight) {
      ref.current.position.z = position[2] + Math.sin(t * 2.2) * 0.02;
      ref.current.rotation.y = t * 0.4;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Tapered obelisk: a thin box capped with a pyramid-ish cone. */}
      <mesh position={[0, 0, height / 2]} castShadow>
        <boxGeometry args={[0.03, 0.03, height]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={highlight ? 0.8 : 0.35}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 0, height + 0.03]}>
        <coneGeometry args={[0.025, 0.06, 4]} />
        <meshStandardMaterial
          color="#ffe9b3"
          emissive="#ffd98a"
          emissiveIntensity={highlight ? 1.0 : 0.5}
        />
      </mesh>
      {highlight && (
        <mesh position={[0, 0, height / 2]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#ffd98a" transparent opacity={0.18} />
        </mesh>
      )}
    </group>
  );
}

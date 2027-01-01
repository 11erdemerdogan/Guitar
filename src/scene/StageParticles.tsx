import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 84;
const PALETTE = [
  new THREE.Color('#00e653'),
  new THREE.Color('#00d9ff'),
  new THREE.Color('#ff2a3c'),
];

/**
 * Lightweight single-draw-call floating stage dust particles echoing the SYNTARA
 * neon green / electric cyan / retro red emblem palette.
 */
export function StageParticles({ lightMode = false }: { lightMode?: boolean }) {
  const pointsRef = useRef<THREE.Points | null>(null);

  const { geometry, speeds } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const spd = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Deterministic pseudo-random spread around the instrument stage volume
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      positions[i * 3] = (rx - 0.5) * 14;
      positions[i * 3 + 1] = ry * 6.2 - 1.1;
      positions[i * 3 + 2] = (rz - 0.5) * 7.5 - 0.8;

      const c = PALETTE[i % 3];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      spd[i] = 0.08 + (i % 5) * 0.025;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, speeds: spd };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    if (lightMode || !pointsRef.current) return;
    // Clamp delta so movement stays smooth across 60Hz/120Hz/lag spikes
    const dt = Math.min(rawDelta, 0.05);
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let y = arr[i * 3 + 1] + speeds[i] * dt;
      if (y > 5.2) y = -1.1;
      arr[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;
  });

  if (lightMode) return null;

  return (
    <points ref={pointsRef} geometry={geometry} raycast={() => null}>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.42}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

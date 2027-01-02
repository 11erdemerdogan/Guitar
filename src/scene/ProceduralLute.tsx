import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstrumentDefinition } from '../instruments/types';
import { BRIDGE_X, FRETBOARD_Z, getFretX, getNeckWidthAtX, getNutX } from './geometryUtils';
import { createMahoganyGrainTexture } from './proceduralTextures';
import { FresnelRimMaterial } from './FresnelRimMaterial';

interface ProceduralLuteProps {
  instrument: InstrumentDefinition;
  explodeAmount: number;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  highlightPartId?: string | null;
  onSelectPart: (partId: string) => void;
  onHoverPart: (partId: string | null) => void;
}

function createPearShape(isOud: boolean): THREE.Shape {
  const s = new THREE.Shape();
  const buttX = isOud ? -2.35 : -2.28;
  const joinX = isOud ? -0.05 : -0.35;
  const maxW = isOud ? 1.08 : 0.72;
  const shoulderW = isOud ? 0.42 : 0.24;

  s.moveTo(joinX, shoulderW * 0.55);
  s.bezierCurveTo(joinX - 0.32, shoulderW * 1.15, -0.78, maxW * 1.02, -1.48, maxW);
  s.bezierCurveTo(buttX + 0.12, maxW * 0.92, buttX - 0.04, maxW * 0.45, buttX, 0);
  s.bezierCurveTo(buttX - 0.04, -maxW * 0.45, buttX + 0.12, -maxW * 0.92, -1.48, -maxW);
  s.bezierCurveTo(-0.78, -maxW * 1.02, joinX - 0.32, -shoulderW * 1.15, joinX, -shoulderW * 0.55);
  s.closePath();
  return s;
}

/** Procedural 3D model for Turkish Saz (Bağlama) and Oud (Ud). */
export function ProceduralLute({
  instrument,
  explodeAmount,
  selectedPartId,
  hoveredPartId,
  highlightPartId,
  onSelectPart,
  onHoverPart,
}: ProceduralLuteProps) {
  const isOud = instrument.bodyStyle === 'oud';
  const partGroupRefs = useRef<Record<string, THREE.Group | null>>({});

  const nutX = getNutX(instrument);
  const joinX = isOud ? -0.05 : -0.35;
  const neckLength = nutX - joinX;

  const partMap = useMemo(() => {
    const map = new Map<string, [number, number, number]>();
    instrument.parts.forEach((p) => map.set(p.id, p.explodeOffset));
    return map;
  }, [instrument]);

  const bodyGeometry = useMemo(() => {
    const shape = createPearShape(isOud);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: instrument.bodyDepth * 0.48,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geo.translate(0, 0, -instrument.bodyDepth * 0.48);
    return geo;
  }, [isOud, instrument.bodyDepth]);

  const woodTex = useMemo(
    () =>
      createMahoganyGrainTexture({
        size: 512,
        seed: isOud ? 88 : 61,
        lightHex: isOud ? '#e8caa0' : '#dfbd86',
        midHex: isOud ? '#c69964' : '#b78950',
        darkHex: isOud ? '#855c32' : '#7a5226',
      }),
    [isOud],
  );

  useEffect(() => () => woodTex.dispose(), [woodTex]);

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-delta * 8);
    Object.entries(partGroupRefs.current).forEach(([partId, group]) => {
      if (!group) return;
      const offset = partMap.get(partId) ?? [0, 0, 0];
      group.position.x = THREE.MathUtils.lerp(group.position.x, offset[0] * explodeAmount, speed);
      group.position.y = THREE.MathUtils.lerp(group.position.y, offset[1] * explodeAmount, speed);
      group.position.z = THREE.MathUtils.lerp(group.position.z, offset[2] * explodeAmount, speed);
    });
  });

  const makeHandlers = (partId: string) => ({
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelectPart(partId);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      document.body.style.cursor = 'pointer';
      onHoverPart(partId);
    },
    onPointerOut: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      document.body.style.cursor = 'auto';
      onHoverPart(null);
    },
  });

  const emissiveFor = (partId: string) => {
    if (highlightPartId === partId) return { emissive: '#38bdf8', emissiveIntensity: 0.4 };
    if (selectedPartId === partId) return { emissive: '#00e653', emissiveIntensity: 0.35 };
    if (hoveredPartId === partId) return { emissive: '#00e653', emissiveIntensity: 0.18 };
    return { emissive: '#000000', emissiveIntensity: 0 };
  };

  const setRef = (partId: string) => (el: THREE.Group | null) => {
    partGroupRefs.current[partId] = el;
  };

  const fretPositions = useMemo(() => {
    if (isOud) return []; // Ud is authentically fretless!
    const list: Array<{ fret: number; x: number; w: number }> = [];
    for (let f = 1; f <= instrument.fretCount; f++) {
      const x = getFretX(instrument, f);
      if (x < joinX + 0.05) continue;
      list.push({ fret: f, x, w: getNeckWidthAtX(instrument, x) * 1.04 });
    }
    return list;
  }, [isOud, instrument, joinX]);

  const pegCount = isOud ? 6 : 3;

  return (
    <group name="procedural-lute">
      {/* PEAR-SHAPED BODY & DOMED BOWL */}
      <group ref={setRef('body')}>
        <mesh geometry={bodyGeometry} castShadow receiveShadow {...makeHandlers('body')}>
          <meshPhysicalMaterial
            color="#ffffff"
            map={woodTex}
            roughness={0.34}
            metalness={0.04}
            clearcoat={0.45}
            clearcoatRoughness={0.18}
            {...emissiveFor('body')}
          />
        </mesh>
        <mesh geometry={bodyGeometry} raycast={() => null}>
          <FresnelRimMaterial color="#fbbf24" power={3.2} intensity={0.48} />
        </mesh>

        {/* Rounded rear ribbed bowl oriented properly behind soundboard (-Z) */}
        <mesh
          position={[isOud ? -1.28 : -1.35, 0, -instrument.bodyDepth * 0.44]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[isOud ? 1.06 : 0.92, 0.56, isOud ? 1.0 : 0.7]}
          castShadow
          receiveShadow
          {...makeHandlers('body')}
        >
          <sphereGeometry args={[isOud ? 1.0 : 0.94, 32, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
          <meshStandardMaterial color={instrument.materials.bodySide} roughness={0.42} metalness={0.05} />
        </mesh>
      </group>

      {/* OUD CARVED ROSETTES (3 authentic rosettes) */}
      {isOud && (
        <group ref={setRef('soundhole')}>
          {[
            { x: -1.02, y: 0, r: 0.25 },
            { x: -0.52, y: 0.34, r: 0.13 },
            { x: -0.52, y: -0.34, r: 0.13 },
          ].map((ro, idx) => (
            <group key={idx} position={[ro.x, ro.y, 0.038]} {...makeHandlers('soundhole')}>
              <mesh>
                <ringGeometry args={[ro.r * 0.72, ro.r, 32]} />
                <meshStandardMaterial color="#b07d44" roughness={0.45} metalness={0.22} {...emissiveFor('soundhole')} />
              </mesh>
              <mesh position={[0, 0, -0.004]}>
                <circleGeometry args={[ro.r * 0.72, 24]} />
                <meshStandardMaterial color="#1a0e07" roughness={0.95} />
              </mesh>
              {/* Lattice spokes */}
              <mesh position={[0, 0, 0.002]}>
                <boxGeometry args={[ro.r * 1.38, ro.r * 0.12, 0.008]} />
                <meshStandardMaterial color="#c89658" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0, 0.002]} rotation={[0, 0, Math.PI / 2]}>
                <boxGeometry args={[ro.r * 1.38, ro.r * 0.12, 0.008]} />
                <meshStandardMaterial color="#c89658" roughness={0.4} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* BRIDGE */}
      <group ref={setRef('bridge')}>
        <mesh position={[BRIDGE_X - 0.08, 0, 0.055]} castShadow {...makeHandlers('bridge')}>
          <boxGeometry args={[0.14, instrument.bridgeWidth * 1.65, 0.065]} />
          <meshStandardMaterial color="#2a160c" roughness={0.48} {...emissiveFor('bridge')} />
        </mesh>
        <mesh position={[BRIDGE_X, 0, 0.086]} {...makeHandlers('bridge')}>
          <boxGeometry args={[0.025, instrument.bridgeWidth * 1.05, 0.028]} />
          <meshStandardMaterial color="#f5ebd6" roughness={0.3} />
        </mesh>
      </group>

      {/* NECK & FRETBOARD */}
      <group ref={setRef('neck')}>
        <mesh
          position={[joinX + neckLength * 0.5, 0, -0.04]}
          castShadow
          receiveShadow
          {...makeHandlers('neck')}
        >
          <boxGeometry args={[neckLength + 0.08, instrument.nutWidth * 1.12, 0.13]} />
          <meshStandardMaterial color={instrument.materials.neck} roughness={0.58} {...emissiveFor('neck')} />
        </mesh>
        <mesh
          position={[joinX + neckLength * 0.5, 0, FRETBOARD_Z * 0.55]}
          receiveShadow
          {...makeHandlers(isOud ? 'fretboard' : 'neck')}
        >
          <boxGeometry args={[neckLength + 0.06, instrument.nutWidth * 1.04, 0.028]} />
          <meshStandardMaterial
            color={instrument.materials.fretboard}
            roughness={0.42}
            {...emissiveFor(isOud ? 'fretboard' : 'neck')}
          />
        </mesh>

        {/* Saz tied frets */}
        {fretPositions.map(({ fret, x, w }) => (
          <mesh key={fret} position={[x, 0, FRETBOARD_Z + 0.008]} raycast={() => null}>
            <boxGeometry args={[0.012, w, 0.014]} />
            <meshStandardMaterial color="#e5d5b3" roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* NUT */}
      <mesh position={[nutX, 0, FRETBOARD_Z + 0.018]} castShadow>
        <boxGeometry args={[0.045, instrument.nutWidth * 1.06, 0.045]} />
        <meshStandardMaterial color="#f5efe2" roughness={0.32} />
      </mesh>

      {/* HEADSTOCK / BENT PEGBOX */}
      <group ref={setRef('headstock')}>
        <group
          position={[nutX + 0.02, 0, isOud ? -0.04 : 0.0]}
          rotation={[0, isOud ? -0.45 : 0.08, 0]}
          {...makeHandlers('headstock')}
        >
          <mesh position={[0.42, 0, 0]} castShadow>
            <boxGeometry args={[0.88, isOud ? 0.24 : 0.18, 0.12]} />
            <meshStandardMaterial
              color={instrument.materials.bodySide}
              roughness={0.46}
              {...emissiveFor('headstock')}
            />
          </mesh>
          {/* Traditional wooden friction pegs */}
          {Array.from({ length: pegCount }, (_, i) => {
            const px = 0.16 + i * (0.62 / pegCount);
            const side = i % 2 === 0 ? 1 : -1;
            return (
              <mesh
                key={i}
                position={[px, side * (isOud ? 0.18 : 0.15), 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.022, 0.032, 0.16, 12]} />
                <meshStandardMaterial color="#2a160c" roughness={0.45} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}

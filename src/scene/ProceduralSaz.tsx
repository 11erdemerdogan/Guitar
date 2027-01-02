import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstrumentDefinition } from '../instruments/types';
import { BRIDGE_X, FRETBOARD_Z, getFretX, getNeckWidthAtX, getNutX } from './geometryUtils';
import { createMahoganyGrainTexture } from './proceduralTextures';
import { FresnelRimMaterial } from './FresnelRimMaterial';

interface ProceduralSazProps {
  instrument: InstrumentDefinition;
  explodeAmount: number;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  highlightPartId?: string | null;
  onSelectPart: (partId: string) => void;
  onHoverPart: (partId: string | null) => void;
}

/** Authentic elongated teardrop soundboard shape for Turkish Bağlama (Saz). */
function createSazTopShape(): THREE.Shape {
  const s = new THREE.Shape();
  const buttX = -2.36;
  const joinX = -0.32;
  const maxW = 0.72;
  const heelW = 0.165;

  s.moveTo(joinX, heelW);
  s.bezierCurveTo(joinX - 0.35, heelW * 2.1, -0.82, maxW * 0.98, -1.52, maxW);
  s.bezierCurveTo(-2.06, maxW * 0.94, buttX + 0.02, maxW * 0.44, buttX, 0);
  s.bezierCurveTo(buttX + 0.02, -maxW * 0.44, -2.06, -maxW * 0.94, -1.52, -maxW);
  s.bezierCurveTo(-0.82, -maxW * 0.98, joinX - 0.35, -heelW * 2.1, joinX, -heelW);
  s.closePath();
  return s;
}

/** Slightly narrower inner shape for crisp spruce soundboard inside dark binding. */
function createSazBindingShape(): THREE.Shape {
  const s = new THREE.Shape();
  const buttX = -2.4;
  const joinX = -0.3;
  const maxW = 0.755;
  const heelW = 0.185;

  s.moveTo(joinX, heelW);
  s.bezierCurveTo(joinX - 0.36, heelW * 2.15, -0.82, maxW * 0.99, -1.52, maxW);
  s.bezierCurveTo(-2.09, maxW * 0.95, buttX + 0.02, maxW * 0.45, buttX, 0);
  s.bezierCurveTo(buttX + 0.02, -maxW * 0.45, -2.09, -maxW * 0.95, -1.52, -maxW);
  s.bezierCurveTo(-0.82, -maxW * 0.99, joinX - 0.36, -heelW * 2.15, joinX, -heelW);
  s.closePath();
  return s;
}

/**
 * Hand-crafted procedural 3D Turkish Saz (Bağlama):
 * - Ribbed walnut & mulberry domed tekne (bowl) with alternating stave strips
 * - Pale spruce soundboard (göğüs kapağı) with dark binding & sound port
 * - Slender tapered neck (sap) with wrapped nylon perde ties
 * - Sculpted bridge (eşik), bottom string anchor, and slender 6-peg kafa
 */
export function ProceduralSaz({
  instrument,
  explodeAmount,
  selectedPartId,
  hoveredPartId,
  highlightPartId,
  onSelectPart,
  onHoverPart,
}: ProceduralSazProps) {
  const partGroupRefs = useRef<Record<string, THREE.Group | null>>({});

  const nutX = getNutX(instrument);
  const joinX = -0.32;

  const partMap = useMemo(() => {
    const map = new Map<string, [number, number, number]>();
    instrument.parts.forEach((p) => map.set(p.id, p.explodeOffset));
    return map;
  }, [instrument]);

  const { topGeo, bindingGeo, neckGeo, fretboardGeo } = useMemo(() => {
    const tGeo = new THREE.ExtrudeGeometry(createSazTopShape(), {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 36,
    });
    tGeo.translate(0, 0, -0.02);

    const bGeo = new THREE.ExtrudeGeometry(createSazBindingShape(), {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 36,
    });
    bGeo.translate(0, 0, -0.14);

    // Tapered slender neck shape (narrow at nut, subtly wider at heel)
    const nW = instrument.nutWidth * 0.56;
    const hW = instrument.nutWidth * 0.78;
    const nShape = new THREE.Shape();
    nShape.moveTo(joinX - 0.04, hW);
    nShape.lineTo(nutX + 0.04, nW);
    nShape.lineTo(nutX + 0.04, -nW);
    nShape.lineTo(joinX - 0.04, -hW);
    nShape.closePath();

    const nGeo = new THREE.ExtrudeGeometry(nShape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    nGeo.translate(0, 0, -0.11);

    const fShape = new THREE.Shape();
    fShape.moveTo(joinX - 0.02, hW * 0.94);
    fShape.lineTo(nutX + 0.02, nW * 0.94);
    fShape.lineTo(nutX + 0.02, -nW * 0.94);
    fShape.lineTo(joinX - 0.02, -hW * 0.94);
    fShape.closePath();

    const fGeo = new THREE.ExtrudeGeometry(fShape, {
      depth: 0.028,
      bevelEnabled: false,
    });
    fGeo.translate(0, 0, FRETBOARD_Z * 0.42);

    return { topGeo: tGeo, bindingGeo: bGeo, neckGeo: nGeo, fretboardGeo: fGeo };
  }, [instrument.nutWidth, joinX, nutX]);

  const spruceTex = useMemo(
    () =>
      createMahoganyGrainTexture({
        size: 512,
        seed: 73,
        lightHex: '#edd6a7',
        midHex: '#d3ae72',
        darkHex: '#a87d44',
      }),
    [],
  );

  useEffect(() => {
    return () => {
      topGeo.dispose();
      bindingGeo.dispose();
      neckGeo.dispose();
      fretboardGeo.dispose();
      spruceTex.dispose();
    };
  }, [topGeo, bindingGeo, neckGeo, fretboardGeo, spruceTex]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const speed = 1 - Math.exp(-dt * 8);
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
    if (highlightPartId === partId) return { emissive: '#38bdf8', emissiveIntensity: 0.42 };
    if (selectedPartId === partId) return { emissive: '#00e653', emissiveIntensity: 0.35 };
    if (hoveredPartId === partId) return { emissive: '#00e653', emissiveIntensity: 0.18 };
    return { emissive: '#000000', emissiveIntensity: 0 };
  };

  const setRef = (partId: string) => (el: THREE.Group | null) => {
    partGroupRefs.current[partId] = el;
  };

  // Wrapped bağlama perde ties along the neck
  const fretPositions = useMemo(() => {
    const list: Array<{ fret: number; x: number; w: number }> = [];
    for (let f = 1; f <= instrument.fretCount; f++) {
      const x = getFretX(instrument, f);
      if (x < joinX + 0.05) continue;
      list.push({ fret: f, x, w: getNeckWidthAtX(instrument, x) * 1.12 });
    }
    return list;
  }, [instrument, joinX]);

  // Alternating mulberry & walnut wooden rib staves along the rounded rear bowl
  const bowlRibs = useMemo(() => [-0.85, -0.56, -0.28, 0, 0.28, 0.56, 0.85], []);

  return (
    <group name="procedural-saz">
      {/* TEKNE (RIBBED BOWL) & GÖĞÜS KAPAĞI (SPRUCE SOUNDBOARD) */}
      <group ref={setRef('body')}>
        {/* Outer dark walnut binding shell */}
        <mesh geometry={bindingGeo} castShadow receiveShadow {...makeHandlers('body')}>
          <meshPhysicalMaterial
            color="#3e2110"
            roughness={0.36}
            metalness={0.05}
            clearcoat={0.55}
            clearcoatRoughness={0.22}
            {...emissiveFor('body')}
          />
        </mesh>

        {/* Warm pale spruce soundboard top */}
        <mesh geometry={topGeo} castShadow receiveShadow {...makeHandlers('body')}>
          <meshPhysicalMaterial
            color="#ffffff"
            map={spruceTex}
            roughness={0.32}
            metalness={0.03}
            clearcoat={0.48}
            clearcoatRoughness={0.2}
            {...emissiveFor('body')}
          />
        </mesh>
        <mesh geometry={topGeo} raycast={() => null}>
          <FresnelRimMaterial color="#fde68a" power={3.4} intensity={0.36} />
        </mesh>

        {/* Deep rounded rear bowl (oriented properly along -Z) */}
        <mesh
          position={[-1.42, 0, -0.14]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.0, 0.58, 0.72]}
          castShadow
          receiveShadow
          {...makeHandlers('body')}
        >
          <sphereGeometry args={[0.98, 36, 22, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
          <meshPhysicalMaterial
            color="#5c3317"
            roughness={0.4}
            metalness={0.04}
            clearcoat={0.42}
            clearcoatRoughness={0.24}
          />
        </mesh>

        {/* Alternating light/dark carved stave ribs across the bowl silhouette */}
        {bowlRibs.map((ry, i) => (
          <mesh
            key={i}
            position={[-1.42, ry * 0.62, -0.16]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.98, 0.59, 0.11]}
            raycast={() => null}
          >
            <torusGeometry args={[0.98, 0.06, 8, 36, Math.PI]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#8c5527' : '#3a1d0c'}
              roughness={0.46}
              metalness={0.04}
            />
          </mesh>
        ))}

        {/* Small decorative lower-bout rosette / sound port */}
        <mesh position={[-1.06, 0.24, 0.056]}>
          <ringGeometry args={[0.06, 0.088, 24]} />
          <meshStandardMaterial color="#8f5b2c" roughness={0.4} metalness={0.18} />
        </mesh>
        <mesh position={[-1.06, 0.24, 0.052]}>
          <circleGeometry args={[0.06, 20]} />
          <meshStandardMaterial color="#1a0e06" roughness={0.95} />
        </mesh>

        {/* Bottom string tailpiece block (alt eşik / dip takozu) */}
        <mesh position={[-2.38, 0, -0.02]} castShadow>
          <boxGeometry args={[0.09, 0.28, 0.18]} />
          <meshStandardMaterial color="#231208" roughness={0.5} />
        </mesh>
      </group>

      {/* EŞİK (SCULPTED FLOATING BRIDGE) */}
      <group ref={setRef('bridge')}>
        <mesh position={[BRIDGE_X - 0.04, 0, 0.075]} castShadow {...makeHandlers('bridge')}>
          <boxGeometry args={[0.075, instrument.bridgeWidth * 1.18, 0.058]} />
          <meshStandardMaterial color="#3b1f0e" roughness={0.42} {...emissiveFor('bridge')} />
        </mesh>
        {/* Two small bridge feet + ivory top saddle */}
        {[-0.22, 0.22].map((fy) => (
          <mesh key={fy} position={[BRIDGE_X - 0.04, fy, 0.055]} castShadow>
            <boxGeometry args={[0.09, 0.09, 0.03]} />
            <meshStandardMaterial color="#2a160c" roughness={0.45} />
          </mesh>
        ))}
        <mesh position={[BRIDGE_X - 0.02, 0, 0.106]} raycast={() => null}>
          <boxGeometry args={[0.022, instrument.bridgeWidth * 0.96, 0.02]} />
          <meshStandardMaterial color="#f5ebd6" roughness={0.28} />
        </mesh>
      </group>

      {/* SAP (SLENDER TAPERED NECK) & PERDE TIES */}
      <group ref={setRef('neck')}>
        <mesh geometry={neckGeo} castShadow receiveShadow {...makeHandlers('neck')}>
          <meshPhysicalMaterial
            color="#4a2813"
            roughness={0.5}
            metalness={0.03}
            clearcoat={0.28}
            clearcoatRoughness={0.32}
            {...emissiveFor('neck')}
          />
        </mesh>
        <mesh geometry={fretboardGeo} receiveShadow {...makeHandlers('neck')}>
          <meshStandardMaterial color="#26140a" roughness={0.44} {...emissiveFor('neck')} />
        </mesh>

        {/* Cream/ivory wrapped nylon perde bindings */}
        {fretPositions.map(({ fret, x, w }) => (
          <mesh key={fret} position={[x, 0, FRETBOARD_Z * 0.56 + 0.015]} raycast={() => null}>
            <boxGeometry args={[0.012, w * 0.88, 0.02]} />
            <meshStandardMaterial color={fret % 3 === 0 ? '#f5e1b8' : '#d6be96'} roughness={0.55} />
          </mesh>
        ))}

        {/* Small ornamental heel collar joining neck and tekne */}
        <mesh position={[joinX - 0.02, 0, 0.01]} castShadow>
          <boxGeometry args={[0.08, instrument.nutWidth * 1.65, 0.09]} />
          <meshStandardMaterial color="#2c170b" roughness={0.42} />
        </mesh>
      </group>

      {/* NUT (ÜST EŞİK) */}
      <mesh position={[nutX, 0, FRETBOARD_Z * 0.56 + 0.022]} castShadow>
        <boxGeometry args={[0.045, instrument.nutWidth * 1.12, 0.044]} />
        <meshStandardMaterial color="#f5efe2" roughness={0.3} />
      </mesh>

      {/* KAFA / BURGULAR (SLENDER 6-PEG HEADSTOCK) */}
      <group ref={setRef('headstock')}>
        <group position={[nutX + 0.02, 0, -0.02]} rotation={[0, 0.05, 0]} {...makeHandlers('headstock')}>
          <mesh position={[0.48, 0, -0.02]} castShadow>
            <boxGeometry args={[0.96, 0.17, 0.11]} />
            <meshPhysicalMaterial
              color="#3b1f0e"
              roughness={0.44}
              clearcoat={0.35}
              {...emissiveFor('headstock')}
            />
          </mesh>
          {/* Decorative rounded walnut tip */}
          <mesh position={[0.96, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.085, 0.11, 16]} />
            <meshStandardMaterial color="#2c170b" roughness={0.44} />
          </mesh>
          {/* 6 traditional tapered friction pegs (burgu) with subtle ivory finials */}
          {Array.from({ length: 6 }, (_, i) => {
            const px = 0.16 + i * 0.125;
            const side = i % 2 === 0 ? 1 : -1;
            return (
              <group key={i} position={[px, side * 0.165, -0.02]}>
                <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[0.022, 0.036, 0.2, 12]} />
                  <meshStandardMaterial color="#1f1108" roughness={0.42} />
                </mesh>
                <mesh position={[0, side * 0.105, 0]}>
                  <sphereGeometry args={[0.02, 10, 10]} />
                  <meshStandardMaterial color="#efe2c6" roughness={0.3} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
}

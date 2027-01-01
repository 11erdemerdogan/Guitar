import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { InstrumentDefinition } from '../instruments/types';
import {
  BRIDGE_X,
  FRETBOARD_Z,
  createBodyShape,
  createHeadstockShape,
  getFretX,
  getNeckWidthAtX,
  getNutX,
} from './geometryUtils';
import {
  createContactAoTexture,
  createFretboardNormalMap,
  createMahoganyGrainTexture,
  createRoughnessMap,
} from './proceduralTextures';
import { FresnelRimMaterial } from './FresnelRimMaterial';

interface ProceduralGuitarProps {
  instrument: InstrumentDefinition;
  explodeAmount: number;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  highlightPartId?: string | null;
  onSelectPart: (partId: string) => void;
  onHoverPart: (partId: string | null) => void;
}

const INLAY_FRETS = [3, 5, 7, 9, 12, 15, 17];
const FRETBOARD_NORMAL_SCALE = new THREE.Vector2(1.45, 1.45);

export function ProceduralGuitar({
  instrument,
  explodeAmount,
  selectedPartId,
  hoveredPartId,
  highlightPartId,
  onSelectPart,
  onHoverPart,
}: ProceduralGuitarProps) {
  const partGroupRefs = useRef<Record<string, THREE.Group | null>>({});

  const partMap = useMemo(() => {
    const map = new Map<string, [number, number, number]>();
    instrument.parts.forEach((p) => map.set(p.id, p.explodeOffset));
    return map;
  }, [instrument]);

  const nutX = getNutX(instrument);
  const neckLength = nutX - 0.1;

  const bodyGeometry = useMemo(() => {
    const shape = createBodyShape(instrument.bodyStyle);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: instrument.bodyDepth,
      bevelEnabled: true,
      bevelThickness: instrument.bodyStyle === 'dreadnought' || instrument.bodyStyle === 'classical' ? 0.03 : 0.045,
      bevelSize: 0.028,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geo.translate(0, 0, -instrument.bodyDepth);
    return geo;
  }, [instrument.bodyStyle, instrument.bodyDepth]);

  const headstockGeometry = useMemo(() => {
    const shape = createHeadstockShape(instrument.bodyStyle);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -0.12);
    return geo;
  }, [instrument.bodyStyle]);

  const fretboardStartX =
    instrument.bodyStyle === 'dreadnought' || instrument.bodyStyle === 'classical' ? -0.25 : 0.02;

  const fretboardGeometry = useMemo(() => {
    const startX = fretboardStartX;
    const wStart = getNeckWidthAtX(instrument, startX) * 0.5;
    const wEnd = instrument.nutWidth * 0.5;
    const shape = new THREE.Shape();
    shape.moveTo(startX, wStart);
    shape.lineTo(nutX, wEnd);
    shape.lineTo(nutX, -wEnd);
    shape.lineTo(startX, -wStart);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: FRETBOARD_Z,
      bevelEnabled: false,
    });

    // Normalize UVs so u=0 is fretboardStartX, u=1 is nutX, v=[0..1] across width
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const spanX = Math.max(0.001, nutX - startX);
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const halfW = getNeckWidthAtX(instrument, px) * 0.5;
      const u = THREE.MathUtils.clamp((px - startX) / spanX, 0, 1);
      const v = THREE.MathUtils.clamp(py / Math.max(0.001, halfW * 2) + 0.5, 0, 1);
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
    return geo;
  }, [instrument, nutX, fretboardStartX]);

  const fretPositions = useMemo(() => {
    const list: Array<{ fret: number; x: number; width: number }> = [];
    for (let f = 1; f <= instrument.fretCount; f++) {
      const x = getFretX(instrument, f);
      if (x < -0.22 && (instrument.bodyStyle === 'dreadnought' || instrument.bodyStyle === 'classical')) {
        continue;
      }
      list.push({ fret: f, x, width: getNeckWidthAtX(instrument, x) * 0.96 });
    }
    return list;
  }, [instrument]);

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

  const emissiveFor = (partId: string): { emissive: string; emissiveIntensity: number } => {
    if (highlightPartId === partId) {
      return { emissive: '#38bdf8', emissiveIntensity: 0.45 };
    }
    if (selectedPartId === partId) {
      return { emissive: '#d4a359', emissiveIntensity: 0.35 };
    }
    if (hoveredPartId === partId) {
      return { emissive: '#d4a359', emissiveIntensity: 0.2 };
    }
    return { emissive: '#000000', emissiveIntensity: 0 };
  };

  const isHollow = instrument.bodyStyle === 'dreadnought' || instrument.bodyStyle === 'classical';
  const isElectric = instrument.bodyStyle === 'strat';
  const isBass = instrument.bodyStyle === 'precision-bass';

  const bodyWoodTexture = useMemo(() => {
    const base = new THREE.Color(instrument.materials.bodyTop);
    const mahogany = new THREE.Color('#7a3219');
    // Blend toward true warm mahogany while keeping subtle identity per instrument
    const mid = base.clone().lerp(mahogany, isHollow ? 0.58 : 0.72);
    const light = mid.clone().multiplyScalar(1.48).lerp(new THREE.Color('#b86838'), 0.28);
    const dark = mid.clone().multiplyScalar(0.38).lerp(new THREE.Color('#240c05'), 0.35);

    const seed =
      instrument.id === 'classical'
        ? 42
        : instrument.id === 'acoustic'
          ? 77
          : instrument.id === 'electric'
            ? 108
            : 155;

    return createMahoganyGrainTexture({
      size: 512,
      seed,
      lightHex: `#${light.getHexString()}`,
      midHex: `#${mid.getHexString()}`,
      darkHex: `#${dark.getHexString()}`,
    });
  }, [instrument.id, instrument.materials.bodyTop, isHollow]);

  useEffect(() => {
    return () => {
      bodyWoodTexture.dispose();
    };
  }, [bodyWoodTexture]);

  const fretboardNormalMap = useMemo(() => {
    const spanX = Math.max(0.001, nutX - fretboardStartX);
    const normalizedFrets = fretPositions
      .map((fp) => (fp.x - fretboardStartX) / spanX)
      .filter((u) => u >= 0 && u <= 1)
      .sort((a, b) => a - b);
    // Append nut end (1.0) so fret bay 1 is included
    normalizedFrets.push(1.0);

    return createFretboardNormalMap({
      width: 1024,
      height: 256,
      seed: instrument.id === 'classical' ? 211 : instrument.id === 'acoustic' ? 239 : 277,
      normalizedFretPositions: normalizedFrets,
      stringCount: instrument.strings.length,
    });
  }, [instrument.id, instrument.strings.length, nutX, fretboardStartX, fretPositions]);

  useEffect(() => {
    return () => {
      fretboardNormalMap.dispose();
    };
  }, [fretboardNormalMap]);

  const bodyRoughnessMap = useMemo(() => createRoughnessMap('glossy-body', 512, 307), []);
  const neckRoughnessMap = useMemo(() => createRoughnessMap('satin-neck', 256, 353), []);
  const chromeRoughnessMap = useMemo(() => createRoughnessMap('chrome-hardware', 256, 401), []);
  const aoRectTexture = useMemo(() => createContactAoTexture('rect', 128), []);
  const aoRoundTexture = useMemo(() => createContactAoTexture('round', 128), []);

  useEffect(() => {
    return () => {
      bodyRoughnessMap.dispose();
      neckRoughnessMap.dispose();
      chromeRoughnessMap.dispose();
      aoRectTexture.dispose();
      aoRoundTexture.dispose();
    };
  }, [bodyRoughnessMap, neckRoughnessMap, chromeRoughnessMap, aoRectTexture, aoRoundTexture]);

  const tunerPositions = useMemo(() => {
    if (isHollow) {
      return [
        { x: 0.28, y: 0.22, side: 1 },
        { x: 0.52, y: 0.24, side: 1 },
        { x: 0.76, y: 0.25, side: 1 },
        { x: 0.28, y: -0.22, side: -1 },
        { x: 0.52, y: -0.24, side: -1 },
        { x: 0.76, y: -0.25, side: -1 },
      ];
    }
    const count = instrument.strings.length;
    return Array.from({ length: count }, (_, i) => ({
      x: 0.22 + i * (isBass ? 0.21 : 0.12),
      y: 0.28 + i * 0.008,
      side: 1,
    }));
  }, [isHollow, isBass, instrument.strings.length]);

  const setRef = (partId: string) => (el: THREE.Group | null) => {
    partGroupRefs.current[partId] = el;
  };

  return (
    <group name="procedural-guitar">
      {/* BODY */}
      <group ref={setRef('body')}>
        <mesh geometry={bodyGeometry} castShadow receiveShadow {...makeHandlers('body')}>
          <meshPhysicalMaterial
            color="#ffffff"
            map={bodyWoodTexture}
            roughness={1}
            roughnessMap={bodyRoughnessMap}
            metalness={isHollow ? 0.04 : 0.14}
            clearcoat={isHollow ? 0.65 : 0.92}
            clearcoatRoughness={isHollow ? 0.12 : 0.07}
            {...emissiveFor('body')}
          />
        </mesh>
        {/* Fresnel rim lighting separating the dark body silhouette from the stage */}
        <mesh geometry={bodyGeometry} raycast={() => null}>
          <FresnelRimMaterial color="#7dd3fc" power={2.9} intensity={0.95} />
        </mesh>
        {isHollow && (
          <mesh position={[-0.62, 0, -instrument.bodyDepth + 0.02]}>
            <cylinderGeometry args={[0.31, 0.31, 0.02, 32]} />
            <meshStandardMaterial color="#180e08" roughness={0.95} />
          </mesh>
        )}
      </group>

      {/* SOUNDHOLE & ROSETTE (Acoustic & Classical) */}
      {isHollow && (
        <group ref={setRef('soundhole')}>
          <mesh position={[-0.62, 0, 0.026]} {...makeHandlers('soundhole')}>
            <ringGeometry args={[instrument.bodyStyle === 'classical' ? 0.27 : 0.29, 0.36, 48]} />
            <meshStandardMaterial
              color={instrument.materials.rosette ?? '#b87e42'}
              roughness={0.4}
              metalness={0.15}
              {...emissiveFor('soundhole')}
            />
          </mesh>
          <mesh position={[-0.62, 0, 0.01]} {...makeHandlers('soundhole')}>
            <circleGeometry args={[instrument.bodyStyle === 'classical' ? 0.265 : 0.285, 36]} />
            <meshStandardMaterial color="#100906" roughness={0.95} />
          </mesh>
        </group>
      )}

      {/* PICKGUARD */}
      {instrument.materials.pickguard && (
        <group ref={setRef('pickguard')}>
          {isHollow ? (
            <mesh
              position={[-0.78, -0.44, 0.032]}
              rotation={[0, 0, -0.35]}
              scale={[1.25, 0.78, 1]}
              {...makeHandlers('pickguard')}
            >
              <circleGeometry args={[0.25, 32]} />
              <meshPhysicalMaterial
                color="#7c2d12"
                roughness={0.22}
                metalness={0.02}
                transparent
                opacity={0.82}
                ior={1.5}
                clearcoat={0.9}
                clearcoatRoughness={0.1}
                emissive="#c2410c"
                emissiveIntensity={0.18}
                {...(selectedPartId === 'pickguard' || hoveredPartId === 'pickguard' || highlightPartId === 'pickguard'
                  ? emissiveFor('pickguard')
                  : {})}
              />
            </mesh>
          ) : (
            <>
              <mesh position={[-0.86, -0.06, 0.046]} raycast={() => null}>
                <planeGeometry args={[1.56, isBass ? 1.1 : 1.16]} />
                <meshBasicMaterial
                  map={aoRectTexture}
                  transparent
                  opacity={0.55}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[-0.86, -0.06, 0.044]} castShadow {...makeHandlers('pickguard')}>
                <boxGeometry args={[1.38, isBass ? 0.92 : 0.98, 0.024]} />
                <meshPhysicalMaterial
                  color={instrument.bodyStyle === 'strat' ? '#f3e5c8' : '#b45309'}
                  roughness={0.24}
                  metalness={0.02}
                  transparent
                  opacity={0.88}
                  ior={1.49}
                  clearcoat={0.82}
                  clearcoatRoughness={0.12}
                  emissive={instrument.bodyStyle === 'strat' ? '#d49a52' : '#b45309'}
                  emissiveIntensity={0.14}
                  {...(selectedPartId === 'pickguard' || hoveredPartId === 'pickguard' || highlightPartId === 'pickguard'
                    ? emissiveFor('pickguard')
                    : {})}
                />
              </mesh>
            </>
          )}
        </group>
      )}

      {/* PICKUPS (Electric & Bass) with contact ambient occlusion crevices */}
      {(isElectric || isBass) && (
        <group ref={setRef('pickups')}>
          {isElectric ? (
            <>
              {[-0.42, -0.82, -1.2].map((px, i) => (
                <group key={px} position={[px, 0, 0]} rotation={[0, 0, i === 2 ? -0.14 : 0]}>
                  <mesh position={[0, 0, 0.058]} raycast={() => null}>
                    <planeGeometry args={[0.28, 0.78]} />
                    <meshBasicMaterial
                      map={aoRectTexture}
                      transparent
                      opacity={0.78}
                      depthWrite={false}
                    />
                  </mesh>
                  <mesh position={[0, 0, 0.072]} castShadow {...makeHandlers('pickups')}>
                    <boxGeometry args={[0.14, 0.62, 0.048]} />
                    <meshStandardMaterial
                      color={i === 2 ? '#1e293b' : '#263142'}
                      roughness={0.28}
                      metalness={0.25}
                      {...emissiveFor('pickups')}
                    />
                  </mesh>
                </group>
              ))}
            </>
          ) : (
            <>
              <group position={[-0.78, 0.14, 0]}>
                <mesh position={[0, 0, 0.058]} raycast={() => null}>
                  <planeGeometry args={[0.32, 0.42]} />
                  <meshBasicMaterial
                    map={aoRectTexture}
                    transparent
                    opacity={0.82}
                    depthWrite={false}
                  />
                </mesh>
                <mesh position={[0, 0, 0.076]} castShadow {...makeHandlers('pickups')}>
                  <boxGeometry args={[0.19, 0.28, 0.055]} />
                  <meshStandardMaterial color="#17191f" roughness={0.35} {...emissiveFor('pickups')} />
                </mesh>
              </group>
              <group position={[-0.98, -0.14, 0]}>
                <mesh position={[0, 0, 0.058]} raycast={() => null}>
                  <planeGeometry args={[0.32, 0.42]} />
                  <meshBasicMaterial
                    map={aoRectTexture}
                    transparent
                    opacity={0.82}
                    depthWrite={false}
                  />
                </mesh>
                <mesh position={[0, 0, 0.076]} castShadow {...makeHandlers('pickups')}>
                  <boxGeometry args={[0.19, 0.28, 0.055]} />
                  <meshStandardMaterial color="#17191f" roughness={0.35} {...emissiveFor('pickups')} />
                </mesh>
              </group>
            </>
          )}
        </group>
      )}

      {/* CONTROLS (Translucent amber knobs with subsurface scattering + radial contact AO) */}
      {(isElectric || isBass) && (
        <group ref={setRef('controls')}>
          {[-1.12, -1.36, -1.6].slice(0, isBass ? 2 : 3).map((cx, i) => (
            <group key={cx} position={[cx, -0.46 - i * 0.04, 0]}>
              <mesh position={[0, 0, 0.059]} raycast={() => null}>
                <planeGeometry args={[0.24, 0.24]} />
                <meshBasicMaterial
                  map={aoRoundTexture}
                  transparent
                  opacity={0.62}
                  depthWrite={false}
                />
              </mesh>
              {/* Inner gold/brass potentiometer shaft visible through translucent amber */}
              <mesh position={[0, 0, 0.074]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}>
                <cylinderGeometry args={[0.028, 0.036, 0.045, 16]} />
                <meshStandardMaterial color="#f5b84c" metalness={0.88} roughness={0.22} />
              </mesh>
              {/* Outer translucent amber dome with subsurface glow */}
              <mesh
                position={[0, 0, 0.084]}
                rotation={[Math.PI / 2, 0, 0]}
                castShadow
                {...makeHandlers('controls')}
              >
                <cylinderGeometry args={[0.068, 0.078, 0.08, 24]} />
                <meshPhysicalMaterial
                  color="#f59e0b"
                  roughness={0.14}
                  metalness={0.0}
                  transparent
                  opacity={0.76}
                  ior={1.52}
                  clearcoat={1}
                  clearcoatRoughness={0.07}
                  emissive="#d97706"
                  emissiveIntensity={0.42}
                  {...(selectedPartId === 'controls' || hoveredPartId === 'controls' || highlightPartId === 'controls'
                    ? emissiveFor('controls')
                    : {})}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* BRIDGE & SADDLE with contact AO */}
      <group ref={setRef('bridge')}>
        <mesh position={[BRIDGE_X - 0.06, 0, isHollow ? 0.031 : 0.047]} raycast={() => null}>
          <planeGeometry args={[isHollow ? 0.42 : 0.52, instrument.bridgeWidth * 1.78]} />
          <meshBasicMaterial
            map={aoRectTexture}
            transparent
            opacity={0.65}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[BRIDGE_X - 0.06, 0, 0.045]} castShadow {...makeHandlers('bridge')}>
          <boxGeometry
            args={[
              isHollow ? 0.24 : 0.34,
              instrument.bridgeWidth * 1.48,
              0.065,
            ]}
          />
          <meshStandardMaterial
            color={isHollow ? '#2c1810' : instrument.materials.hardware}
            roughness={isHollow ? 0.54 : 1}
            roughnessMap={isHollow ? undefined : chromeRoughnessMap}
            metalness={isHollow ? 0.04 : 0.94}
            {...emissiveFor('bridge')}
          />
        </mesh>
        <mesh position={[BRIDGE_X, 0, 0.082]} {...makeHandlers('bridge')}>
          <boxGeometry args={[0.032, instrument.bridgeWidth * 0.96, 0.035]} />
          <meshStandardMaterial
            color={isHollow ? '#f5efe2' : '#e2e8f0'}
            roughness={isHollow ? 0.28 : 1}
            roughnessMap={isHollow ? undefined : chromeRoughnessMap}
            metalness={isHollow ? 0.04 : 0.95}
            {...emissiveFor('bridge')}
          />
        </mesh>
      </group>

      {/* NECK (matte satin) */}
      <group ref={setRef('neck')}>
        <mesh
          position={[neckLength * 0.5 - 0.02, 0, -0.085]}
          castShadow
          receiveShadow
          {...makeHandlers('neck')}
        >
          <boxGeometry args={[neckLength + 0.08, instrument.nutWidth * 1.04, 0.17]} />
          <meshStandardMaterial
            color={instrument.materials.neck}
            roughness={1}
            roughnessMap={neckRoughnessMap}
            metalness={0.02}
            {...emissiveFor('neck')}
          />
        </mesh>
        <mesh position={[neckLength * 0.5 - 0.02, 0, -0.085]} raycast={() => null}>
          <boxGeometry args={[neckLength + 0.08, instrument.nutWidth * 1.04, 0.17]} />
          <FresnelRimMaterial color="#7dd3fc" power={3.1} intensity={0.62} />
        </mesh>
      </group>

      {/* FRETBOARD */}
      <group ref={setRef('fretboard')}>
        <mesh geometry={fretboardGeometry} castShadow receiveShadow {...makeHandlers('fretboard')}>
          <meshStandardMaterial
            color={instrument.materials.fretboard}
            normalMap={fretboardNormalMap}
            normalScale={FRETBOARD_NORMAL_SCALE}
            roughness={0.44}
            metalness={0.06}
            {...emissiveFor('fretboard')}
          />
        </mesh>
        {/* Inlay position dots */}
        {INLAY_FRETS.filter((f) => f <= instrument.fretCount).map((f) => {
          const xPrev = getFretX(instrument, f - 1);
          const xCurr = getFretX(instrument, f);
          const cx = (xPrev + xCurr) * 0.5;
          if (f === 12) {
            return (
              <group key={f} position={[cx, 0, FRETBOARD_Z + 0.004]}>
                <mesh position={[0, 0.085, 0]}>
                  <circleGeometry args={[0.024, 16]} />
                  <meshStandardMaterial
                    color={instrument.materials.inlay}
                    emissive="#ffe4a0"
                    emissiveIntensity={2.55}
                    toneMapped={false}
                    roughness={0.25}
                  />
                </mesh>
                <mesh position={[0, -0.085, 0]}>
                  <circleGeometry args={[0.024, 16]} />
                  <meshStandardMaterial
                    color={instrument.materials.inlay}
                    emissive="#ffe4a0"
                    emissiveIntensity={2.55}
                    toneMapped={false}
                    roughness={0.25}
                  />
                </mesh>
              </group>
            );
          }
          return (
            <mesh key={f} position={[cx, 0, FRETBOARD_Z + 0.004]}>
              <circleGeometry args={[0.026, 16]} />
              <meshStandardMaterial
                color={instrument.materials.inlay}
                emissive="#ffe4a0"
                emissiveIntensity={2.55}
                toneMapped={false}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* FRET WIRES */}
      <group ref={setRef('frets')}>
        {fretPositions.map(({ fret, x, width }) => (
          <mesh key={fret} position={[x, 0, FRETBOARD_Z + 0.012]} {...makeHandlers('frets')}>
            <boxGeometry args={[0.018, width, 0.022]} />
            <meshStandardMaterial
              color="#dce3ec"
              metalness={0.96}
              roughness={1}
              roughnessMap={chromeRoughnessMap}
              {...emissiveFor('frets')}
            />
          </mesh>
        ))}
      </group>

      {/* NUT */}
      <group ref={setRef('nut')}>
        <mesh position={[nutX, 0, FRETBOARD_Z + 0.022]} castShadow {...makeHandlers('nut')}>
          <boxGeometry args={[0.055, instrument.nutWidth * 1.02, 0.055]} />
          <meshStandardMaterial
            color="#f5efe2"
            roughness={0.32}
            metalness={0.04}
            {...emissiveFor('nut')}
          />
        </mesh>
      </group>

      {/* HEADSTOCK */}
      <group ref={setRef('headstock')}>
        <mesh
          geometry={headstockGeometry}
          position={[nutX + 0.01, 0, 0.02]}
          rotation={[0, 0.11, 0]}
          castShadow
          {...makeHandlers('headstock')}
        >
          <meshStandardMaterial
            color={isHollow ? instrument.materials.bodySide : instrument.materials.neck}
            roughness={1}
            roughnessMap={isHollow ? bodyRoughnessMap : neckRoughnessMap}
            metalness={0.04}
            {...emissiveFor('headstock')}
          />
        </mesh>
        <mesh
          geometry={headstockGeometry}
          position={[nutX + 0.01, 0, 0.02]}
          rotation={[0, 0.11, 0]}
          raycast={() => null}
        >
          <FresnelRimMaterial color="#7dd3fc" power={2.8} intensity={0.78} />
        </mesh>
      </group>

      {/* TUNERS */}
      <group ref={setRef(isHollow ? 'tuners' : 'headstock')}>
        {tunerPositions.map((tp, idx) => (
          <group
            key={idx}
            position={[nutX + tp.x, tp.y, 0.055]}
            {...makeHandlers(isHollow ? 'tuners' : 'headstock')}
          >
            {/* Post */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.026, 0.026, 0.12, 16]} />
              <meshStandardMaterial
                color={instrument.materials.hardware}
                metalness={0.95}
                roughness={1}
                roughnessMap={chromeRoughnessMap}
                {...emissiveFor(isHollow ? 'tuners' : 'headstock')}
              />
            </mesh>
            {/* Peg button */}
            <mesh position={[0, tp.side * 0.11, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <boxGeometry args={[isBass ? 0.11 : 0.075, 0.095, 0.03]} />
              <meshStandardMaterial
                color={instrument.materials.hardware}
                metalness={0.92}
                roughness={1}
                roughnessMap={chromeRoughnessMap}
                {...emissiveFor(isHollow ? 'tuners' : 'headstock')}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

import { useMemo, useRef } from 'react';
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

  const fretboardGeometry = useMemo(() => {
    const startX = instrument.bodyStyle === 'dreadnought' || instrument.bodyStyle === 'classical' ? -0.25 : 0.02;
    const wStart = getNeckWidthAtX(instrument, startX) * 0.5;
    const wEnd = instrument.nutWidth * 0.5;
    const shape = new THREE.Shape();
    shape.moveTo(startX, wStart);
    shape.lineTo(nutX, wEnd);
    shape.lineTo(nutX, -wEnd);
    shape.lineTo(startX, -wStart);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: FRETBOARD_Z,
      bevelEnabled: false,
    });
  }, [instrument, nutX]);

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
          <meshStandardMaterial
            color={instrument.materials.bodyTop}
            roughness={isHollow ? 0.36 : 0.18}
            metalness={isHollow ? 0.06 : 0.22}
            {...emissiveFor('body')}
          />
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
              <meshStandardMaterial
                color={instrument.materials.pickguard}
                roughness={0.28}
                metalness={0.12}
                {...emissiveFor('pickguard')}
              />
            </mesh>
          ) : (
            <mesh position={[-0.86, -0.06, 0.044]} castShadow {...makeHandlers('pickguard')}>
              <boxGeometry args={[1.38, isBass ? 0.92 : 0.98, 0.024]} />
              <meshStandardMaterial
                color={instrument.bodyStyle === 'strat' ? '#dcd6c8' : instrument.materials.pickguard}
                roughness={0.34}
                metalness={0.1}
                {...emissiveFor('pickguard')}
              />
            </mesh>
          )}
        </group>
      )}

      {/* PICKUPS (Electric & Bass) */}
      {(isElectric || isBass) && (
        <group ref={setRef('pickups')}>
          {isElectric ? (
            <>
              {[-0.42, -0.82, -1.2].map((px, i) => (
                <mesh
                  key={px}
                  position={[px, 0, 0.072]}
                  rotation={[0, 0, i === 2 ? -0.14 : 0]}
                  castShadow
                  {...makeHandlers('pickups')}
                >
                  <boxGeometry args={[0.14, 0.62, 0.048]} />
                  <meshStandardMaterial
                    color={i === 2 ? '#1e293b' : '#263142'}
                    roughness={0.28}
                    metalness={0.25}
                    {...emissiveFor('pickups')}
                  />
                </mesh>
              ))}
            </>
          ) : (
            <>
              <mesh position={[-0.78, 0.14, 0.076]} castShadow {...makeHandlers('pickups')}>
                <boxGeometry args={[0.19, 0.28, 0.055]} />
                <meshStandardMaterial color="#17191f" roughness={0.35} {...emissiveFor('pickups')} />
              </mesh>
              <mesh position={[-0.98, -0.14, 0.076]} castShadow {...makeHandlers('pickups')}>
                <boxGeometry args={[0.19, 0.28, 0.055]} />
                <meshStandardMaterial color="#17191f" roughness={0.35} {...emissiveFor('pickups')} />
              </mesh>
            </>
          )}
        </group>
      )}

      {/* CONTROLS (Volume / Tone knobs) */}
      {(isElectric || isBass) && (
        <group ref={setRef('controls')}>
          {[-1.12, -1.36, -1.6].slice(0, isBass ? 2 : 3).map((cx, i) => (
            <mesh
              key={cx}
              position={[cx, -0.46 - i * 0.04, 0.082]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
              {...makeHandlers('controls')}
            >
              <cylinderGeometry args={[0.068, 0.075, 0.075, 24]} />
              <meshStandardMaterial
                color={isBass ? '#cbd5e1' : '#f8fafc'}
                roughness={0.25}
                metalness={isBass ? 0.85 : 0.15}
                {...emissiveFor('controls')}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* BRIDGE & SADDLE */}
      <group ref={setRef('bridge')}>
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
            roughness={isHollow ? 0.5 : 0.22}
            metalness={isHollow ? 0.05 : 0.88}
            {...emissiveFor('bridge')}
          />
        </mesh>
        <mesh position={[BRIDGE_X, 0, 0.082]} {...makeHandlers('bridge')}>
          <boxGeometry args={[0.032, instrument.bridgeWidth * 0.96, 0.035]} />
          <meshStandardMaterial
            color={isHollow ? '#f5efe2' : '#e2e8f0'}
            roughness={0.25}
            metalness={isHollow ? 0.05 : 0.9}
            {...emissiveFor('bridge')}
          />
        </mesh>
      </group>

      {/* NECK */}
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
            roughness={0.42}
            metalness={0.04}
            {...emissiveFor('neck')}
          />
        </mesh>
      </group>

      {/* FRETBOARD */}
      <group ref={setRef('fretboard')}>
        <mesh geometry={fretboardGeometry} castShadow receiveShadow {...makeHandlers('fretboard')}>
          <meshStandardMaterial
            color={instrument.materials.fretboard}
            roughness={0.55}
            metalness={0.05}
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
                  <meshStandardMaterial color={instrument.materials.inlay} roughness={0.3} />
                </mesh>
                <mesh position={[0, -0.085, 0]}>
                  <circleGeometry args={[0.024, 16]} />
                  <meshStandardMaterial color={instrument.materials.inlay} roughness={0.3} />
                </mesh>
              </group>
            );
          }
          return (
            <mesh key={f} position={[cx, 0, FRETBOARD_Z + 0.004]}>
              <circleGeometry args={[0.026, 16]} />
              <meshStandardMaterial color={instrument.materials.inlay} roughness={0.3} />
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
              metalness={0.92}
              roughness={0.22}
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
            roughness={0.28}
            metalness={0.05}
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
            roughness={0.36}
            metalness={0.06}
            {...emissiveFor('headstock')}
          />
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
                metalness={0.9}
                roughness={0.2}
                {...emissiveFor(isHollow ? 'tuners' : 'headstock')}
              />
            </mesh>
            {/* Peg button */}
            <mesh position={[0, tp.side * 0.11, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <boxGeometry args={[isBass ? 0.11 : 0.075, 0.095, 0.03]} />
              <meshStandardMaterial
                color={instrument.materials.hardware}
                metalness={0.85}
                roughness={0.24}
                {...emissiveFor(isHollow ? 'tuners' : 'headstock')}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

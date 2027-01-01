import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { InstrumentDefinition } from '../instruments/types';
import { audioEngine } from '../audio/audioEngine';
import { useStudioStore, type ActiveMarker } from '../store/useStudioStore';
import {
  BRIDGE_X,
  FRETBOARD_Z,
  STRINGS_Z,
  getFretCenterX,
  getFretX,
  getNutX,
  getStringY,
} from './geometryUtils';
import { formatNoteName } from '../theory/notes';

interface StringsLayerProps {
  instrument: InstrumentDefinition;
  markers: ActiveMarker[];
  explodeAmount: number;
  interactive: boolean;
  onNotePlay?: (stringIndex: number, fret: number) => void;
}

export function StringsLayer({
  instrument,
  markers,
  explodeAmount,
  interactive,
  onNotePlay,
}: StringsLayerProps) {
  const notation = useStudioStore((s) => s.notation);
  const stringMeshRefs = useRef<Array<THREE.Mesh | null>>([]);
  const vibAmpRef = useRef<number[]>([]);
  const vibPhaseRef = useRef<number[]>([]);
  const isPointerDown = useRef(false);

  const nutX = getNutX(instrument);
  const length = nutX - BRIDGE_X;

  useEffect(() => {
    vibAmpRef.current = instrument.strings.map(() => 0);
    vibPhaseRef.current = instrument.strings.map(() => 0);
  }, [instrument]);

  useEffect(() => {
    const onUp = () => {
      isPointerDown.current = false;
    };
    window.addEventListener('pointerup', onUp);
    return () => window.removeEventListener('pointerup', onUp);
  }, []);

  useEffect(() => {
    return audioEngine.subscribePluck((instId, stringIndex) => {
      if (instId !== instrument.id) return;
      vibAmpRef.current[stringIndex] = 0.042;
      vibPhaseRef.current[stringIndex] = 0;
    });
  }, [instrument.id]);

  const stringData = useMemo(() => {
    return instrument.strings.map((s) => {
      const yBridge = getStringY(instrument, s.index, BRIDGE_X);
      const yNut = getStringY(instrument, s.index, nutX);
      const midY = (yBridge + yNut) * 0.5;
      const angle = Math.atan2(yNut - yBridge, length);
      const segLength = Math.hypot(length, yNut - yBridge);
      return {
        ...s,
        midX: (BRIDGE_X + nutX) * 0.5,
        midY,
        angle,
        segLength,
      };
    });
  }, [instrument, nutX, length]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    stringData.forEach((s, idx) => {
      const mesh = stringMeshRefs.current[idx];
      if (!mesh) return;
      let amp = vibAmpRef.current[idx] ?? 0;
      if (amp > 0.0006) {
        const phase = (vibPhaseRef.current[idx] ?? 0) + dt * (58 + idx * 9);
        vibPhaseRef.current[idx] = phase;
        amp *= Math.pow(0.08, dt);
        vibAmpRef.current[idx] = amp;
        mesh.position.y = s.midY + Math.sin(phase) * amp;
        mesh.position.z = STRINGS_Z + explodeAmount * 0.92 + Math.cos(phase * 1.15) * amp * 0.35;
      } else {
        vibAmpRef.current[idx] = 0;
        mesh.position.y = s.midY;
        mesh.position.z = STRINGS_Z + explodeAmount * 0.92;
      }
    });
  });

  const handleStringInteract = (stringIndex: number, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const clickX = e.point.x;
    let fret = 0;
    if (clickX < nutX) {
      for (let f = 1; f <= instrument.fretCount; f++) {
        const fx = getFretX(instrument, f);
        if (clickX >= fx) {
          fret = f;
          break;
        }
      }
    }
    audioEngine.playNote(instrument, stringIndex, fret, 0.85);
    onNotePlay?.(stringIndex, fret);
  };

  return (
    <group name="strings-and-markers">
      {stringData.map((s) => {
        const isNylon = instrument.id === 'classical' && !s.wound;
        const stringColor = isNylon
          ? '#f0ece1'
          : s.wound
            ? instrument.id === 'acoustic'
              ? '#c9a675'
              : '#cbd5e1'
            : '#e2e8f0';
        return (
          <mesh
            key={s.index}
            ref={(el) => {
              stringMeshRefs.current[s.index] = el;
            }}
            position={[s.midX, s.midY, STRINGS_Z + explodeAmount * 0.92]}
            rotation={[0, 0, s.angle + Math.PI / 2]}
            castShadow
            onPointerDown={(e) => {
              if (!interactive) return;
              isPointerDown.current = true;
              handleStringInteract(s.index, e);
            }}
            onPointerEnter={(e) => {
              if (!interactive || !isPointerDown.current) return;
              handleStringInteract(s.index, e);
            }}
          >
            <cylinderGeometry args={[s.gauge, s.gauge, s.segLength, 10]} />
            <meshStandardMaterial
              color={stringColor}
              metalness={isNylon ? 0.08 : 0.88}
              roughness={isNylon ? 0.38 : 0.24}
            />
          </mesh>
        );
      })}

      {/* Transparent hitbox per fret/string so clicking frets feels generous */}
      {interactive &&
        instrument.strings.map((s) => (
          <mesh
            key={`hit-${s.index}`}
            position={[(BRIDGE_X + nutX) * 0.5, getStringY(instrument, s.index, (BRIDGE_X + nutX) * 0.5), STRINGS_Z + explodeAmount * 0.92]}
            onPointerDown={(e) => {
              isPointerDown.current = true;
              handleStringInteract(s.index, e);
            }}
            onPointerEnter={(e) => {
              if (!isPointerDown.current) return;
              handleStringInteract(s.index, e);
            }}
          >
            <boxGeometry args={[length, 0.075, 0.08]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        ))}

      {/* Active chord / scale / quiz markers */}
      {markers.map((marker, idx) => {
        const str = instrument.strings[marker.stringIndex];
        if (!str || marker.fret < 0) return null;
        const x =
          marker.fret === 0
            ? nutX + 0.06
            : getFretCenterX(instrument, marker.fret);
        const y = getStringY(instrument, marker.stringIndex, x);
        const z = FRETBOARD_Z + 0.075 + explodeAmount * 0.55;
        const midi = str.midi + marker.fret;
        const color = marker.color ?? (marker.isRoot ? '#00e653' : '#00d9ff');
        const label =
          marker.label !== undefined
            ? marker.label
            : formatNoteName(midi, notation, false);

        return (
          <group key={`${marker.stringIndex}-${marker.fret}-${idx}`} position={[x, y, z]}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                audioEngine.playNote(instrument, marker.stringIndex, marker.fret, 0.88);
                onNotePlay?.(marker.stringIndex, marker.fret);
              }}
            >
              <sphereGeometry args={[marker.fret === 0 ? 0.044 : 0.052, 20, 20]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.65}
                roughness={0.25}
                metalness={0.15}
              />
            </mesh>
            {label && (
              <Html
                center
                distanceFactor={5.2}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-950/85 px-1 font-mono text-[10px] font-bold text-white ring-1 ring-white/25">
                  {label}
                </span>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

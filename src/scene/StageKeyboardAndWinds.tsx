import { useMemo, useRef, useState } from 'react';
import { type ThreeEvent } from '@react-three/fiber';
import type { InstrumentDefinition } from '../instruments/types';
import { audioEngine } from '../audio/audioEngine';
import { midiToFrequency } from '../theory/notes';
import { FresnelRimMaterial } from './FresnelRimMaterial';

interface StageInstrumentProps {
  instrument: InstrumentDefinition;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  onSelectPart: (partId: string) => void;
  onHoverPart: (partId: string | null) => void;
  onNotePlay: (stringIndex: number, fret: number) => void;
}

const WHITE_OFFSETS = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24]; // C3..C5 (15 white keys)
const BLACK_KEYS: Array<{ posAfterWhite: number; midiOffset: number }> = [
  { posAfterWhite: 0, midiOffset: 1 },
  { posAfterWhite: 1, midiOffset: 3 },
  { posAfterWhite: 3, midiOffset: 6 },
  { posAfterWhite: 4, midiOffset: 8 },
  { posAfterWhite: 5, midiOffset: 10 },
  { posAfterWhite: 7, midiOffset: 13 },
  { posAfterWhite: 8, midiOffset: 15 },
  { posAfterWhite: 10, midiOffset: 18 },
  { posAfterWhite: 11, midiOffset: 20 },
  { posAfterWhite: 12, midiOffset: 22 },
];

export function StagePiano({ instrument, onSelectPart, onNotePlay }: StageInstrumentProps) {
  const [activeMidi, setActiveMidi] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const keyW = 0.34;
  const totalW = WHITE_OFFSETS.length * keyW;
  const startX = -totalW * 0.5 + keyW * 0.5;

  const triggerKey = (midi: number, idx: number) => {
    audioEngine.playFrequency(instrument, midiToFrequency(midi), 2.4, 0.85);
    setActiveMidi(midi);
    onNotePlay(0, Math.max(0, midi - 48));
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setActiveMidi(null), 220);
    void idx;
  };

  return (
    <group name="stage-piano" position={[0.1, -0.15, 0.25]} rotation={[0.42, 0, 0]}>
      {/* Main glossy ebony cabinet */}
      <mesh position={[0, 0.22, -0.52]} castShadow receiveShadow onClick={() => onSelectPart('body')}>
        <boxGeometry args={[totalW + 0.52, 0.85, 1.45]} />
        <meshPhysicalMaterial
          color="#13161f"
          roughness={0.38}
          metalness={0.14}
          clearcoat={0.42}
          clearcoatRoughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.22, -0.52]} raycast={() => null}>
        <boxGeometry args={[totalW + 0.52, 0.85, 1.45]} />
        <FresnelRimMaterial color="#93c5fd" power={3.2} intensity={0.42} />
      </mesh>

      {/* Mahogany cheek blocks */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (totalW * 0.5 + 0.14), 0.12, 0.35]} castShadow>
          <boxGeometry args={[0.24, 0.52, 1.48]} />
          <meshPhysicalMaterial color="#5c2814" roughness={0.26} clearcoat={0.75} />
        </mesh>
      ))}

      {/* Subtle gold trim bar above keys */}
      <mesh position={[0, 0.3, 0.19]}>
        <boxGeometry args={[totalW + 0.04, 0.035, 0.04]} />
        <meshStandardMaterial color="#d8b26e" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Music rest */}
      <mesh position={[0, 0.96, -0.35]} rotation={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[3.4, 0.72, 0.05]} />
        <meshStandardMaterial color="#151821" roughness={0.42} metalness={0.15} />
      </mesh>

      {/* 15 White Keys (C3–C5) */}
      {WHITE_OFFSETS.map((off, idx) => {
        const midi = 48 + off;
        const pressed = activeMidi === midi;
        return (
          <mesh
            key={midi}
            position={[startX + idx * keyW, pressed ? -0.055 : 0, 0.52]}
            rotation={[pressed ? 0.08 : 0, 0, 0]}
            castShadow
            receiveShadow
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              triggerKey(midi, idx);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <boxGeometry args={[keyW - 0.025, 0.16, 1.32]} />
            <meshStandardMaterial
              color={pressed ? '#fde68a' : '#f8fafc'}
              emissive={pressed ? '#f59e0b' : '#000000'}
              emissiveIntensity={pressed ? 0.55 : 0}
              roughness={0.22}
              metalness={0.04}
            />
          </mesh>
        );
      })}

      {/* 10 Black Keys */}
      {BLACK_KEYS.map(({ posAfterWhite, midiOffset }, idx) => {
        const midi = 48 + midiOffset;
        const pressed = activeMidi === midi;
        const x = startX + posAfterWhite * keyW + keyW * 0.5;
        return (
          <mesh
            key={midi}
            position={[x, pressed ? 0.075 : 0.115, 0.28]}
            rotation={[pressed ? 0.08 : 0, 0, 0]}
            castShadow
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              triggerKey(midi, idx);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <boxGeometry args={[keyW * 0.62, 0.16, 0.86]} />
            <meshStandardMaterial
              color={pressed ? '#f59e0b' : '#14171f'}
              emissive={pressed ? '#d97706' : '#000000'}
              emissiveIntensity={pressed ? 0.8 : 0}
              roughness={0.26}
              metalness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function StageNey({ instrument, onSelectPart, onNotePlay }: StageInstrumentProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const nodes = useMemo(() => [-2.2, -1.65, -1.05, -0.45, 0.15, 0.72, 1.32, 1.9, 2.38], []);
  const holes = useMemo(
    () => [
      { idx: 0, x: -1.35, midi: 62, label: 'Re' },
      { idx: 1, x: -0.92, midi: 64, label: 'Mi' },
      { idx: 2, x: -0.5, midi: 66, label: 'Fa#' },
      { idx: 3, x: -0.05, midi: 67, label: 'Sol' },
      { idx: 4, x: 0.42, midi: 69, label: 'La' },
      { idx: 5, x: 0.88, midi: 71, label: 'Si' },
      { idx: 6, x: 1.48, midi: 73, label: 'Do#' },
    ],
    [],
  );

  const playHole = (idx: number, midi: number) => {
    audioEngine.playFrequency(instrument, midiToFrequency(midi), 1.9, 0.88);
    setActiveIdx(idx);
    onNotePlay(idx, 0);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setActiveIdx(null), 500);
  };

  return (
    <group name="stage-ney" position={[0.25, 0.05, 0.1]} rotation={[0, 0, 0.08]}>
      {/* Main 9-node golden bamboo reed */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow onClick={() => onSelectPart('body')}>
        <cylinderGeometry args={[0.14, 0.16, 5.2, 28]} />
        <meshPhysicalMaterial
          color="#cfa15b"
          roughness={0.34}
          metalness={0.04}
          clearcoat={0.45}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}>
        <cylinderGeometry args={[0.14, 0.16, 5.2, 28]} />
        <FresnelRimMaterial color="#fde68a" power={2.8} intensity={0.55} />
      </mesh>

      {/* Raised bamboo node rings */}
      {nodes.map((x, i) => (
        <mesh key={i} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.156, 0.018, 12, 24]} />
          <meshStandardMaterial color="#8f5d24" roughness={0.52} />
        </mesh>
      ))}

      {/* Horn/ivory mouthpiece (başpare) on right end */}
      <mesh
        position={[2.76, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('mouthpiece');
        }}
      >
        <cylinderGeometry args={[0.2, 0.14, 0.42, 24]} />
        <meshPhysicalMaterial color="#f5ebd8" roughness={0.22} clearcoat={0.85} />
      </mesh>

      {/* Brass ferrule ring */}
      <mesh position={[2.55, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.148, 0.016, 12, 24]} />
        <meshStandardMaterial color="#d8b26e" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* 7 Interactive finger holes */}
      {holes.map((h) => {
        const active = activeIdx === h.idx;
        return (
          <group
            key={h.idx}
            position={[h.x, 0.02, 0.15]}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              playHole(h.idx, h.midi);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh>
              <circleGeometry args={[0.072, 20]} />
              <meshStandardMaterial
                color={active ? '#fde047' : '#231407'}
                emissive={active ? '#f59e0b' : '#92400e'}
                emissiveIntensity={active ? 2.8 : 0.45}
                toneMapped={!active}
              />
            </mesh>
            <mesh rotation={[0, 0, 0]}>
              <ringGeometry args={[0.068, 0.088, 20]} />
              <meshStandardMaterial color="#fbbf24" roughness={0.35} metalness={0.4} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function StageClarinet({ instrument, onSelectPart, onNotePlay }: StageInstrumentProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const keys = useMemo(
    () => [
      { idx: 0, x: -1.35, midi: 60 },
      { idx: 1, x: -0.92, midi: 62 },
      { idx: 2, x: -0.5, midi: 64 },
      { idx: 3, x: -0.06, midi: 65 },
      { idx: 4, x: 0.36, midi: 67 },
      { idx: 5, x: 0.78, midi: 69 },
      { idx: 6, x: 1.2, midi: 71 },
      { idx: 7, x: 1.62, midi: 72 },
    ],
    [],
  );

  const playKey = (idx: number, midi: number) => {
    audioEngine.playFrequency(instrument, midiToFrequency(midi), 1.4, 0.85);
    setActiveIdx(idx);
    onNotePlay(idx, 0);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setActiveIdx(null), 380);
  };

  return (
    <group name="stage-clarinet" position={[0.2, 0.05, 0.1]} rotation={[0, 0, 0.06]}>
      {/* Main ebony grenadilla body */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow onClick={() => onSelectPart('body')}>
        <cylinderGeometry args={[0.13, 0.15, 4.4, 28]} />
        <meshPhysicalMaterial
          color="#161820"
          roughness={0.22}
          metalness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}>
        <cylinderGeometry args={[0.13, 0.15, 4.4, 28]} />
        <FresnelRimMaterial color="#bae6fd" power={2.8} intensity={0.62} />
      </mesh>

      {/* Flared bell on left end */}
      <mesh
        position={[-2.42, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('bell');
        }}
      >
        <cylinderGeometry args={[0.42, 0.15, 0.65, 28]} />
        <meshPhysicalMaterial color="#14161d" roughness={0.2} clearcoat={0.9} />
      </mesh>

      {/* Silver bell & joint ferrules */}
      {[-2.74, -2.09, -0.28, 1.88, 2.2].map((rx, i) => (
        <mesh key={i} position={[rx, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[i === 0 ? 0.42 : 0.152, 0.018, 12, 24]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.94} roughness={0.18} />
        </mesh>
      ))}

      {/* Tapered mouthpiece & silver ligature on right */}
      <mesh position={[2.46, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.075, 0.125, 0.56, 20]} />
        <meshPhysicalMaterial color="#111318" roughness={0.22} clearcoat={0.8} />
      </mesh>

      {/* Longitudinal silver key rod */}
      <mesh position={[0.15, 0.12, 0.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 3.3, 12]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.16} />
      </mesh>

      {/* 8 Interactive silver keys */}
      {keys.map((k) => {
        const active = activeIdx === k.idx;
        return (
          <mesh
            key={k.idx}
            position={[k.x, 0.02, 0.165]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              playKey(k.idx, k.midi);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <cylinderGeometry args={[0.078, 0.078, 0.035, 20]} />
            <meshStandardMaterial
              color={active ? '#38bdf8' : '#e2e8f0'}
              emissive={active ? '#38bdf8' : '#000000'}
              emissiveIntensity={active ? 2.9 : 0}
              toneMapped={!active}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        );
      })}
    </group>
  );
}

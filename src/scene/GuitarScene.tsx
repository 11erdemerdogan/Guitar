import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { getInstrument } from '../instruments/registry';
import { useStudioStore, type ActiveMarker } from '../store/useStudioStore';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { ProceduralGuitar } from './ProceduralGuitar';
import { StringsLayer } from './StringsLayer';

const DEFAULT_TARGET: [number, number, number] = [-0.25, 0.05, 0];
const DEFAULT_CAMERA: [number, number, number] = [-0.25, 0.25, 9.2];

interface CameraRigProps {
  target: [number, number, number] | null;
  position: [number, number, number] | null;
  resetNonce: number;
}

function CameraRig({ target, position, resetNonce }: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const goalPos = useRef<THREE.Vector3 | null>(null);
  const goalTarget = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (target && position) {
      goalTarget.current = new THREE.Vector3(...target);
      goalPos.current = new THREE.Vector3(...position);
    }
  }, [target, position]);

  useEffect(() => {
    if (resetNonce > 0) {
      goalTarget.current = new THREE.Vector3(...DEFAULT_TARGET);
      goalPos.current = new THREE.Vector3(...DEFAULT_CAMERA);
    }
  }, [resetNonce]);

  useFrame((_, delta) => {
    if (!goalPos.current || !goalTarget.current || !controlsRef.current) return;
    const t = 1 - Math.exp(-delta * 5);
    camera.position.lerp(goalPos.current, t);
    controlsRef.current.target.lerp(goalTarget.current, t);
    controlsRef.current.update();
    if (camera.position.distanceTo(goalPos.current) < 0.03) {
      goalPos.current = null;
      goalTarget.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_TARGET}
      enableDamping
      dampingFactor={0.07}
      minDistance={1.9}
      maxDistance={14}
      onStart={() => {
        goalPos.current = null;
        goalTarget.current = null;
      }}
    />
  );
}

interface GuitarSceneProps {
  quizHighlightPartId?: string | null;
  onAnatomyPartClick?: (partId: string) => void;
}

export function GuitarScene({ quizHighlightPartId, onAnatomyPartClick }: GuitarSceneProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const mode = useStudioStore((s) => s.mode);
  const explodeAmount = useStudioStore((s) => s.explodeAmount);
  const selectedPartId = useStudioStore((s) => s.selectedPartId);
  const hoveredPartId = useStudioStore((s) => s.hoveredPartId);
  const cameraResetNonce = useStudioStore((s) => s.cameraResetNonce);
  const activeChordId = useStudioStore((s) => s.activeChordId);
  const activeScale = useStudioStore((s) => s.activeScale);
  const highlightMarkers = useStudioStore((s) => s.highlightMarkers);

  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const setHoveredPartId = useStudioStore((s) => s.setHoveredPartId);
  const setLastPlayedNote = useStudioStore((s) => s.setLastPlayedNote);

  const instrument = useMemo(() => getInstrument(instrumentId), [instrumentId]);

  const selectedPart = useMemo(
    () => instrument.parts.find((p) => p.id === selectedPartId) ?? null,
    [instrument, selectedPartId],
  );

  const computedMarkers = useMemo<ActiveMarker[]>(() => {
    if (mode === 'quiz') {
      return highlightMarkers;
    }
    if (mode === 'explore') {
      return [];
    }
    if (activeScale) {
      return getScalePositions(instrument, activeScale.rootPc, activeScale.scaleId, 12).map(
        (p) => ({
          stringIndex: p.stringIndex,
          fret: p.fret,
          isRoot: p.isRoot,
          color: p.isRoot ? '#d4a359' : '#38bdf8',
        }),
      );
    }
    if (activeChordId) {
      const chord = CHORDS.find((c) => c.id === activeChordId);
      if (chord) {
        const frets = getChordFretsForStringCount(chord, instrument.strings.length);
        return frets
          .map((fret, stringIndex) => {
            if (fret < 0) return null;
            const finger =
              instrument.strings.length === 4
                ? undefined
                : chord.fingers[stringIndex];
            return {
              stringIndex,
              fret,
              isRoot: fret === 0 ? false : finger === 1,
              color: fret === 0 ? '#10b981' : '#d4a359',
              label: fret === 0 ? '0' : finger ? String(finger) : '',
            } as ActiveMarker;
          })
          .filter((x): x is ActiveMarker => x !== null);
      }
    }
    return highlightMarkers;
  }, [mode, instrument, activeChordId, activeScale, highlightMarkers]);

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: DEFAULT_CAMERA, fov: 42, near: 0.1, far: 100 }}
        onPointerMissed={() => {
          if (mode === 'explore') setSelectedPartId(null);
        }}
      >
        <color attach="background" args={['#0b0d12']} />
        <fog attach="fog" args={['#0b0d12', 12, 24]} />

        {/* Studio 3-point lighting */}
        <ambientLight intensity={0.42} />
        <directionalLight
          position={[5, 6, 7]}
          intensity={1.55}
          color="#fff4e0"
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-6, -3, 4]} intensity={0.55} color="#a7d2ff" />
        <pointLight position={[1, 2.5, 4.5]} intensity={1.1} color="#ffd9a0" />

        <Environment preset="studio" environmentIntensity={0.48} />

        <group position={[0, -0.05, 0]}>
          <ProceduralGuitar
            instrument={instrument}
            explodeAmount={explodeAmount}
            selectedPartId={mode === 'quiz' ? null : selectedPartId}
            hoveredPartId={hoveredPartId}
            highlightPartId={quizHighlightPartId}
            onSelectPart={(partId) => {
              if (onAnatomyPartClick) {
                onAnatomyPartClick(partId);
                return;
              }
              setSelectedPartId(partId);
            }}
            onHoverPart={setHoveredPartId}
          />
          <StringsLayer
            instrument={instrument}
            markers={computedMarkers}
            explodeAmount={explodeAmount}
            interactive={mode !== 'explore'}
            onNotePlay={(stringIndex, fret) => {
              const str = instrument.strings[stringIndex];
              if (str) {
                setLastPlayedNote({ stringIndex, fret, midi: str.midi + fret });
              }
            }}
          />
        </group>

        <ContactShadows
          position={[0.6, -1.35, 0]}
          opacity={0.45}
          scale={12}
          blur={2.4}
          far={4}
        />

        <CameraRig
          target={mode === 'explore' && selectedPart ? selectedPart.cameraTarget : null}
          position={mode === 'explore' && selectedPart ? selectedPart.cameraPosition : null}
          resetNonce={cameraResetNonce}
        />
      </Canvas>
    </div>
  );
}

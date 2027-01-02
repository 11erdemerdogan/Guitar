import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  MeshReflectorMaterial,
  OrbitControls,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { getInstrument } from '../instruments/registry';
import { useStudioStore, type ActiveMarker } from '../store/useStudioStore';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { ProceduralGuitar } from './ProceduralGuitar';
import { ProceduralLute } from './ProceduralLute';
import { ProceduralSaz } from './ProceduralSaz';
import { StageClarinet, StageNey, StagePiano } from './StageKeyboardAndWinds';
import { StringsLayer } from './StringsLayer';
import { StageCaustics } from './StageCaustics';
import { VolumetricHaze } from './VolumetricHaze';
import { StageParticles } from './StageParticles';
import { StageProps } from './StageProps';
import { audioEngine } from '../audio/audioEngine';
import { EffectComposer, Bloom, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';

const DEFAULT_TARGET: [number, number, number] = [-0.25, 0.05, 0];
const DEFAULT_CAMERA: [number, number, number] = [-0.25, 0.25, 9.2];
const MOBILE_TARGET: [number, number, number] = [0.8, -1.85, 0];
const MOBILE_CAMERA: [number, number, number] = [0.8, -0.35, 23.5];

interface CameraRigProps {
  target: [number, number, number] | null;
  position: [number, number, number] | null;
  resetNonce: number;
}

function CameraRig({ target, position, resetNonce }: CameraRigProps) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const goalPos = useRef<THREE.Vector3 | null>(null);
  const goalTarget = useRef<THREE.Vector3 | null>(null);
  const initPortraitRef = useRef<boolean | null>(null);

  const isPortrait = size.width < size.height;

  // Frame the guitar cleanly in the upper half on portrait mobile load / orientation change
  useEffect(() => {
    if (initPortraitRef.current === isPortrait) return;
    initPortraitRef.current = isPortrait;
    const t = isPortrait ? MOBILE_TARGET : DEFAULT_TARGET;
    const p = isPortrait ? MOBILE_CAMERA : DEFAULT_CAMERA;
    camera.position.set(...p);
    if (controlsRef.current) {
      controlsRef.current.target.set(...t);
      controlsRef.current.update();
    }
  }, [isPortrait, camera]);

  useEffect(() => {
    if (target && position) {
      goalTarget.current = new THREE.Vector3(...target);
      goalPos.current = new THREE.Vector3(...position);
    }
  }, [target, position]);

  useEffect(() => {
    if (resetNonce > 0) {
      goalTarget.current = new THREE.Vector3(...(isPortrait ? MOBILE_TARGET : DEFAULT_TARGET));
      goalPos.current = new THREE.Vector3(...(isPortrait ? MOBILE_CAMERA : DEFAULT_CAMERA));
    }
  }, [resetNonce, isPortrait]);

  useFrame((_, rawDelta) => {
    if (!goalPos.current || !goalTarget.current || !controlsRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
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
      target={isPortrait ? MOBILE_TARGET : DEFAULT_TARGET}
      enableDamping
      dampingFactor={0.07}
      minDistance={1.9}
      maxDistance={28}
      onStart={() => {
        goalPos.current = null;
        goalTarget.current = null;
      }}
    />
  );
}

function StageSpotlight({ isLight }: { isLight: boolean }) {
  const target = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.2, -0.05, 0);
    return obj;
  }, []);

  return (
    <>
      <primitive object={target} />
      <spotLight
        position={[-6.2, 6.4, 5.4]}
        target={target}
        intensity={isLight ? 42 : 50}
        color={isLight ? '#f4fff8' : '#d6ffe6'}
        angle={0.46}
        penumbra={0.86}
        distance={26}
        decay={1.45}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.025}
        shadow-radius={5.5}
      />
    </>
  );
}

interface GuitarSceneProps {
  quizHighlightPartId?: string | null;
  onAnatomyPartClick?: (partId: string) => void;
}

export function GuitarScene({ quizHighlightPartId, onAnatomyPartClick }: GuitarSceneProps) {
  const theme = useStudioStore((s) => s.theme);
  const isLight = theme === 'light';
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

  useEffect(() => {
    audioEngine.preloadInstrument(instrument);
  }, [instrument]);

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
          color: p.isRoot ? '#00e653' : '#00d9ff',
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
              color: fret === 0 ? '#ff2a3c' : '#00e653',
              label: fret === 0 ? '0' : finger ? String(finger) : '',
            } as ActiveMarker;
          })
          .filter((x): x is ActiveMarker => x !== null);
      }
    }
    return highlightMarkers;
  }, [mode, instrument, activeChordId, activeScale, highlightMarkers]);

  const bgHex = isLight ? '#e8f0eb' : '#050a08';
  const floorHex = isLight ? '#d8e3dc' : '#030604';

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isLight ? 0.96 : 0.88,
        }}
        camera={{ position: DEFAULT_CAMERA, fov: 42, near: 0.1, far: 100 }}
        onPointerMissed={() => {
          if (mode === 'explore') setSelectedPartId(null);
        }}
      >
        <color attach="background" args={[bgHex]} />
        <fogExp2 attach="fog" args={[bgHex, isLight ? 0.014 : 0.036]} />

        {/* Logo-matched studio lighting: neon mint key, electric cyan fill, subtle retro-red rim */}
        <ambientLight intensity={isLight ? 0.58 : 0.24} />
        <StageSpotlight isLight={isLight} />
        <VolumetricHaze lightMode={isLight} />
        <StageParticles lightMode={isLight} />
        <directionalLight
          position={[6, -1.5, 4.5]}
          intensity={isLight ? 0.55 : 0.58}
          color={isLight ? '#bae6fd' : '#00d9ff'}
        />
        <pointLight
          position={[-2.6, 1.8, -2.8]}
          intensity={isLight ? 0.25 : 0.95}
          color="#ff2a3c"
          distance={14}
        />
        <pointLight
          position={[-1.8, 1.4, 3.8]}
          intensity={isLight ? 0.4 : 0.52}
          color={isLight ? '#dcfce7' : '#86f5b0'}
        />

        <Environment preset="studio" environmentIntensity={isLight ? 0.62 : 0.36} />

        <group position={[0, -0.05, 0]}>
          {instrument.bodyStyle === 'piano' ? (
            <StagePiano
              instrument={instrument}
              selectedPartId={mode === 'quiz' ? null : selectedPartId}
              hoveredPartId={hoveredPartId}
              onSelectPart={(partId) => {
                if (onAnatomyPartClick) {
                  onAnatomyPartClick(partId);
                  return;
                }
                setSelectedPartId(partId);
              }}
              onHoverPart={setHoveredPartId}
              onNotePlay={(stringIndex, fret) => {
                setLastPlayedNote({ stringIndex, fret, midi: 48 + fret });
              }}
            />
          ) : instrument.bodyStyle === 'ney' ? (
            <StageNey
              instrument={instrument}
              selectedPartId={mode === 'quiz' ? null : selectedPartId}
              hoveredPartId={hoveredPartId}
              onSelectPart={(partId) => {
                if (onAnatomyPartClick) {
                  onAnatomyPartClick(partId);
                  return;
                }
                setSelectedPartId(partId);
              }}
              onHoverPart={setHoveredPartId}
              onNotePlay={(stringIndex, fret) => {
                const str = instrument.strings[stringIndex];
                if (str) setLastPlayedNote({ stringIndex, fret, midi: str.midi });
              }}
            />
          ) : instrument.bodyStyle === 'clarinet' ? (
            <StageClarinet
              instrument={instrument}
              selectedPartId={mode === 'quiz' ? null : selectedPartId}
              hoveredPartId={hoveredPartId}
              onSelectPart={(partId) => {
                if (onAnatomyPartClick) {
                  onAnatomyPartClick(partId);
                  return;
                }
                setSelectedPartId(partId);
              }}
              onHoverPart={setHoveredPartId}
              onNotePlay={(stringIndex, fret) => {
                const str = instrument.strings[stringIndex];
                if (str) setLastPlayedNote({ stringIndex, fret, midi: str.midi });
              }}
            />
          ) : (
            <>
              {instrument.bodyStyle === 'saz' ? (
                <ProceduralSaz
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
              ) : instrument.bodyStyle === 'oud' ? (
                <ProceduralLute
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
              ) : (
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
              )}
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
            </>
          )}
        </group>

        {/* Glossy stage floor with real-time planar reflections */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]} receiveShadow>
          <planeGeometry args={[42, 42]} />
          <MeshReflectorMaterial
            resolution={256}
            blur={[0, 0]}
            mixBlur={0}
            mixStrength={isLight ? 0.55 : 0.72}
            mirror={isLight ? 0.32 : 0.42}
            roughness={isLight ? 0.58 : 0.52}
            metalness={isLight ? 0.14 : 0.22}
            color={floorHex}
            depthScale={0.9}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.35}
          />
        </mesh>

        {/* Vintage tube amp & effects pedalboard for guitars and lutes */}
        {instrument.family === 'string' && <StageProps />}

        {/* Animated neon green/cyan/red light caustics shimmering beneath the instrument */}
        {!isLight && <StageCaustics />}

        {/* Smooth ambient occlusion contact shadow beneath the guitar (baked once for speed) */}
        <ContactShadows
          position={[0.35, -1.29, 0]}
          frames={1}
          opacity={isLight ? 0.38 : 0.62}
          scale={14}
          blur={2.8}
          far={4.2}
          color={isLight ? '#1e3028' : '#020503'}
        />

        <CameraRig
          target={mode === 'explore' && selectedPart ? selectedPart.cameraTarget : null}
          position={mode === 'explore' && selectedPart ? selectedPart.cameraPosition : null}
          resetNonce={cameraResetNonce}
        />

        {/* Selective post-processing bloom + cinematic ACES Filmic tone mapping */}
        <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType}>
          <Bloom mipmapBlur levels={3} luminanceThreshold={2.2} intensity={0.38} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

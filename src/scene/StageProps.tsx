import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const PEDALS = [
  { name: 'overdrive', x: -0.58, body: '#0d3b20', led: '#00f55e', knob: '#d1fae5' },
  { name: 'delay', x: 0, body: '#0b2f45', led: '#00d9ff', knob: '#e0f2fe' },
  { name: 'reverb', x: 0.58, body: '#451219', led: '#ff2a3c', knob: '#ffe4e6' },
];

/**
 * Vintage tube guitar amplifier and compact 3-pedal board placed on the stage
 * behind the guitar with bright emissive pilot light and pedal LEDs.
 */
export function StageProps() {
  const glowTex = useMemo(() => createGlowTexture(), []);
  const pilotRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    return () => {
      glowTex.dispose();
    };
  }, [glowTex]);

  useFrame(({ clock }) => {
    // Subtle warm tube-amp pilot breathing
    if (pilotRef.current) {
      pilotRef.current.emissiveIntensity = 3.2 + Math.sin(clock.elapsedTime * 2.2) * 0.25;
    }
  });

  return (
    <group name="stage-props">
      {/* VINTAGE TUBE AMP (seated slightly behind & above neck joint so pilot light is clearly visible) */}
      <group position={[0.35, -1.3, -3.25]} rotation={[0, -0.08, 0]}>
        {/* Low stage riser plinth */}
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.5, 1.08]} />
          <meshStandardMaterial color="#0e1017" roughness={0.75} metalness={0.18} />
        </mesh>

        {/* Cabinet body */}
        <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.15, 1.9, 0.92]} />
          <meshStandardMaterial color="#15171e" roughness={0.78} metalness={0.08} />
        </mesh>

        {/* Top leather handle */}
        <mesh position={[0, 2.44, 0]} castShadow>
          <boxGeometry args={[0.62, 0.08, 0.14]} />
          <meshStandardMaterial color="#2a211b" roughness={0.6} metalness={0.1} />
        </mesh>

        {/* Front woven speaker grille */}
        <mesh position={[0, 1.22, 0.462]} receiveShadow>
          <planeGeometry args={[1.88, 1.18]} />
          <meshStandardMaterial color="#1f1a16" roughness={0.92} metalness={0.02} />
        </mesh>
        {/* Subtle vintage silver piping trim */}
        <mesh position={[0, 1.83, 0.463]}>
          <boxGeometry args={[1.92, 0.03, 0.02]} />
          <meshStandardMaterial color="#a8a29e" metalness={0.7} roughness={0.35} />
        </mesh>

        {/* Brushed brass control faceplate */}
        <mesh position={[0, 2.06, 0.465]} receiveShadow>
          <boxGeometry args={[1.92, 0.36, 0.02]} />
          <meshStandardMaterial color="#c99b49" metalness={0.78} roughness={0.28} />
        </mesh>

        {/* Amp control knobs */}
        {[-0.68, -0.44, -0.2, 0.04, 0.28, 0.52].map((kx) => (
          <mesh key={kx} position={[kx, 2.06, 0.51]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.062, 0.07, 16]} />
            <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.2} />
          </mesh>
        ))}

        {/* Chrome standby / power toggle switch */}
        <mesh position={[0.72, 2.06, 0.5]} rotation={[Math.PI / 3, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.09, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Ruby-red jewel pilot light (emissive + unmapped for selective bloom) */}
        <mesh position={[0.84, 2.06, 0.49]}>
          <sphereGeometry args={[0.052, 16, 16]} />
          <meshStandardMaterial
            ref={pilotRef}
            color="#ff3b30"
            emissive="#ff2a1f"
            emissiveIntensity={3.8}
            toneMapped={false}
          />
        </mesh>
        <sprite position={[0.84, 2.06, 0.53]} scale={[0.48, 0.48, 1]}>
          <spriteMaterial
            map={glowTex}
            color="#ff3b30"
            transparent
            opacity={0.85}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
        <pointLight
          position={[0.84, 2.06, 0.72]}
          color="#ff3b30"
          intensity={1.35}
          distance={2.8}
          decay={2}
        />

        {/* Corner metal protectors */}
        {[
          [-1.05, 2.38],
          [1.05, 2.38],
          [-1.05, 0.54],
          [1.05, 0.54],
        ].map(([cx, cy], i) => (
          <mesh key={i} position={[cx, cy, 0.44]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.28} />
          </mesh>
        ))}
      </group>

      {/* EFFECTS PEDALBOARD */}
      <group position={[1.85, -1.3, -1.7]} rotation={[0, -0.22, 0]}>
        {/* Angled aluminum pedalboard base */}
        <mesh position={[0, 0.06, 0]} rotation={[0.12, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.08, 0.92]} />
          <meshStandardMaterial color="#181c24" metalness={0.62} roughness={0.44} />
        </mesh>

        {PEDALS.map((p) => (
          <group key={p.name} position={[p.x, 0.14, 0.02]} rotation={[0.12, 0, 0]}>
            {/* Pedal enclosure */}
            <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.46, 0.14, 0.68]} />
              <meshStandardMaterial color={p.body} metalness={0.35} roughness={0.38} />
            </mesh>

            {/* Chrome footswitch */}
            <mesh position={[0, 0.16, 0.16]}>
              <cylinderGeometry args={[0.04, 0.048, 0.08, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.94} roughness={0.18} />
            </mesh>

            {/* Mini control knobs */}
            {[-0.12, 0.12].map((kx) => (
              <mesh key={kx} position={[kx, 0.15, -0.18]}>
                <cylinderGeometry args={[0.045, 0.052, 0.07, 16]} />
                <meshStandardMaterial color={p.knob} roughness={0.3} metalness={0.1} />
              </mesh>
            ))}

            {/* Glowing pedal LED (emissive + unmapped for bloom) */}
            <mesh position={[0, 0.15, -0.02]}>
              <sphereGeometry args={[0.03, 12, 12]} />
              <meshStandardMaterial
                color={p.led}
                emissive={p.led}
                emissiveIntensity={3.6}
                toneMapped={false}
              />
            </mesh>
            <sprite position={[0, 0.17, -0.02]} scale={[0.3, 0.3, 1]}>
              <spriteMaterial
                map={glowTex}
                color={p.led}
                transparent
                opacity={0.78}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </sprite>
            <pointLight
              position={[0, 0.24, -0.02]}
              color={p.led}
              intensity={0.55}
              distance={1.4}
              decay={2}
            />
          </group>
        ))}
      </group>
    </group>
  );
}

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.y = 1 near lamp apex, 0 near floor
    float distFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.72, vUv.y);

    // Soft cylindrical edge falloff so cone geometry never shows hard lines
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float edge = pow(abs(dot(N, V)), 2.25);

    // Drifting concert stage haze catching the spotlight beam
    float h1 = fbm(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.5 - uTime * 0.09));
    float h2 = fbm(vec2(vUv.x * 8.0 - uTime * 0.05, vUv.y * 5.0 + uTime * 0.04));
    float haze = 0.62 + 0.58 * (h1 * 0.6 + h2 * 0.4);

    float alpha = distFade * edge * haze * uOpacity;
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`;

interface BeamConeProps {
  from: [number, number, number];
  to: [number, number, number];
  radiusTop: number;
  radiusBottom: number;
  color: string;
  opacity: number;
}

function BeamCone({ from, to, radiusTop, radiusBottom, color, opacity }: BeamConeProps) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const { position, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, -1, 0),
      dir.clone().normalize(),
    );
    return { position: mid, quaternion: quat, length: len };
  }, [from, to]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    }),
    [color, opacity],
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={position} quaternion={quaternion} raycast={() => null}>
      <cylinderGeometry args={[radiusTop, radiusBottom, length, 32, 1, true]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={BEAM_VERT}
        fragmentShader={BEAM_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/**
 * Volumetric stage haze shafts echoing the SYNTARA logo palette:
 * neon green key beam, electric cyan counter-beam, and subtle retro red back accent.
 */
export function VolumetricHaze({ lightMode = false }: { lightMode?: boolean }) {
  const scale = lightMode ? 0.25 : 1;
  return (
    <group>
      {/* Main neon-mint stage spotlight beam from upper-left */}
      <BeamCone
        from={[-6.2, 6.4, 4.4]}
        to={[0.4, -1.25, -0.4]}
        radiusTop={0.28}
        radiusBottom={3.65}
        color="#34f57f"
        opacity={0.145 * scale}
      />
      {/* Electric cyan counter-beam from upper-right */}
      <BeamCone
        from={[6.6, 6.0, -2.5]}
        to={[-0.2, -1.25, 0.2]}
        radiusTop={0.35}
        radiusBottom={3.9}
        color="#00d9ff"
        opacity={0.115 * scale}
      />
      {/* Subtle retro-red glitch accent haze from behind */}
      <BeamCone
        from={[-2.4, 5.2, -5.2]}
        to={[0.8, -1.25, 0.6]}
        radiusTop={0.3}
        radiusBottom={3.2}
        color="#ff2a3c"
        opacity={0.06 * scale}
      />
    </group>
  );
}

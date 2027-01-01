import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  // Lightweight animated caustic interference pattern
  float causticPattern(vec2 p, float t) {
    vec2 i = p;
    float c = 0.0;
    float inten = 0.065;
    for (int n = 0; n < 4; n++) {
      float fn = float(n + 1);
      float time = t * (0.45 - 0.08 * fn);
      i = p + vec2(
        cos(time - i.x * 1.15) + sin(time + i.y * 1.25),
        sin(time - i.y * 1.1) + cos(time + i.x * 1.3)
      );
      float denom = length(vec2(
        p.x / (sin(i.x + time) / inten + 0.0001),
        p.y / (cos(i.y + time) / inten + 0.0001)
      ));
      c += 1.0 / max(denom, 0.35);
    }
    c /= 4.0;
    c = 1.18 - pow(c, 1.32);
    return clamp(pow(abs(c), 6.0), 0.0, 1.0);
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    // Elongate softly along the guitar body + neck silhouette
    vec2 maskCoord = vec2(centered.x * 0.92, centered.y * 1.55);
    float dist = length(maskCoord);
    float falloff = smoothstep(1.0, 0.14, dist);

    vec2 p = centered * 2.4;
    // Subtle RGB chromatic dispersion for realistic refracted stage caustics
    float r = causticPattern(p + vec2(0.035, 0.0), uTime);
    float g = causticPattern(p, uTime + 0.12);
    float b = causticPattern(p - vec2(0.035, 0.02), uTime + 0.24);

    vec3 warmGold = vec3(1.0, 0.78, 0.42);
    vec3 coolHint = vec3(0.42, 0.76, 1.0);
    vec3 col = mix(coolHint, warmGold, 0.72) * vec3(r, g * 0.95 + r * 0.08, b * 0.85);

    float alpha = falloff * (0.28 + 0.55 * max(r, g));
    gl_FragColor = vec4(col * falloff * 0.62, alpha * 0.55);
  }
`;

/** Animated refracted light caustics shimmering on the stage floor beneath the guitar */
export function StageCaustics() {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.35, -1.284, 0.2]} raycast={() => null}>
      <planeGeometry args={[8.5, 5.2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

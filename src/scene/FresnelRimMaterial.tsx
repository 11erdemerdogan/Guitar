import { useMemo } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, uPower);
    float alpha = clamp(fresnel * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`;

interface FresnelRimMaterialProps {
  color?: string;
  power?: number;
  intensity?: number;
}

/**
 * Additive grazing-angle Fresnel rim glow overlay that separates dark guitar
 * silhouettes cleanly from dark concert backgrounds.
 */
export function FresnelRimMaterial({
  color = '#7dd3fc',
  power = 2.8,
  intensity = 0.85,
}: FresnelRimMaterialProps) {
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(color) },
      uPower: { value: power },
      uIntensity: { value: intensity },
    }),
    [color, power, intensity],
  );

  return (
    <shaderMaterial
      vertexShader={VERTEX_SHADER}
      fragmentShader={FRAGMENT_SHADER}
      uniforms={uniforms}
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
      polygonOffset
      polygonOffsetFactor={-1}
      polygonOffsetUnits={-1}
    />
  );
}

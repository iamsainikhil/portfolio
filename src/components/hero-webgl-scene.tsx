"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  float noise(vec3 p) {
    return sin(p.x * 2.1 + uTime * 0.7) * 0.5
         + sin(p.y * 2.7 - uTime * 0.5) * 0.35
         + sin(p.z * 3.1 + uTime * 0.4) * 0.25;
  }

  void main() {
    vec3 pos = position + normal * noise(position * 1.4) * 0.14;
    vLocalPos = position;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uLight;
  uniform vec3 uSage;
  uniform vec3 uGold;
  uniform vec3 uMoss;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float upMix = clamp(vLocalPos.y * 0.45 + 0.5, 0.0, 1.0);

    // Same sage palette as the flat DOM blob on the Notes/Resume
    // heroes, so the WebGL layer reads as tonal depth in the same
    // colours instead of a darker olive/brown rim.
    vec3 color = mix(uLight, uSage, upMix);
    color = mix(color, uMoss, smoothstep(0.65, 1.0, upMix) * 0.35);

    float fresnel = pow(1.0 - abs(dot(normalize(vNormalView), normalize(vViewDir))), 2.2);
    color = mix(color, uGold, fresnel * 0.25);

    gl_FragColor = vec4(color, 0.92);
  }
`;

function Blob({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uLight: { value: new THREE.Color("#b7c8ae") },
          uSage: { value: new THREE.Color("#91a889") },
          uGold: { value: new THREE.Color("#c39a4a") },
          uMoss: { value: new THREE.Color("#526b53") },
        },
        transparent: true,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    material.uniforms.uTime.value += delta;
    const elapsed = state.clock.elapsedTime;
    const targetY = elapsed * 0.08 + state.pointer.x * 0.45;
    const targetX = -state.pointer.y * 0.3;
    mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, targetY, 2.5, delta);
    mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, targetX, 2.5, delta);
    mesh.position.y = Math.sin(elapsed * 0.6) * 0.06;
    void active;
  });

  return (
    <mesh ref={meshRef} material={material} scale={[1.05, 0.92, 1]}>
      <sphereGeometry args={[1.35, 64, 64]} />
    </mesh>
  );
}

export default function HeroWebGLScene({ active }: { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Blob active={active} />
    </Canvas>
  );
}

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import satelliteModel from "../assets/models/Satellite.glb";

// Thin ring geometry marking the satellite's orbital path.
function OrbitPath({ radius, active }) {
  return (
    <mesh rotation-x={Math.PI / 2}>
      <torusGeometry args={[radius, active ? 0.012 : 0.006, 8, 128]} />
      <meshBasicMaterial
        color={active ? "#22d3ee" : "#334155"}
        transparent
        opacity={active ? 0.55 : 0.35}
      />
    </mesh>
  );
}

/**
 * Reusable orbiting satellite.
 * Props:
 *  - data: { id, name, radius, speed, tilt, phase, status, orbit, battery, signal }
 *  - isSelected: bool
 *  - onSelect: () => void
 */
export default function Satellite({ data, isSelected, onSelect }) {
  const { _id, name, radius, speed, tilt, phase, status, orbit, battery, signal } = data;

  const orbitGroupRef = useRef();
  const satRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  const { scene } = useGLTF(satelliteModel);
  // Clone so each satellite instance gets its own Object3D (a single GLTF
  // scene graph can't be mounted in more than one place at once).
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  // NOTE: the raw glb model is huge relative to our scene units.
  // Tweak this single number to resize every satellite consistently.
  const MODEL_SCALE = 0.04;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const angle = t * speed + phase;

    if (satRef.current) {
      satRef.current.position.x = Math.cos(angle) * radius;
      satRef.current.position.z = Math.sin(angle) * radius;
      satRef.current.rotation.y += 0.01;
    }

    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 4) * 0.15;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    // Tilt the whole orbital plane (path + satellite) around the X axis
    // so different satellites can sit on inclined orbits.
    <group ref={orbitGroupRef} rotation={[THREE.MathUtils.degToRad(tilt), 0, 0]}>
      <OrbitPath radius={radius} active={isSelected} />

      <group ref={satRef}>
        {/* Enlarged invisible hit target — easier to click than the tiny model itself */}
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshBasicMaterial visible={false} />
        </mesh>

        <primitive object={clonedScene} scale={MODEL_SCALE} />

        {/* Selection highlight: pulsing wireframe glow */}
        {isSelected && (
          <mesh ref={glowRef}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.55} />
          </mesh>
        )}

        {/* Floating, always camera-facing label */}
        <Html position={[0, 0.2, 0]} center distanceFactor={8} occlude={false}>
          <div
            onClick={() => onSelect?.()}
            className={`cursor-pointer select-none whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm transition-colors ${
              isSelected
                ? "border-[#22d3ee]/70 bg-[#22d3ee]/20 text-[#22d3ee]"
                : hovered
                ? "border-white/40 bg-black/50 text-white"
                : "border-white/10 bg-black/40 text-slate-300"
            }`}
          >
            {name.split(" · ")[0]} · {status}
          </div>
        </Html>

        {/* Info popup card, shown only when selected */}
        {isSelected && (
          <Html position={[0.2, 0.05, 0]} distanceFactor={8} occlude={false}>
            <div className="w-44 rounded-xl border border-[#22d3ee]/40 bg-[#0b1220]/90 p-3 text-[11px] text-slate-200 shadow-[0_0_20px_rgba(34,211,238,0.25)] backdrop-blur-md">
              <p className="mb-1 font-semibold text-white">{name}</p>
              <p className="text-slate-400">Orbit: {orbit}</p>
              <p className="text-slate-400">Battery: {battery}%</p>
              <p className="text-slate-400">Signal: {signal}</p>
              <p className="text-slate-400">Status: {status}</p>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

useGLTF.preload(satelliteModel);
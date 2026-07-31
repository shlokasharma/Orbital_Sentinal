import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, OrbitControls } from "@react-three/drei";

import Earth from "./Earth";
import Clouds from "./Clouds";
import Satellite from "./Satellite";
import { SATELLITES } from "../constants/satellites";

/**
 * Props:
 *  - selectedId: id of the currently selected satellite (or null)
 *  - onSelectSatellite: (id | null) => void
 */
export default function SpaceScene({ selectedId = null, onSelectSatellite }) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45 }}
        // Clicking empty space deselects the current satellite
        onPointerMissed={() => onSelectSatellite?.(null)}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={2.2} color="#fff8e7" />

        {/* Real 3D starfield */}
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={0.5}
        />

        <Suspense fallback={null}>
          <Earth />
          <Clouds />

          {SATELLITES.map((sat) => (
            <Satellite
              key={sat.id}
              data={sat}
              isSelected={selectedId === sat.id}
              onSelect={() => onSelectSatellite?.(sat.id)}
            />
          ))}
        </Suspense>

        {/* Camera controls: drag to rotate, scroll to zoom */}
        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={14}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI - Math.PI / 4}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

import dayMap from "../assets/textures/8k_earth_daymap.jpg";
import nightMap from "../assets/textures/8k_earth_nightmap.jpg";
import normalMap from "../assets/textures/8k_earth_normal_map.png";

export default function Earth() {

  const earthRef = useRef();

  const dayTexture = useLoader(THREE.TextureLoader, dayMap);
  const nightTexture = useLoader(THREE.TextureLoader, nightMap);
  const normalTexture = useLoader(THREE.TextureLoader, normalMap);

  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[2.2, 128, 128]} />

      <meshStandardMaterial
        map={dayTexture}
        emissiveMap={nightTexture}
        emissive={"white"}
        emissiveIntensity={0.35}
        normalMap={normalTexture}
      />
    </mesh>
  );
}
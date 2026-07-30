import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

import cloudMap from "../assets/textures/8k_earth_clouds.jpg";

export default function Clouds() {

  const cloudRef = useRef();

  const texture = useLoader(
    THREE.TextureLoader,
    cloudMap
  );

  useFrame(() => {
    if (cloudRef.current) {
      cloudRef.current.rotation.y += 0.0018;
    }
  });

  return (
    <mesh ref={cloudRef}>
      <sphereGeometry args={[2.23, 128, 128]} />

      <meshStandardMaterial
        map={texture}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}
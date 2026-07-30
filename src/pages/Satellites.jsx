import { useGLTF } from "@react-three/drei";
import satelliteModel from "../assets/models/Satellite.glb";

export default function Satellite() {
  const { scene } = useGLTF(satelliteModel);

  return (
    <primitive
      object={scene}
      scale={0.4}
    />
  );
}
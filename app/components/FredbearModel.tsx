import * as THREE from 'three';
import {OrbitControls, useGLTF} from "@react-three/drei";
import { Canvas } from '@react-three/fiber';

function Fredbear() {
  const { scene } = useGLTF("/models/fredbear.glb");

  return (
    <primitive
      object={scene}
      scale={0.07}
      position={[0.5, -4.6, -1.5]}
      rotation={[0.9, -32, 0]}
    />
  );
}

export default function FredbearModel() {
  return (
    <Canvas camera={{ position: [0, -8, 12], fov: 12 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 5]} intensity={2.4} />
      <Fredbear />
    </Canvas>
  );
}

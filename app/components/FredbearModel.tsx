import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Fredbear() {
  const { scene } = useGLTF("/models/fredbear.glb");

  return (
    <primitive
  object={scene}
  scale={0.34}
  position={[1.8, -1.5, 0]}
  rotation={[0, Math.PI + 0.8, 0]}
/>
  );
}

export default function FredbearModel() {
  return (
    <Canvas camera={{ position: [0, 1.4, 13], fov: 45 }}>
      <directionalLight position={[3, 5, 5]} intensity={2.4} />
      <directionalLight position={[-4, 2, 3]} intensity={0.8} />

      <Fredbear />

      {/* <OrbitControls /> */}
    </Canvas>
  );
}

useGLTF.preload("/models/fredbear.glb");
import * as THREE from 'three';
import {useGLTF} from "@react-three/drei";
import { Canvas } from '@react-three/fiber';

function BearModel(){
  const scene = useGLTF("/models/fredbear.glb");

  return (
    <primitive 
    object={scene}
    scale={0.5}
    position={[0,-1,0]}
    rotation={[0,Math.PI / 4,0]}/>
  )
}

export default function FredbearModel(){
  return(
    <Canvas camera={{ position: [0, 0, 13], fov: 10 }}>
      <ambientLight intensity={0.5}/>

      <BearModel/>
    </Canvas>
  )
}

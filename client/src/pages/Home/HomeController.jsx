import { Center, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
// import {useControls} from "leva"

const HomeController = ()=> {
  const { scene } = useGLTF("/model/scene.glb");

  // const {x,y,z} = useControls({
  //    x: { value: 0, min: -10, max: 10, step: 0.1 },
  //   y: { value: 0, min: -10, max: 10, step: 0.1 },
  //   z: { value: 0, min: -10, max: 10, step: 0.1 },
  // })

//  window.addEventListener('mousemove',(e)=>{
//   const x = e.clientX
//   const y = e.clientY
//   // controllerRef.current.rotation.z = y/200
//   controllerRef.current.rotation.x = x/200
//  })
  
   const controllerRef = useRef()
   useFrame((state)=>{
    const time = state.clock.elapsedTime
    // controllerRef.current.rotation.z += .03
    // controllerRef.current.position.y  = Math.sin(time) *.2
   })

  return (
   
     <primitive
    ref={controllerRef}
    rotation={[1.4,.3,-.5]}
    // rotation={[1.4,0,0]}
      object={scene}
      scale={.1}
      // position={[-.4,-2,-2.7]}
      position={[0,1.3,0]}
      
    />
   
  );
}

export default HomeController
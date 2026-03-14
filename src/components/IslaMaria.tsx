import * as THREE from "three"
import { useGLTF } from "@react-three/drei"
import type { GLTF } from "three-stdlib"
import type { ThreeElements } from "@react-three/fiber"

type GLTFResult = GLTF & {
  nodes: {
    Isla: THREE.Mesh
    Agua: THREE.Mesh
    Roca_1: THREE.Mesh
    Roca_2: THREE.Mesh
    Roca_3: THREE.Mesh
    Arbol: THREE.Mesh
    Arbol002: THREE.Mesh
    Arbol003: THREE.Mesh
    Cubo002: THREE.Mesh
    Agua001: THREE.Mesh
    Arbol001: THREE.Mesh
  }
  materials: {
    ["Material.003"]: THREE.MeshStandardMaterial
    ["Material.004"]: THREE.MeshStandardMaterial
    Material: THREE.MeshStandardMaterial
    ["Material.002"]: THREE.MeshStandardMaterial
    ["Material.006"]: THREE.MeshStandardMaterial
  }
  animations: THREE.AnimationAction[]
}

export function Model(props: ThreeElements["group"]) {
  const { nodes, materials } = useGLTF(
    "/IslaMaria.glb"
  ) as unknown as GLTFResult
  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.Isla.geometry}
        material={materials["Material.003"]}
      />
      <mesh
        geometry={nodes.Agua.geometry}
        material={materials["Material.004"]}
        position={[9.859, 0.283, -0.003]}
      />
      <mesh
        geometry={nodes.Roca_1.geometry}
        material={materials.Material}
        position={[9.132, 0.633, -1.666]}
      />
      <mesh
        geometry={nodes.Roca_2.geometry}
        material={materials.Material}
        position={[9.126, 0.616, 1.495]}
        rotation={[0.146, 0.109, -0.06]}
        scale={1.48}
      />
      <mesh
        geometry={nodes.Roca_3.geometry}
        material={materials.Material}
        position={[8.532, 0.552, -0.287]}
        rotation={[2.944, 0.744, -3.051]}
        scale={1.714}
      />
      <mesh
        geometry={nodes.Arbol.geometry}
        material={materials.Material}
        position={[7.133, 3.027, -3.12]}
        rotation={[0.082, -0.188, 0.015]}
        scale={[0.778, 0.426, 0.778]}
      />
      <mesh
        geometry={nodes.Arbol002.geometry}
        material={materials.Material}
        position={[-3.996, 2.981, 5.659]}
        rotation={[0.082, -0.188, 0.015]}
        scale={[0.778, 0.426, 0.778]}
      />
      <mesh
        geometry={nodes.Arbol003.geometry}
        material={materials["Material.002"]}
        position={[-1.125, 2.752, -3.609]}
        rotation={[2.941, 1.156, -2.958]}
        scale={[0.612, 0.335, 0.612]}
      />
      <mesh
        geometry={nodes.Cubo002.geometry}
        material={materials["Material.006"]}
        position={[0.155, -0.629, 6.567]}
        scale={[0.516, 1.622, 0.516]}
      />
      <mesh
        geometry={nodes.Agua001.geometry}
        material={materials.Material}
        position={[-3.491, -0.793, -1.812]}
        rotation={[0, -0.176, 1.477]}
        scale={[0.922, 0.992, 0.729]}
      />
      <mesh
        geometry={nodes.Arbol001.geometry}
        material={materials["Material.002"]}
        position={[5.912, 1.823, 5.436]}
        rotation={[2.941, 1.156, -2.958]}
        scale={[0.357, 0.196, 0.357]}
      />
    </group>
  )
}

useGLTF.preload("/IslaMaria.glb")

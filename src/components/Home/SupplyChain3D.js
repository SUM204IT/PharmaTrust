import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Text, OrbitControls } from "@react-three/drei"
import { useRef } from "react"

function Node({ position, color, label }) {

  return (
    <Float speed={2} floatIntensity={2}>
      <group position={position}>

        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1}
          />
        </mesh>

        <Text
          position={[0, -1.2, 0]}
          fontSize={0.35}
          color="white"
          anchorX="center"
        >
          {label}
        </Text>

      </group>
    </Float>
  )
}

function Token({ start, end, speed }) {

  const ref = useRef()

  useFrame(({ clock }) => {

    const t = (clock.getElapsedTime() * speed) % 1

    ref.current.position.x = start[0] + (end[0] - start[0]) * t
    ref.current.position.y = start[1] + (end[1] - start[1]) * t
    ref.current.position.z = start[2] + (end[2] - start[2]) * t

  })

  return (

    <mesh ref={ref}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial
        color="#00eaff"
        emissive="#00eaff"
        emissiveIntensity={2}
      />
    </mesh>

  )
}

function Connection({ start, end }) {

  const points = [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end),
  ]

  const geometry = new THREE.BufferGeometry().setFromPoints(points)

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#00eaff" />
    </line>
  )
}

export default function SupplyChain3D() {

  const regulator = [0, 3, 0]
  const manufacturer = [-4, 0, 0]
  const distributor = [-1, -1.5, 0]
  const pharmacy = [2, -1.5, 0]
  const patient = [5, 0, 0]

  return (

    <div className="h-[700px] w-full">

      <Canvas camera={{ position: [0, 0, 10] }}>

        <ambientLight intensity={0.7}/>
        <directionalLight position={[3,3,3]}/>

        {/* Nodes */}

        <Node position={regulator} color="#f43f5e" label="Regulator"/>

        <Node position={manufacturer} color="#22c55e" label="Manufacturer"/>
        <Node position={distributor} color="#3b82f6" label="Distributor"/>
        <Node position={pharmacy} color="#f59e0b" label="Pharmacy"/>
        <Node position={patient} color="#a855f7" label="Patient"/>

        {/* Blockchain connections */}

        <Connection start={manufacturer} end={distributor}/>
        <Connection start={distributor} end={pharmacy}/>
        <Connection start={pharmacy} end={patient}/>

        {/* Regulator control connections */}

        <Connection start={regulator} end={manufacturer}/>
        <Connection start={regulator} end={distributor}/>
        <Connection start={regulator} end={pharmacy}/>
        <Connection start={regulator} end={patient}/>

        {/* Moving medicine tokens */}

        <Token start={manufacturer} end={distributor} speed={0.25}/>
        <Token start={distributor} end={pharmacy} speed={0.30}/>
        <Token start={pharmacy} end={patient} speed={0.35}/>

        <OrbitControls enableZoom={false}/>

      </Canvas>

    </div>

  )
}
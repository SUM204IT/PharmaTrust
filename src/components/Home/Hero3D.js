import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";

function Pill({ position, color }) {
  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position} rotation={[0, 0, Math.PI / 4]}>
        <capsuleGeometry args={[0.4, 1.4, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </Float>
  );
}

function CoreSphere() {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial color="#00eaff" metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7] }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} />

      <Environment preset="city" />

      <CoreSphere />

      <Pill position={[-3, 1, -1]} color="#ff4d6d" />
      <Pill position={[3, 2, -2]} color="#6366f1" />
      <Pill position={[-2, -2, -1]} color="#22c55e" />
      <Pill position={[2, -1, -2]} color="#f59e0b" />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
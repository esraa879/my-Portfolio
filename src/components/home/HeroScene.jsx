import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/* ── Particle Field ───────────────────────────────────────── */
const ParticleField = ({ count = 1800 }) => {
  const points = useRef()

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c1 = new THREE.Color('#6366f1')
    const c2 = new THREE.Color('#06b6d4')
    const c3 = new THREE.Color('#8b5cf6')

    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 6

      const pick = Math.random()
      const c = pick < 0.4 ? c1 : pick < 0.7 ? c2 : c3
      col[i * 3]     = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return [pos, col]
  }, [count])

  useFrame(({ clock }) => {
    if (!points.current) return
    points.current.rotation.x = clock.elapsedTime * 0.008
    points.current.rotation.y = clock.elapsedTime * 0.012
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color"    count={count} array={colors}    itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ── Floating Ring ────────────────────────────────────────── */
const Ring = ({ position, color, speed = 1, scale = 1 }) => {
  const mesh = useRef()
  useFrame(({ clock }) => {
    if (!mesh.current) return
    mesh.current.rotation.x = clock.elapsedTime * speed * 0.25
    mesh.current.rotation.z = clock.elapsedTime * speed * 0.18
  })
  return (
    <Float speed={speed * 0.7} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={mesh} position={position} scale={scale}>
        <torusGeometry args={[0.55, 0.12, 16, 60]} />
        <meshStandardMaterial color={color} wireframe transparent opacity={0.28} />
      </mesh>
    </Float>
  )
}

/* ── Floating Icosahedron ─────────────────────────────────── */
const IcoSphere = ({ position, color, speed = 0.8 }) => {
  const mesh = useRef()
  useFrame(({ clock }) => {
    if (!mesh.current) return
    mesh.current.rotation.x = clock.elapsedTime * speed * 0.2
    mesh.current.rotation.y = clock.elapsedTime * speed * 0.3
  })
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.4}>
      <mesh ref={mesh} position={position}>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color={color} wireframe transparent opacity={0.22} />
      </mesh>
    </Float>
  )
}

/* ── Main Scene ───────────────────────────────────────────── */
const HeroScene = () => {
  const { mouse } = useThree()
  const groupRef  = useRef()

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += (mouse.x * 0.08 - groupRef.current.rotation.y) * 0.025
    groupRef.current.rotation.x += (-mouse.y * 0.04 - groupRef.current.rotation.x) * 0.025
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[8,  8,  6]} intensity={1.2} color="#6366f1" />
      <pointLight position={[-8, -6, -4]} intensity={0.7} color="#06b6d4" />
      <pointLight position={[0,  0,  4]} intensity={0.4} color="#8b5cf6" />

      <group ref={groupRef}>
        <ParticleField />

        {/* Foreground shapes */}
        <Ring position={[ 3.5,  1.8, -1.5]} color="#6366f1" speed={0.9} scale={1.1} />
        <Ring position={[-4.2, -1.5, -2.5]} color="#06b6d4" speed={1.3} scale={0.9} />
        <Ring position={[ 1.5, -3.0, -0.8]} color="#8b5cf6" speed={0.6} scale={1.3} />

        <IcoSphere position={[-3.0,  2.5, -2.0]} color="#6366f1" speed={1.0} />
        <IcoSphere position={[ 4.5, -2.0, -3.0]} color="#06b6d4" speed={0.7} />
        <IcoSphere position={[-1.5, -2.8, -1.5]} color="#8b5cf6" speed={1.2} />
      </group>
    </>
  )
}

export default HeroScene

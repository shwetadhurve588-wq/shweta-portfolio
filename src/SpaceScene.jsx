import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei/core/Float.js'
import * as THREE from 'three'

const points = [
  [-3.6, 1.4, -1.5],
  [-2.1, -0.5, 0.1],
  [-0.5, 1.9, -1.2],
  [1.1, 0.2, 0.2],
  [2.8, 1.5, -1.4],
  [3.7, -0.7, -0.3],
  [-1.4, -1.8, -1.1],
  [1.5, -1.7, -1.4],
]

function Network() {
  const group = useRef()
  const pointer = useRef(new THREE.Vector2())

  useEffect(() => {
    function updatePointer(event) {
      pointer.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      )
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })
    return () => window.removeEventListener('pointermove', updatePointer)
  }, [])

  useFrame((state) => {
    if (!group.current) return
    const scroll = window.scrollY / Math.max(window.innerHeight, 1)
    group.current.rotation.y += (pointer.current.x * 0.08 - group.current.rotation.y) * 0.025
    group.current.rotation.x += (pointer.current.y * 0.04 - group.current.rotation.x) * 0.025
    state.camera.position.y += (scroll * -0.12 - state.camera.position.y) * 0.012
  })
  const connections = useMemo(
    () => [[0, 1], [1, 2], [1, 6], [2, 3], [3, 4], [3, 7], [4, 5], [5, 7]],
    [],
  )
  const connectionGeometry = useMemo(() => {
    const positions = new Float32Array(connections.flatMap(([from, to]) => [...points[from], ...points[to]]))
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [connections])
  const starGeometry = useMemo(() => {
    const positions = new Float32Array(550 * 3)
    for (let index = 0; index < 550; index += 1) {
      positions[index * 3] = ((index * 127.1) % 2400) / 100 - 12
      positions[index * 3 + 1] = ((index * 311.7) % 1200) / 100 - 6
      positions[index * 3 + 2] = ((index * 53.9) % 2200) / 100 - 20
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [])
  const dustGeometry = useMemo(() => {
    const positions = new Float32Array(42 * 3)
    for (let index = 0; index < 42; index += 1) {
      positions[index * 3] = ((index * 71.3) % 1200) / 100 - 6
      positions[index * 3 + 1] = ((index * 93.7) % 600) / 100 - 3
      positions[index * 3 + 2] = ((index * 29.1) % 800) / 100 - 4
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [])

  return (
    <group ref={group}>
      <lineSegments geometry={connectionGeometry}>
        <lineBasicMaterial color="#53d9f5" transparent opacity={0.24} />
      </lineSegments>
      {points.map((position, index) => (
        <Float key={position.join(',')} speed={0.6 + index * 0.08} floatIntensity={0.28} rotationIntensity={0.15}>
          <mesh position={position}>
            <icosahedronGeometry args={[index % 3 === 0 ? 0.07 : 0.045, 1]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? '#a78bfa' : '#53d9f5'}
              transparent
              opacity={0.9}
            />
          </mesh>
        </Float>
      ))}
      <gridHelper
        args={[24, 48, new THREE.Color('#3d70ad'), new THREE.Color('#273658')]}
        position={[0, -2.35, -1]}
        rotation={[0.08, 0, 0]}
      >
        <lineBasicMaterial attach="material" transparent opacity={0.16} />
      </gridHelper>
      <points geometry={starGeometry}>
        <pointsMaterial color="#b4c5ff" size={0.035} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
      </points>
      <points geometry={dustGeometry}>
        <pointsMaterial color="#9b88ff" size={0.045} sizeAttenuation transparent opacity={0.32} depthWrite={false} />
      </points>
    </group>
  )
}

export default function SpaceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 48 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <color attach="background" args={['#070816']} />
      <fog attach="fog" args={['#070816', 9, 22]} />
      <Network />
    </Canvas>
  )
}

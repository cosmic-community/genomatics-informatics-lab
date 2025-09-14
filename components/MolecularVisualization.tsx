'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedSphere({ count = 5000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!)
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      // Create a more structured molecular pattern
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const radius = Math.random() * 4 + 2
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
      
      // DNA-inspired color scheme
      const colorVariant = Math.random()
      if (colorVariant > 0.7) {
        colors[i * 3] = 0.0588 // R for blue
        colors[i * 3 + 1] = 0.647  // G
        colors[i * 3 + 2] = 0.910  // B
      } else if (colorVariant > 0.4) {
        colors[i * 3] = 0.231 // R for indigo
        colors[i * 3 + 1] = 0.510  // G
        colors[i * 3 + 2] = 0.961  // B
      } else {
        colors[i * 3] = 0.168 // R for darker blue
        colors[i * 3 + 1] = 0.384  // G
        colors[i * 3 + 2] = 0.773  // B
      }
    }
    
    return [positions, colors]
  }, [count])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15
      ref.current.rotation.y -= delta / 20
      
      // Gentle floating animation
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial 
          transparent 
          color="#0ea5e9" 
          size={0.05} 
          sizeAttenuation={true} 
          depthWrite={false}
          vertexColors={true}
          opacity={0.8}
        />
      </Points>
    </group>
  )
}

function DNAHelix() {
  const ref = useRef<THREE.Group>(null!)
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.3
    }
  })

  const helixPoints = useMemo(() => {
    const points = []
    const numPoints = 200
    
    for (let i = 0; i < numPoints; i++) {
      const t = (i / numPoints) * Math.PI * 4
      const radius = 2
      
      // First strand
      points.push({
        position: [
          Math.cos(t) * radius,
          (i / numPoints) * 8 - 4,
          Math.sin(t) * radius
        ],
        color: [0.0588, 0.647, 0.910]
      })
      
      // Second strand (offset)
      points.push({
        position: [
          Math.cos(t + Math.PI) * radius,
          (i / numPoints) * 8 - 4,
          Math.sin(t + Math.PI) * radius
        ],
        color: [0.231, 0.510, 0.961]
      })
    }
    
    return points
  }, [])

  return (
    <group ref={ref} position={[5, 0, -3]}>
      {helixPoints.map((point, index) => (
        <mesh key={index} position={point.position as [number, number, number]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color={new THREE.Color(...point.color)} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

export default function MolecularVisualization() {
  return (
    <div className="molecular-canvas">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <AnimatedSphere count={3000} />
          <DNAHelix />
        </Suspense>
      </Canvas>
    </div>
  )
}
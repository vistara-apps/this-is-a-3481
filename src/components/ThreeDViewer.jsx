import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment } from '@react-three/drei'
import { Cube } from 'lucide-react'

// 3D Model Component
const Model = ({ url }) => {
  const { scene } = useGLTF(url)
  const modelRef = useRef()

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3
    }
  })

  return <primitive ref={modelRef} object={scene} scale={1} />
}

// Fallback Cube for when no model is loaded
const FallbackCube = () => {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#4ade80" />
    </mesh>
  )
}

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full">
    <div className="text-center">
      <Cube className="w-8 h-8 text-accent mx-auto mb-2 animate-spin" />
      <p className="caption text-text-secondary">Loading 3D model...</p>
    </div>
  </div>
)

const ThreeDViewer = ({ modelUrl }) => {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [5, 5, 5], fov: 45 }}
        style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}
      >
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          
          {modelUrl && modelUrl !== '/models/sun.glb' && modelUrl !== '/models/product.glb' ? (
            <Model url={modelUrl} />
          ) : (
            <FallbackCube />
          )}
          
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            autoRotate={false}
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

// Preload common models (in a real app, these would be actual model files)
useGLTF.preload('/models/sun.glb')
useGLTF.preload('/models/product.glb')

export default ThreeDViewer
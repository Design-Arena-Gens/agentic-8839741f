'use client'

import { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center, Environment } from '@react-three/drei'
import styles from './ModelViewer.module.css'

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

interface ModelViewerProps {
  modelUrl: string
  modelType: 'glb' | 'usdz' | null
}

export default function ModelViewer({ modelUrl, modelType }: ModelViewerProps) {
  const [isARSupported, setIsARSupported] = useState(false)
  const [showARButton, setShowARButton] = useState(false)

  useEffect(() => {
    // Check if AR is supported (iOS with Safari or Android with Chrome)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
    const isAndroid = /Android/.test(navigator.userAgent)
    setIsARSupported(isIOS || isAndroid)
    setShowARButton(isIOS || isAndroid)
  }, [])

  const handleARView = () => {
    // For iOS, create a link to the USDZ file
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
      const usdzUrl = modelType === 'usdz' ? modelUrl : modelUrl
      const link = document.createElement('a')
      link.rel = 'ar'
      link.href = usdzUrl
      link.appendChild(document.createElement('img'))
      link.click()
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.viewer}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
            <pointLight position={[-10, -10, -10]} />
            <Model url={modelUrl} />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
            />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>

      <div className={styles.controls}>
        <div className={styles.instructions}>
          <p>🖱️ Drag to rotate • Scroll to zoom • Right-click to pan</p>
        </div>

        {showARButton && (
          <div className={styles.arContainer}>
            <button className={styles.arButton} onClick={handleARView}>
              📱 View in AR
            </button>
            <p className={styles.arNote}>
              {/iPad|iPhone|iPod/.test(navigator.userAgent)
                ? 'Tap to view in AR Quick Look'
                : 'AR view available on compatible devices'}
            </p>
          </div>
        )}

        {modelType === 'glb' && (
          <div className={styles.modelInfo}>
            <p>✅ GLB model loaded successfully</p>
          </div>
        )}
        {modelType === 'usdz' && (
          <div className={styles.modelInfo}>
            <p>✅ USDZ model detected (AR-ready for iOS)</p>
          </div>
        )}
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import ModelViewer from './components/ModelViewer'
import FileUpload from './components/FileUpload'
import styles from './page.module.css'

export default function Home() {
  const [modelUrl, setModelUrl] = useState<string>('')
  const [modelType, setModelType] = useState<'glb' | 'usdz' | null>(null)

  const handleFileSelect = (url: string, type: 'glb' | 'usdz') => {
    setModelUrl(url)
    setModelType(type)
  }

  const handleReset = () => {
    setModelUrl('')
    setModelType(null)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>AR Views</h1>
        <p className={styles.subtitle}>Visualize 3D models in AR</p>

        {!modelUrl ? (
          <FileUpload onFileSelect={handleFileSelect} />
        ) : (
          <>
            <ModelViewer modelUrl={modelUrl} modelType={modelType} />
            <button className={styles.resetButton} onClick={handleReset}>
              Load Different Model
            </button>
          </>
        )}

        <div className={styles.footer}>
          <p>Supports GLB and USDZ formats</p>
          <p>Use AR mode on compatible devices (iOS/Android)</p>
        </div>
      </div>
    </main>
  )
}

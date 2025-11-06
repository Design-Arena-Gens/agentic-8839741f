'use client'

import { useState, useRef } from 'react'
import styles from './FileUpload.module.css'

interface FileUploadProps {
  onFileSelect: (url: string, type: 'glb' | 'usdz') => void
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [urlInput, setUrlInput] = useState('')
  const [useUrl, setUseUrl] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    const fileName = file.name.toLowerCase()

    if (fileName.endsWith('.glb')) {
      const url = URL.createObjectURL(file)
      onFileSelect(url, 'glb')
    } else if (fileName.endsWith('.usdz')) {
      const url = URL.createObjectURL(file)
      onFileSelect(url, 'usdz')
    } else {
      alert('Please upload a .glb or .usdz file')
    }
  }

  const handleUrlSubmit = () => {
    if (!urlInput.trim()) {
      alert('Please enter a URL')
      return
    }

    const url = urlInput.trim()
    const lowerUrl = url.toLowerCase()

    if (lowerUrl.endsWith('.glb')) {
      onFileSelect(url, 'glb')
    } else if (lowerUrl.endsWith('.usdz')) {
      onFileSelect(url, 'usdz')
    } else {
      alert('URL must point to a .glb or .usdz file')
    }
  }

  const handleDemoModel = () => {
    // Use a demo GLB model URL
    const demoUrl = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Avocado/glTF-Binary/Avocado.glb'
    onFileSelect(demoUrl, 'glb')
  }

  return (
    <div className={styles.container}>
      <div className={styles.toggleContainer}>
        <button
          className={`${styles.toggleButton} ${!useUrl ? styles.active : ''}`}
          onClick={() => setUseUrl(false)}
        >
          Upload File
        </button>
        <button
          className={`${styles.toggleButton} ${useUrl ? styles.active : ''}`}
          onClick={() => setUseUrl(true)}
        >
          Use URL
        </button>
      </div>

      {!useUrl ? (
        <>
          <div
            className={`${styles.dropzone} ${isDragging ? styles.dragging : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className={styles.dropzoneContent}>
              <div className={styles.icon}>📦</div>
              <h3>Drag & Drop your 3D model</h3>
              <p>or click to browse</p>
              <div className={styles.formats}>
                <span className={styles.format}>GLB</span>
                <span className={styles.format}>USDZ</span>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.usdz"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
          </div>
        </>
      ) : (
        <div className={styles.urlContainer}>
          <input
            type="text"
            className={styles.urlInput}
            placeholder="Enter model URL (.glb or .usdz)"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleUrlSubmit()}
          />
          <button className={styles.loadButton} onClick={handleUrlSubmit}>
            Load Model
          </button>
        </div>
      )}

      <div className={styles.divider}>
        <span>or</span>
      </div>

      <button className={styles.demoButton} onClick={handleDemoModel}>
        Try Demo Model
      </button>
    </div>
  )
}

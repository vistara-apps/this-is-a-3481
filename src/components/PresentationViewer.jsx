import React, { useState, useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw, Maximize, Volume2 } from 'lucide-react'
import ThreeDViewer from './ThreeDViewer'

const PresentationViewer = ({ project, onBack }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)
  const containerRef = useRef(null)

  const currentSlide = project.slides[currentSlideIndex]

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            nextSlide()
            return 0
          }
          return prev + 2 // 5 seconds per slide (100 / 2 = 50 steps * 100ms = 5000ms)
        })
      }, 100)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isPlaying, currentSlideIndex])

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          nextSlide()
          break
        case 'ArrowLeft':
          e.preventDefault()
          prevSlide()
          break
        case 'Escape':
          if (isFullscreen) {
            exitFullscreen()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentSlideIndex, isFullscreen])

  const nextSlide = () => {
    if (currentSlideIndex < project.slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1)
      setProgress(0)
    } else {
      setIsPlaying(false)
      setProgress(0)
    }
  }

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1)
      setProgress(0)
    }
  }

  const goToSlide = (index) => {
    setCurrentSlideIndex(index)
    setProgress(0)
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const restart = () => {
    setCurrentSlideIndex(0)
    setProgress(0)
    setIsPlaying(false)
  }

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen()
        setIsFullscreen(true)
      }
    } else {
      exitFullscreen()
    }
  }

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const renderSlideContent = () => {
    switch (currentSlide.layout) {
      case 'title':
        return (
          <div className="text-center space-y-8">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">{currentSlide.content.title}</h1>
            <p className="text-2xl text-gray-600">{currentSlide.content.text}</p>
          </div>
        )

      case '3DModel':
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-center text-gray-900">{currentSlide.content.title}</h2>
            <div className="h-96 bg-gray-100 rounded-lg overflow-hidden">
              {currentSlide.content.media?.type === '3d' ? (
                <ThreeDViewer modelUrl={currentSlide.content.media.url} />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                    <p className="text-gray-500">3D Model Placeholder</p>
                  </div>
                </div>
              )}
            </div>
            <p className="text-xl text-center text-gray-700">{currentSlide.content.text}</p>
          </div>
        )

      case 'mediaEmbed':
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">{currentSlide.content.title}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-xl text-gray-700 leading-relaxed">{currentSlide.content.text}</p>
              </div>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                {currentSlide.content.media?.type === 'image' ? (
                  <img
                    src={currentSlide.content.media.url}
                    alt="Slide media"
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4"></div>
                    <p className="text-gray-500">Media Placeholder</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )

      default: // textOnly
        return (
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">{currentSlide.content.title}</h2>
            <div className="text-xl text-gray-700 leading-relaxed whitespace-pre-wrap">
              {currentSlide.content.text}
            </div>
          </div>
        )
    }
  }

  return (
    <div ref={containerRef} className={`flex flex-col h-screen bg-bg ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header (hidden in fullscreen) */}
      {!isFullscreen && (
        <div className="bg-surface border-b border-bg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="caption">Back to Editor</span>
              </button>
              <h1 className="font-semibold text-lg">{project.projectName}</h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="caption text-text-secondary">
                {currentSlideIndex + 1} of {project.slides.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Presentation Area */}
      <div className="flex-1 relative">
        {/* Progress bar */}
        {isPlaying && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-surface z-10">
            <div 
              className="h-full bg-accent transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Slide Content */}
        <div className="h-full flex items-center justify-center p-8">
          <div className="max-w-6xl w-full">
            <div className="bg-white text-gray-900 p-16 rounded-lg shadow-modal min-h-96">
              {renderSlideContent()}
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          disabled={currentSlideIndex === 0}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-bg/80 hover:bg-bg text-text-primary p-3 rounded-full shadow-card transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          disabled={currentSlideIndex === project.slides.length - 1}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-bg/80 hover:bg-bg text-text-primary p-3 rounded-full shadow-card transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* Controls */}
      <div className="bg-surface border-t border-bg p-4">
        <div className="flex items-center justify-between">
          {/* Slide thumbnails/dots */}
          <div className="flex items-center space-x-2">
            {project.slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlideIndex
                    ? 'bg-accent scale-125'
                    : 'bg-text-secondary hover:bg-text-primary'
                }`}
              />
            ))}
          </div>

          {/* Playback controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={restart}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlay}
              className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full transition-all duration-200"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <Maximize className="w-5 h-5" />
            </button>

            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* Slide counter */}
          <div className="caption text-text-secondary">
            Slide {currentSlideIndex + 1} of {project.slides.length}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PresentationViewer
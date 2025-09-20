import React, { useState } from 'react'
import { ArrowLeft, Plus, Play, Save, Wand2, Upload, Cube, Type, Image } from 'lucide-react'
import { useApp } from '../context/AppContext'
import SlideEditor from './SlideEditor'
import AIPanel from './AIPanel'
import CollaborationPanel from './CollaborationPanel'
import { v4 as uuidv4 } from 'uuid'

const ProjectEditor = ({ project, onBack, onViewPresentation }) => {
  const { updateProject, addSlide, updateSlide } = useApp()
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [showAIPanel, setShowAIPanel] = useState(false)
  const [showCollabPanel, setShowCollabPanel] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const currentSlide = project.slides[activeSlideIndex]

  const handleAddSlide = (layout = 'textOnly') => {
    const newSlide = {
      slideId: uuidv4(),
      slideNumber: project.slides.length + 1,
      content: {
        title: 'New Slide',
        text: 'Add your content here',
        media: null
      },
      layout,
      transition: 'fade'
    }
    
    addSlide(project.projectId, newSlide)
  }

  const handleSlideUpdate = (slideId, updates) => {
    updateSlide(project.projectId, slideId, updates)
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1000))
    updateProject(project.projectId, { updatedAt: new Date().toISOString() })
    setIsSaving(false)
  }

  const slideLayouts = [
    { id: 'title', name: 'Title Slide', icon: <Type className="w-4 h-4" /> },
    { id: 'textOnly', name: 'Text Only', icon: <Type className="w-4 h-4" /> },
    { id: 'mediaEmbed', name: 'Media', icon: <Image className="w-4 h-4" /> },
    { id: '3DModel', name: '3D Model', icon: <Cube className="w-4 h-4" /> }
  ]

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar - Slide Navigator */}
      <div className="w-80 bg-surface border-r border-bg flex flex-col">
        <div className="p-4 border-b border-bg">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="caption">Back to Dashboard</span>
            </button>
          </div>
          
          <h1 className="font-semibold text-lg mb-2">{project.projectName}</h1>
          
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save'}</span>
            </button>
            
            <button
              onClick={() => onViewPresentation(project)}
              className="flex items-center space-x-2 bg-accent hover:bg-accent/90 text-bg px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
            >
              <Play className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>
        </div>

        {/* Slide List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {project.slides.map((slide, index) => (
              <button
                key={slide.slideId}
                onClick={() => setActiveSlideIndex(index)}
                className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
                  index === activeSlideIndex
                    ? 'bg-accent text-bg shadow-card'
                    : 'bg-bg hover:bg-bg/80 text-text-primary'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold">Slide {slide.slideNumber}</span>
                  <span className="text-xs opacity-70">{slide.layout}</span>
                </div>
                <p className="text-xs opacity-80 truncate">{slide.content.title}</p>
              </button>
            ))}
          </div>

          {/* Add Slide Dropdown */}
          <div className="mt-4">
            <div className="relative group">
              <button className="w-full bg-primary hover:bg-primary/90 text-white p-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Slide</span>
              </button>
              
              <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-bg rounded-lg shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                {slideLayouts.map((layout) => (
                  <button
                    key={layout.id}
                    onClick={() => handleAddSlide(layout.id)}
                    className="w-full p-3 text-left hover:bg-bg transition-colors flex items-center space-x-3 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {layout.icon}
                    <span>{layout.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-bg space-y-2">
          <button
            onClick={() => setShowAIPanel(!showAIPanel)}
            className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              showAIPanel
                ? 'bg-accent text-bg'
                : 'bg-bg hover:bg-bg/80 text-text-primary'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>AI Assistant</span>
          </button>
          
          <button
            onClick={() => setShowCollabPanel(!showCollabPanel)}
            className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              showCollabPanel
                ? 'bg-accent text-bg'
                : 'bg-bg hover:bg-bg/80 text-text-primary'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Collaborate</span>
          </button>
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex-1 flex">
        <SlideEditor
          slide={currentSlide}
          onSlideUpdate={handleSlideUpdate}
        />
        
        {/* Side Panels */}
        {showAIPanel && (
          <AIPanel
            slide={currentSlide}
            onSlideUpdate={handleSlideUpdate}
            onClose={() => setShowAIPanel(false)}
          />
        )}
        
        {showCollabPanel && (
          <CollaborationPanel
            project={project}
            onClose={() => setShowCollabPanel(false)}
          />
        )}
      </div>
    </div>
  )
}

export default ProjectEditor
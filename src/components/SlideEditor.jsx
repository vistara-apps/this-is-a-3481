import React, { useState, useRef } from 'react'
import { Type, Image, Cube, Upload, Settings } from 'lucide-react'
import ThreeDViewer from './ThreeDViewer'

const SlideEditor = ({ slide, onSlideUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(slide.content)
  const fileInputRef = useRef(null)

  const handleSave = () => {
    onSlideUpdate(slide.slideId, { content: editContent })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditContent(slide.content)
    setIsEditing(false)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      // In a real app, you'd upload to a storage service
      const fileUrl = URL.createObjectURL(file)
      const mediaType = file.type.startsWith('image/') ? 'image' : 
                       file.name.endsWith('.glb') || file.name.endsWith('.gltf') ? '3d' : 'file'
      
      setEditContent(prev => ({
        ...prev,
        media: { type: mediaType, url: fileUrl, name: file.name }
      }))
    }
  }

  const renderSlideContent = () => {
    switch (slide.layout) {
      case 'title':
        return (
          <div className="text-center space-y-6">
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={editContent.title}
                  onChange={(e) => setEditContent(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full text-4xl font-bold bg-transparent border-b-2 border-accent focus:outline-none text-center"
                  placeholder="Presentation Title"
                />
                <textarea
                  value={editContent.text}
                  onChange={(e) => setEditContent(prev => ({ ...prev, text: e.target.value }))}
                  className="w-full text-lg bg-transparent border border-surface rounded-lg p-4 focus:outline-none focus:border-accent resize-none"
                  rows="3"
                  placeholder="Subtitle or description"
                />
              </>
            ) : (
              <>
                <h1 className="display text-accent">{slide.content.title}</h1>
                <p className="text-xl text-text-secondary">{slide.content.text}</p>
              </>
            )}
          </div>
        )

      case '3DModel':
        return (
          <div className="space-y-6">
            {isEditing ? (
              <input
                type="text"
                value={editContent.title}
                onChange={(e) => setEditContent(prev => ({ ...prev, title: e.target.value }))}
                className="w-full text-2xl font-semibold bg-transparent border-b border-accent focus:outline-none"
                placeholder="Slide Title"
              />
            ) : (
              <h2 className="heading1 text-center">{slide.content.title}</h2>
            )}
            
            <div className="h-96 bg-surface rounded-lg flex items-center justify-center">
              {slide.content.media?.type === '3d' ? (
                <ThreeDViewer modelUrl={slide.content.media.url} />
              ) : (
                <div className="text-center space-y-4">
                  <Cube className="w-16 h-16 text-text-secondary mx-auto" />
                  <div>
                    <p className="text-text-secondary mb-4">No 3D model loaded</p>
                    {isEditing && (
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                      >
                        Upload 3D Model
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {isEditing ? (
              <textarea
                value={editContent.text}
                onChange={(e) => setEditContent(prev => ({ ...prev, text: e.target.value }))}
                className="w-full bg-transparent border border-surface rounded-lg p-4 focus:outline-none focus:border-accent resize-none"
                rows="2"
                placeholder="Description"
              />
            ) : (
              <p className="body text-center">{slide.content.text}</p>
            )}
          </div>
        )

      case 'mediaEmbed':
        return (
          <div className="space-y-6">
            {isEditing ? (
              <input
                type="text"
                value={editContent.title}
                onChange={(e) => setEditContent(prev => ({ ...prev, title: e.target.value }))}
                className="w-full text-2xl font-semibold bg-transparent border-b border-accent focus:outline-none"
                placeholder="Slide Title"
              />
            ) : (
              <h2 className="heading1">{slide.content.title}</h2>
            )}
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {isEditing ? (
                  <textarea
                    value={editContent.text}
                    onChange={(e) => setEditContent(prev => ({ ...prev, text: e.target.value }))}
                    className="w-full h-40 bg-transparent border border-surface rounded-lg p-4 focus:outline-none focus:border-accent resize-none"
                    placeholder="Your content here..."
                  />
                ) : (
                  <p className="body">{slide.content.text}</p>
                )}
              </div>
              
              <div className="h-64 bg-surface rounded-lg flex items-center justify-center">
                {slide.content.media?.type === 'image' ? (
                  <img
                    src={slide.content.media.url}
                    alt="Slide media"
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-center space-y-4">
                    <Image className="w-12 h-12 text-text-secondary mx-auto" />
                    <div>
                      <p className="text-text-secondary mb-4">No media uploaded</p>
                      {isEditing && (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                        >
                          Upload Image
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )

      default: // textOnly
        return (
          <div className="space-y-6">
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={editContent.title}
                  onChange={(e) => setEditContent(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full text-2xl font-semibold bg-transparent border-b border-accent focus:outline-none"
                  placeholder="Slide Title"
                />
                <textarea
                  value={editContent.text}
                  onChange={(e) => setEditContent(prev => ({ ...prev, text: e.target.value }))}
                  className="w-full h-60 bg-transparent border border-surface rounded-lg p-4 focus:outline-none focus:border-accent resize-none"
                  placeholder="Your content here..."
                />
              </>
            ) : (
              <>
                <h2 className="heading1">{slide.content.title}</h2>
                <div className="body whitespace-pre-wrap">{slide.content.text}</div>
              </>
            )}
          </div>
        )
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Editor Toolbar */}
      <div className="bg-surface border-b border-bg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="caption text-text-secondary">Slide {slide.slideNumber}</span>
            <span className="text-sm bg-accent text-bg px-2 py-1 rounded font-medium">
              {slide.layout}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-accent hover:bg-accent/90 text-bg px-4 py-2 rounded-lg font-medium transition-all duration-200"
              >
                Edit Slide
              </button>
            )}
            
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Canvas */}
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white text-gray-900 p-12 rounded-lg shadow-card min-h-96">
            {renderSlideContent()}
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileUpload}
        accept="image/*,.glb,.gltf"
        className="hidden"
      />
    </div>
  )
}

export default SlideEditor
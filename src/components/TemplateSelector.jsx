import React from 'react'
import { X, Zap, BookOpen, Briefcase, Presentation } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'

const TemplateSelector = ({ onClose, onSelectTemplate }) => {
  const templates = [
    {
      id: 'blank',
      name: 'Blank Presentation',
      description: 'Start with a clean slate',
      icon: <Presentation className="w-8 h-8" />,
      theme: { primary: 'blue', accent: 'cyan' },
      slides: []
    },
    {
      id: 'business',
      name: 'Business Pitch',
      description: 'Professional presentation template',
      icon: <Briefcase className="w-8 h-8" />,
      theme: { primary: 'indigo', accent: 'purple' },
      slides: [
        {
          slideId: uuidv4(),
          slideNumber: 1,
          content: {
            title: 'Company Overview',
            text: 'Present your business vision and goals',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        },
        {
          slideId: uuidv4(),
          slideNumber: 2,
          content: {
            title: 'Market Analysis',
            text: 'Understanding the competitive landscape',
            media: null
          },
          layout: 'textOnly',
          transition: 'slide'
        }
      ]
    },
    {
      id: 'education',
      name: 'Educational Content',
      description: 'Perfect for lessons and tutorials',
      icon: <BookOpen className="w-8 h-8" />,
      theme: { primary: 'green', accent: 'emerald' },
      slides: [
        {
          slideId: uuidv4(),
          slideNumber: 1,
          content: {
            title: 'Learning Objectives',
            text: 'What students will learn today',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        }
      ]
    },
    {
      id: 'product',
      name: 'Product Demo',
      description: 'Showcase your product with 3D models',
      icon: <Zap className="w-8 h-8" />,
      theme: { primary: 'orange', accent: 'yellow' },
      slides: [
        {
          slideId: uuidv4(),
          slideNumber: 1,
          content: {
            title: 'Product Introduction',
            text: 'Revolutionary design meets functionality',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        },
        {
          slideId: uuidv4(),
          slideNumber: 2,
          content: {
            title: 'Interactive 3D Model',
            text: 'Explore our product in detail',
            media: { type: '3d', url: '/models/product.glb' }
          },
          layout: '3DModel',
          transition: 'slide'
        }
      ]
    }
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-enter">
        <div className="flex items-center justify-between p-6 border-b border-bg sticky top-0 bg-surface">
          <h2 className="text-xl font-semibold text-text-primary">Choose a Template</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => onSelectTemplate(template)}
                className="bg-bg hover:bg-bg/80 p-6 rounded-lg border border-surface hover:border-accent/20 transition-all duration-200 text-left group"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-accent group-hover:scale-110 transition-transform">
                    {template.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                      {template.name}
                    </h3>
                    <p className="caption text-text-secondary">{template.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="caption text-text-secondary">
                    {template.slides.length === 0 ? 'Blank template' : `${template.slides.length} slides`}
                  </span>
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Use Template
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateSelector
import React, { useState } from 'react'
import { X, Wand2, Send, Sparkles, FileText, Lightbulb } from 'lucide-react'

const AIPanel = ({ slide, onSlideUpdate, onClose }) => {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [suggestions, setSuggestions] = useState([])

  // Mock AI suggestions based on slide content
  const getAISuggestions = () => {
    const mockSuggestions = [
      {
        id: 1,
        type: 'enhance',
        title: 'Enhance Content',
        description: 'Make the text more engaging and detailed',
        icon: <Sparkles className="w-4 h-4" />
      },
      {
        id: 2,
        type: 'summarize',
        title: 'Summarize',
        description: 'Create a concise summary of the content',
        icon: <FileText className="w-4 h-4" />
      },
      {
        id: 3,
        type: 'suggest',
        title: 'Content Ideas',
        description: 'Get suggestions for related content',
        icon: <Lightbulb className="w-4 h-4" />
      }
    ]
    return mockSuggestions
  }

  const handleAIGenerate = async (type = 'custom') => {
    setIsGenerating(true)
    
    // Mock AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    let generatedContent = { ...slide.content }
    
    switch (type) {
      case 'enhance':
        generatedContent.text = `${slide.content.text}\n\nThis enhanced content provides deeper insights and more engaging details that will captivate your audience. The AI has analyzed the context and added relevant information to make your presentation more impactful.`
        break
      case 'summarize':
        generatedContent.text = 'Concise summary: Key points presented in a clear, digestible format that highlights the most important aspects of your topic.'
        break
      case 'suggest':
        generatedContent.text = `${slide.content.text}\n\nSuggested additions:\n• Interactive elements to increase engagement\n• Statistical data to support your points\n• Visual metaphors for better understanding\n• Call-to-action for audience participation`
        break
      default:
        generatedContent.text = `AI-generated content based on your prompt: "${prompt}"\n\nThis content has been created to match your specific requirements and presentation style. The AI has considered your slide context and generated relevant, high-quality content.`
    }
    
    onSlideUpdate(slide.slideId, { content: generatedContent })
    setIsGenerating(false)
    setPrompt('')
  }

  const handleCustomPrompt = async (e) => {
    e.preventDefault()
    if (!prompt.trim()) return
    
    await handleAIGenerate('custom')
  }

  React.useEffect(() => {
    setSuggestions(getAISuggestions())
  }, [slide])

  return (
    <div className="w-80 bg-surface border-l border-bg flex flex-col">
      <div className="p-4 border-b border-bg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Wand2 className="w-5 h-5 text-accent" />
            <h2 className="font-semibold">AI Assistant</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="caption text-text-secondary">
          Get AI-powered suggestions for your slide content
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Quick Actions */}
        <div>
          <h3 className="font-medium mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => handleAIGenerate(suggestion.type)}
                disabled={isGenerating}
                className="w-full p-3 bg-bg hover:bg-bg/80 rounded-lg text-left transition-all duration-200 disabled:opacity-50 group"
              >
                <div className="flex items-start space-x-3">
                  <div className="text-accent group-hover:scale-110 transition-transform mt-0.5">
                    {suggestion.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{suggestion.title}</h4>
                    <p className="text-xs text-text-secondary mt-1">{suggestion.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Prompt */}
        <div>
          <h3 className="font-medium mb-3">Custom Request</h3>
          <form onSubmit={handleCustomPrompt} className="space-y-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want the AI to help you with..."
              className="w-full h-24 bg-bg border border-surface rounded-lg p-3 text-sm focus:outline-none focus:border-accent resize-none"
              disabled={isGenerating}
            />
            <button
              type="submit"
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Generate</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Current Slide Context */}
        <div>
          <h3 className="font-medium mb-3">Current Slide</h3>
          <div className="bg-bg p-3 rounded-lg">
            <h4 className="text-sm font-medium mb-2">{slide.content.title}</h4>
            <p className="text-xs text-text-secondary line-clamp-3">
              {slide.content.text}
            </p>
            <div className="flex items-center justify-between mt-2 text-xs text-text-secondary">
              <span>Layout: {slide.layout}</span>
              <span>Slide {slide.slideNumber}</span>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
          <h4 className="text-sm font-medium text-accent mb-2">💡 Pro Tips</h4>
          <ul className="text-xs text-text-secondary space-y-1">
            <li>• Be specific in your requests</li>
            <li>• Mention your target audience</li>
            <li>• Ask for specific content types</li>
            <li>• Request tone adjustments</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AIPanel
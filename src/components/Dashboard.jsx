import React, { useState } from 'react'
import { Plus, Play, Edit, Trash2, Users, Eye, Clock, BarChart3 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { v4 as uuidv4 } from 'uuid'
import TemplateSelector from './TemplateSelector'
import AnalyticsDashboard from './AnalyticsDashboard'

const Dashboard = ({ user, onProjectSelect, onViewPresentation }) => {
  const { projects, addProject, deleteProject } = useApp()
  const [showTemplates, setShowTemplates] = useState(false)
  const [activeTab, setActiveTab] = useState('projects')

  const handleCreateProject = (template = null) => {
    const newProject = {
      projectId: uuidv4(),
      userId: user.userId,
      projectName: template ? template.name : 'Untitled Presentation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      theme: template ? template.theme : { primary: 'blue', accent: 'cyan' },
      collaboratorIds: [],
      slides: template ? template.slides : [
        {
          slideId: uuidv4(),
          slideNumber: 1,
          content: {
            title: 'Welcome to Your Presentation',
            text: 'Start creating amazing content with AI assistance',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        }
      ]
    }
    
    addProject(newProject)
    setShowTemplates(false)
    onProjectSelect(newProject)
  }

  const handleDeleteProject = (projectId) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId)
    }
  }

  const userProjects = projects.filter(p => p.userId === user.userId || p.collaboratorIds.includes(user.userId))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="heading1 mb-2">Welcome back, {user.username}!</h1>
        <p className="body text-text-secondary">
          Create immersive presentations with AI and 3D models
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-6 mb-8 border-b border-surface">
        {['projects', 'analytics'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 px-2 capitalize font-medium transition-colors ${
              activeTab === tab
                ? 'text-accent border-b-2 border-accent'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab === 'projects' && <Edit className="w-4 h-4 inline mr-2" />}
            {tab === 'analytics' && <BarChart3 className="w-4 h-4 inline mr-2" />}
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'projects' && (
        <>
          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => setShowTemplates(true)}
              className="bg-surface hover:bg-surface/80 p-6 rounded-lg shadow-card transition-all duration-200 group border border-transparent hover:border-accent/20"
            >
              <Plus className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-2">New Presentation</h3>
              <p className="caption text-text-secondary">Start from scratch or use a template</p>
            </button>

            <button
              onClick={() => handleCreateProject()}
              className="bg-surface hover:bg-surface/80 p-6 rounded-lg shadow-card transition-all duration-200 group border border-transparent hover:border-accent/20"
            >
              <Edit className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-2">Quick Start</h3>
              <p className="caption text-text-secondary">Jump right into editing</p>
            </button>

            <div className="bg-surface p-6 rounded-lg shadow-card border border-transparent">
              <Users className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-semibold mb-2">Collaborations</h3>
              <p className="caption text-text-secondary">
                {user.subscriptionTier === 'Free' ? 'Upgrade for team features' : 'Manage shared projects'}
              </p>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Your Presentations</h2>
            {userProjects.length === 0 ? (
              <div className="text-center py-12 bg-surface rounded-lg">
                <Edit className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No presentations yet</h3>
                <p className="text-text-secondary mb-4">Create your first presentation to get started</p>
                <button
                  onClick={() => setShowTemplates(true)}
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-md font-semibold transition-all duration-200"
                >
                  Create Presentation
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userProjects.map((project) => (
                  <div key={project.projectId} className="bg-surface rounded-lg shadow-card hover:shadow-modal transition-all duration-200 group">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">
                          {project.projectName}
                        </h3>
                        <button
                          onClick={() => handleDeleteProject(project.projectId)}
                          className="text-text-secondary hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-text-secondary caption mb-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(project.updatedAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {project.slides.length} slides
                        </span>
                        {project.collaboratorIds.length > 0 && (
                          <span className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            {project.collaboratorIds.length + 1}
                          </span>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => onProjectSelect(project)}
                          className="flex-1 bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-md font-medium transition-all duration-200 flex items-center justify-center"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </button>
                        <button
                          onClick={() => onViewPresentation(project)}
                          className="bg-accent hover:bg-accent/90 text-bg py-2 px-4 rounded-md font-medium transition-all duration-200 flex items-center justify-center"
                        >
                          <Play className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'analytics' && (
        <AnalyticsDashboard />
      )}

      {showTemplates && (
        <TemplateSelector
          onClose={() => setShowTemplates(false)}
          onSelectTemplate={handleCreateProject}
        />
      )}
    </div>
  )
}

export default Dashboard
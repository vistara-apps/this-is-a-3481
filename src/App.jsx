import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ProjectEditor from './components/ProjectEditor'
import PresentationViewer from './components/PresentationViewer'
import AuthModal from './components/AuthModal'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentProject, setCurrentProject] = useState(null)
  const [user, setUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('immerseUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('immerseUser', JSON.stringify(userData))
    setShowAuth(false)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('immerseUser')
    setCurrentView('dashboard')
    setCurrentProject(null)
  }

  const handleProjectSelect = (project) => {
    setCurrentProject(project)
    setCurrentView('editor')
  }

  const handleViewPresentation = (project) => {
    setCurrentProject(project)
    setCurrentView('viewer')
  }

  const renderContent = () => {
    if (!user) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg">
          <div className="text-center">
            <h1 className="display mb-6 text-accent">ImmersePresent</h1>
            <p className="body mb-8 text-text-secondary max-w-md">
              Craft captivating, interactive presentations with AI and 3D, collaboratively.
            </p>
            <button
              onClick={() => setShowAuth(true)}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Get Started
            </button>
          </div>
        </div>
      )
    }

    switch (currentView) {
      case 'editor':
        return (
          <ProjectEditor 
            project={currentProject}
            onBack={() => setCurrentView('dashboard')}
            onViewPresentation={handleViewPresentation}
          />
        )
      case 'viewer':
        return (
          <PresentationViewer 
            project={currentProject}
            onBack={() => setCurrentView('dashboard')}
          />
        )
      default:
        return (
          <Dashboard 
            user={user}
            onProjectSelect={handleProjectSelect}
            onViewPresentation={handleViewPresentation}
          />
        )
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        {user && (
          <Header 
            user={user}
            onLogout={handleLogout}
            currentView={currentView}
            onNavigate={setCurrentView}
          />
        )}
        {renderContent()}
        {showAuth && (
          <AuthModal 
            onClose={() => setShowAuth(false)}
            onLogin={handleLogin}
          />
        )}
      </div>
    </AppProvider>
  )
}

export default App
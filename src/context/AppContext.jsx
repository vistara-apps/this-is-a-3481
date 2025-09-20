import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      projectId: '1',
      projectName: 'Solar System Overview',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      theme: { primary: 'blue', accent: 'orange' },
      collaboratorIds: [],
      slides: [
        {
          slideId: '1',
          slideNumber: 1,
          content: {
            title: 'Welcome to the Solar System',
            text: 'Explore our cosmic neighborhood with interactive 3D models',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        },
        {
          slideId: '2',
          slideNumber: 2,
          content: {
            title: 'The Sun',
            text: 'Our star - the center of everything',
            media: { type: '3d', url: '/models/sun.glb' }
          },
          layout: '3DModel',
          transition: 'slide'
        }
      ]
    },
    {
      projectId: '2',
      projectName: 'Product Launch 2024',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      theme: { primary: 'green', accent: 'gold' },
      collaboratorIds: ['user2'],
      slides: [
        {
          slideId: '3',
          slideNumber: 1,
          content: {
            title: 'Introducing Our Latest Innovation',
            text: 'Revolutionary technology meets elegant design',
            media: null
          },
          layout: 'title',
          transition: 'fade'
        }
      ]
    }
  ])

  const [analytics, setAnalytics] = useState([
    {
      viewId: '1',
      projectId: '1',
      viewTimestamp: new Date(Date.now() - 86400000).toISOString(),
      interactionData: { slideViews: 5, totalTime: 180 }
    },
    {
      viewId: '2',
      projectId: '1',
      viewTimestamp: new Date(Date.now() - 3600000).toISOString(),
      interactionData: { slideViews: 3, totalTime: 120 }
    }
  ])

  const addProject = (project) => {
    setProjects(prev => [...prev, project])
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId ? { ...p, ...updates } : p
    ))
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.projectId !== projectId))
  }

  const addSlide = (projectId, slide) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? { ...p, slides: [...p.slides, slide] }
        : p
    ))
  }

  const updateSlide = (projectId, slideId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? {
            ...p,
            slides: p.slides.map(s => 
              s.slideId === slideId ? { ...s, ...updates } : s
            )
          }
        : p
    ))
  }

  const value = {
    projects,
    analytics,
    addProject,
    updateProject,
    deleteProject,
    addSlide,
    updateSlide
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
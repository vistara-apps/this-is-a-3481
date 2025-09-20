import React from 'react'
import { Eye, Clock, Users, TrendingUp, Play, Share } from 'lucide-react'
import { useApp } from '../context/AppContext'

const AnalyticsDashboard = () => {
  const { projects, analytics } = useApp()

  const totalViews = analytics.reduce((sum, view) => sum + (view.interactionData.slideViews || 0), 0)
  const totalTime = analytics.reduce((sum, view) => sum + (view.interactionData.totalTime || 0), 0)
  const avgTimePerView = totalViews > 0 ? Math.round(totalTime / totalViews) : 0

  const getProjectAnalytics = (projectId) => {
    const projectViews = analytics.filter(a => a.projectId === projectId)
    return {
      views: projectViews.length,
      totalTime: projectViews.reduce((sum, view) => sum + (view.interactionData.totalTime || 0), 0),
      lastViewed: projectViews.length > 0 ? new Date(Math.max(...projectViews.map(v => new Date(v.viewTimestamp)))).toLocaleDateString() : 'Never'
    }
  }

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <Eye className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-text-primary">{totalViews}</span>
          </div>
          <h3 className="font-semibold mb-1">Total Views</h3>
          <p className="caption text-text-secondary">Across all presentations</p>
        </div>

        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-text-primary">{Math.round(totalTime / 60)}m</span>
          </div>
          <h3 className="font-semibold mb-1">Total Time</h3>
          <p className="caption text-text-secondary">Total viewing time</p>
        </div>

        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-green-400" />
            <span className="text-2xl font-bold text-text-primary">{avgTimePerView}s</span>
          </div>
          <h3 className="font-semibold mb-1">Avg. Time/View</h3>
          <p className="caption text-text-secondary">Average engagement time</p>
        </div>

        <div className="bg-surface p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-orange-400" />
            <span className="text-2xl font-bold text-text-primary">{projects.length}</span>
          </div>
          <h3 className="font-semibold mb-1">Presentations</h3>
          <p className="caption text-text-secondary">Total created</p>
        </div>
      </div>

      {/* Project Performance */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="p-6 border-b border-bg">
          <h2 className="text-xl font-semibold">Presentation Performance</h2>
          <p className="caption text-text-secondary mt-1">View analytics for each presentation</p>
        </div>

        <div className="p-6">
          {projects.length === 0 ? (
            <div className="text-center py-8">
              <Play className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No presentation data yet</h3>
              <p className="text-text-secondary">Create and share presentations to see analytics</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => {
                const analytics = getProjectAnalytics(project.projectId)
                return (
                  <div key={project.projectId} className="bg-bg p-4 rounded-lg border border-surface">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                      <div>
                        <h3 className="font-semibold text-lg">{project.projectName}</h3>
                        <p className="caption text-text-secondary">
                          Created {new Date(project.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Eye className="w-4 h-4 text-accent" />
                          <span>{analytics.views} views</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{Math.round(analytics.totalTime / 60)}m total</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Share className="w-4 h-4 text-text-secondary" />
                          <span>Last viewed: {analytics.lastViewed}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="p-6 border-b border-bg">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <p className="caption text-text-secondary mt-1">Latest viewer interactions</p>
        </div>

        <div className="p-6">
          {analytics.length === 0 ? (
            <div className="text-center py-8">
              <TrendingUp className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No activity yet</h3>
              <p className="text-text-secondary">Share your presentations to see viewer activity</p>
            </div>
          ) : (
            <div className="space-y-3">
              {analytics.slice(0, 5).map((activity, index) => {
                const project = projects.find(p => p.projectId === activity.projectId)
                return (
                  <div key={activity.viewId} className="flex items-center justify-between py-2 border-b border-bg last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <div>
                        <p className="font-medium">
                          Viewed "{project?.projectName || 'Unknown Project'}"
                        </p>
                        <p className="caption text-text-secondary">
                          {activity.interactionData.slideViews} slides • {Math.round(activity.interactionData.totalTime / 60)}m duration
                        </p>
                      </div>
                    </div>
                    <span className="caption text-text-secondary">
                      {new Date(activity.viewTimestamp).toLocaleTimeString()}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
import React, { useState } from 'react'
import { X, Users, Share, Link, Mail, UserPlus, Crown, Edit } from 'lucide-react'

const CollaborationPanel = ({ project, onClose }) => {
  const [inviteEmail, setInviteEmail] = useState('')
  const [isInviting, setIsInviting] = useState(false)
  const [shareLink, setShareLink] = useState(`https://immersepresent.com/view/${project.projectId}`)

  // Mock collaborators data
  const [collaborators, setCollaborators] = useState([
    {
      id: 'user1',
      email: 'john.doe@example.com',
      username: 'John Doe',
      role: 'editor',
      status: 'active',
      lastActive: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'user2',
      email: 'jane.smith@example.com',
      username: 'Jane Smith',
      role: 'viewer',
      status: 'invited',
      lastActive: null
    }
  ])

  const handleInvite = async (e) => {
    e.preventDefault()
    if (!inviteEmail.trim()) return

    setIsInviting(true)
    
    // Mock invitation process
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const newCollaborator = {
      id: Date.now().toString(),
      email: inviteEmail,
      username: inviteEmail.split('@')[0],
      role: 'editor',
      status: 'invited',
      lastActive: null
    }
    
    setCollaborators(prev => [...prev, newCollaborator])
    setInviteEmail('')
    setIsInviting(false)
  }

  const handleRoleChange = (collaboratorId, newRole) => {
    setCollaborators(prev =>
      prev.map(collab =>
        collab.id === collaboratorId ? { ...collab, role: newRole } : collab
      )
    )
  }

  const handleRemoveCollaborator = (collaboratorId) => {
    if (confirm('Remove this collaborator?')) {
      setCollaborators(prev => prev.filter(collab => collab.id !== collaboratorId))
    }
  }

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink)
    // You could add a toast notification here
  }

  return (
    <div className="w-80 bg-surface border-l border-bg flex flex-col">
      <div className="p-4 border-b border-bg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-accent" />
            <h2 className="font-semibold">Collaboration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="caption text-text-secondary">
          Manage sharing and collaboration for "{project.projectName}"
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Share Link */}
        <div>
          <h3 className="font-medium mb-3 flex items-center space-x-2">
            <Share className="w-4 h-4" />
            <span>Public Sharing</span>
          </h3>
          
          <div className="space-y-3">
            <div className="flex space-x-2">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 bg-bg border border-surface rounded-lg px-3 py-2 text-sm focus:outline-none"
              />
              <button
                onClick={copyShareLink}
                className="bg-accent hover:bg-accent/90 text-bg px-3 py-2 rounded-lg font-medium transition-all duration-200"
              >
                <Link className="w-4 h-4" />
              </button>
            </div>
            
            <p className="caption text-text-secondary">
              Anyone with this link can view your presentation
            </p>
          </div>
        </div>

        {/* Invite Collaborators */}
        <div>
          <h3 className="font-medium mb-3 flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Invite People</span>
          </h3>
          
          <form onSubmit={handleInvite} className="space-y-3">
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full bg-bg border border-surface rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
              disabled={isInviting}
            />
            
            <button
              type="submit"
              disabled={isInviting || !inviteEmail.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-white py-2 px-4 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {isInviting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Inviting...</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>Send Invite</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Collaborators List */}
        <div>
          <h3 className="font-medium mb-3">Collaborators ({collaborators.length})</h3>
          
          <div className="space-y-3">
            {collaborators.map((collaborator) => (
              <div key={collaborator.id} className="bg-bg p-3 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium truncate">{collaborator.username}</h4>
                    <p className="text-xs text-text-secondary truncate">{collaborator.email}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-2">
                    {collaborator.role === 'owner' && (
                      <Crown className="w-3 h-3 text-yellow-400" />
                    )}
                    {collaborator.role === 'editor' && (
                      <Edit className="w-3 h-3 text-accent" />
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      collaborator.status === 'active' 
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {collaborator.status}
                    </span>
                    
                    <select
                      value={collaborator.role}
                      onChange={(e) => handleRoleChange(collaborator.id, e.target.value)}
                      className="text-xs bg-surface border border-bg rounded px-2 py-1 focus:outline-none"
                      disabled={collaborator.role === 'owner'}
                    >
                      <option value="viewer">Viewer</option>
                      <option value="editor">Editor</option>
                      {collaborator.role === 'owner' && <option value="owner">Owner</option>}
                    </select>
                  </div>
                  
                  {collaborator.role !== 'owner' && (
                    <button
                      onClick={() => handleRemoveCollaborator(collaborator.id)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                {collaborator.lastActive && (
                  <p className="text-xs text-text-secondary mt-2">
                    Last active: {new Date(collaborator.lastActive).toLocaleString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Collaboration Settings */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
          <h4 className="text-sm font-medium text-accent mb-2">🔒 Permissions</h4>
          <div className="space-y-2 text-xs text-text-secondary">
            <div className="flex justify-between">
              <span>Viewers:</span>
              <span>Can view presentations</span>
            </div>
            <div className="flex justify-between">
              <span>Editors:</span>
              <span>Can edit and collaborate</span>
            </div>
            <div className="flex justify-between">
              <span>Owners:</span>
              <span>Full control</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollaborationPanel
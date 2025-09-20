import React, { useState } from 'react'
import { User, LogOut, Menu, X } from 'lucide-react'

const Header = ({ user, onLogout, currentView, onNavigate }) => {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <header className="bg-surface border-b border-surface shadow-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-accent">ImmersePresent</h1>
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => onNavigate('dashboard')}
                className={`caption hover:text-accent transition-colors ${
                  currentView === 'dashboard' ? 'text-accent' : 'text-text-secondary'
                }`}
              >
                Dashboard
              </button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-bg px-3 py-1 rounded-md">
              <User className="w-4 h-4 text-text-secondary" />
              <span className="caption text-text-secondary">{user.username}</span>
              <span className="text-xs bg-accent text-bg px-2 py-1 rounded-sm font-medium">
                {user.subscriptionTier}
              </span>
            </div>
            
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden p-2 text-text-secondary hover:text-accent"
            >
              {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={onLogout}
              className="hidden md:flex items-center space-x-2 text-text-secondary hover:text-accent transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="caption">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMenu && (
          <div className="md:hidden bg-surface border-t border-bg py-4">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-text-secondary" />
                <span className="caption text-text-secondary">{user.username}</span>
                <span className="text-xs bg-accent text-bg px-2 py-1 rounded-sm font-medium">
                  {user.subscriptionTier}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-text-secondary hover:text-accent transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="caption">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
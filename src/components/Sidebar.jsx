import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PenTool, FileText, BarChart3, Building2, Home, X } from 'lucide-react'
import { useBlog } from '../context/BlogContext'
import { clsx } from 'clsx'

function Sidebar({ onClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { companies, selectedCompany, dispatch } = useBlog()

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/app' },
    { id: 'new-post', label: 'New Post', icon: PenTool, path: '/app/new-post' },
    { id: 'drafts', label: 'Drafts', icon: FileText, path: '/app/drafts' },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/app/dashboard' }
  ]

  const handleCompanyFilter = (company) => {
    dispatch({ 
      type: 'SET_SELECTED_COMPANY', 
      payload: selectedCompany === company ? null : company 
    })
    if (location.pathname !== '/app') {
      navigate('/app')
    }
    onClose?.() // Close sidebar on mobile if needed
  }

  const handleNavigate = (path) => {
    navigate(path)
    onClose?.()
  }

  return (
    <div className="w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex justify-between items-center mt-16">
        <div>
          <h1 
            className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-primary-600 transition-colors"
            onClick={() => handleNavigate('/app')}
          >
            Blog Platform
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage your content</p>
        </div>
        {/* Close button for mobile */}
        {onClose && (
          <button className="lg:hidden text-gray-500 hover:text-gray-700" onClick={onClose}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <div
                key={item.id}
                className={clsx('flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors', {
                  'bg-primary-100 text-primary-700': isActive,
                  'text-gray-700 hover:bg-gray-100': !isActive,
                })}
                onClick={() => handleNavigate(item.path)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            )
          })}
        </nav>
      </div>

      {/* Company Filters */}
      <div className="flex-1 p-4 overflow-auto">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Building2 size={16} />
            Filter by Company
          </h3>
          <div className="space-y-1">
            {companies.map((company) => (
              <div
                key={company}
                className={clsx(
                  'px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors duration-200',
                  selectedCompany === company
                    ? 'bg-primary-100 text-primary-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )}
                onClick={() => handleCompanyFilter(company)}
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-500">
          © 2025 Hitam Groups. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Sidebar

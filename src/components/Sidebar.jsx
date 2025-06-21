import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PenTool, FileText, BarChart3, Building2, Home } from 'lucide-react'
import { useBlog } from '../context/BlogContext'
import { clsx } from 'clsx'

function Sidebar() {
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
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h1 
          className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-primary-600 transition-colors"
          onClick={() => navigate('/app')}
        >
          Blog Platform
        </h1>
        <p className="text-sm text-gray-500 mt-1">Create and manage your content</p>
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
                className={clsx('sidebar-item', { active: isActive })}
                onClick={() => navigate(item.path)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            )
          })}
        </nav>
      </div>

      {/* Company Filters */}
      <div className="flex-1 p-4">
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
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          © 2025 Hitam Groups. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Sidebar
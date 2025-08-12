import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PenTool, FileText, BarChart3, Building2, Home, Briefcase, X } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import clsx from 'clsx'; // ✅ default import (not { clsx })

function Sidebar({ onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ safe fallback if BlogProvider isn’t mounted yet
  const blog = (typeof useBlog === 'function') ? useBlog() : null;
  const {
    companies = [],
    selectedCompany = null,
    setSelectedCompany = () => {},
  } = blog || {};

  // ✅ add Jobs link
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/app' },
    { id: 'new-post', label: 'New Post', icon: PenTool, path: '/app/new-post' },
    { id: 'drafts', label: 'Drafts', icon: FileText, path: '/app/drafts' },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/app/dashboard' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, path: '/app/jobs' }, // ✅
  ];

  const handleCompanyFilter = (company) => {
    const isSelected = selectedCompany?.code === company.code;
    setSelectedCompany(isSelected ? null : company);
    if (!location.pathname.startsWith('/app')) navigate('/app');
    onClose?.();
  };

  const handleNavigate = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <div className="w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex justify-between items-center mt-16">
        <div>
          <h1
            className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-[#018002] transition"
            onClick={() => handleNavigate('/app')}
          >
            Blog Platform
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage your content</p>
          {selectedCompany && (
            <p className="text-sm text-[#018002] mt-1">Filtered: {selectedCompany.name}</p>
          )}
        </div>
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
            const Icon = item.icon;
            // ✅ mark active for nested routes too (/app/jobs/123)
            const isActive =
              location.pathname === item.path ||
              location.pathname.startsWith(item.path + '/');

            return (
              <div
                key={item.id}
                className={clsx(
                  'flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors',
                  isActive
                    ? 'bg-[#f5c600]/20 text-[#018002] font-medium'
                    : 'text-gray-700 hover:bg-[#f5c600]/10'
                )}
                onClick={() => handleNavigate(item.path)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            );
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
          {companies.length === 0 ? (
            <p className="text-xs text-gray-400">No companies found</p>
          ) : (
            <div className="space-y-1">
              {companies.map((company) => (
                <div
                  key={company.code}
                  className={clsx(
                    'px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors duration-200',
                    selectedCompany?.code === company.code
                      ? 'bg-[#f5c600]/20 text-[#018002] font-medium'
                      : 'text-gray-600 hover:bg-[#f5c600]/10 hover:text-[#018002]'
                  )}
                  onClick={() => handleCompanyFilter(company)}
                >
                  {company.name}
                </div>
              ))}
              {selectedCompany && (
                <button
                  onClick={() => setSelectedCompany(null)}
                  className="ml-3 px-3 py-1 text-xs font-medium bg-[#018002] text-white rounded hover:bg-[#015801] transition-colors"
                >
                  Clear filter
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-500">© 2025 Hitam Groups. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Sidebar;

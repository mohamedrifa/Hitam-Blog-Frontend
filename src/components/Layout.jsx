import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './NavBar'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar />
      {/* Main content with sidebar and routed pages */}
      <div>
        <div className="flex flex-1 bg-gray-50 overflow-hidden mt-16">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      </div>
    </div>
  )
}

export default Layout

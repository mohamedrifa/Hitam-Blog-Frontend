import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { BlogProvider } from './context/BlogContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DraftPage from './pages/DraftPage'
import NewPostPage from './pages/NewPostPage'
import BlogPreview from './pages/BlogPreview'
import DraftPreview from './pages/DraftPreview'
import Dashboard from './pages/Dashboard'
import AuthForm from './components/Auth-card/Auth-form'
import Profile from './components/profile' // ✅ Added import

function App() {
  return (
    <BlogProvider>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<AuthForm />} />
          <Route path="/app" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="drafts" element={<DraftPage />} />
            <Route path="new-post" element={<NewPostPage />} />
            <Route path="new-post/:draftId" element={<NewPostPage />} />
            <Route path="blog/:blogId" element={<BlogPreview />} />
            <Route path="draft/:draftId" element={<DraftPreview />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} /> {/* ✅ Added profile route */}
          </Route>
        </Routes>
      </div>
    </BlogProvider>
  )
}

export default App

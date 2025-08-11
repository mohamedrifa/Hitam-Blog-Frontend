import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { BlogProvider } from './context/BlogContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DraftPage from './pages/DraftPage'
import NewPostPage from './pages/NewPostPage'
import BlogPreview from './pages/BlogPreview'
import DraftPreview from './pages/DraftPreview'
import Dashboard from './pages/dashboard'
import AuthForm from './components/Auth-card/Auth-form'
import Profile from './components/profile' // ✅ Added import
import ProtectorRoute from './components/ProtectorRoute'
import EditDraft from './pages/EditDraft'
import JobsAdmin from './pages/jobAdmin.jsx'



function App() {
  return (
    <BlogProvider>
     
        <Routes>
          <Route path="/" element={<AuthForm />} />

          <Route path="/app" element={<ProtectorRoute element={<Layout />} />}>
            <Route index element={<ProtectorRoute element={<HomePage />} />} />
            <Route path="drafts" element={<ProtectorRoute element={<DraftPage />} />} />
            <Route path="new-post" element={<ProtectorRoute element={<NewPostPage />} />} />
            <Route path="new-post/:draftId" element={<ProtectorRoute element={<EditDraft />} />} />
            <Route path="blog/:blogId" element={<ProtectorRoute element={<BlogPreview />} />} />
            <Route path="draft/:draftId" element={<ProtectorRoute element={<DraftPreview />} />} />
            <Route path="dashboard" element={<ProtectorRoute element={<Dashboard />} />} />
            <Route path="profile" element={<ProtectorRoute element={<Profile />} />} />
              <Route path="jobs" element={<ProtectorRoute element={<JobsAdmin />} />} />

          </Route>
        </Routes>

    </BlogProvider>
  )
}

export default App
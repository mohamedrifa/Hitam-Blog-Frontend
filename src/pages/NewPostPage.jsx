import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useBlog } from '../context/BlogContext'
import PreviewModal from '../components/PreviewModal'
import { Save, Eye, ArrowLeft, Image, User } from 'lucide-react'

function NewPostPage() {
  const navigate = useNavigate()
  const { draftId } = useParams()
  const { companies, drafts, dispatch } = useBlog()
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    company: '',
    author: 'Current User',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    blogImage: ''
  })
  
  const [showPreview, setShowPreview] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  // Load draft data if editing
  useEffect(() => {
    if (draftId) {
      const draft = drafts.find(d => d.id === draftId)
      if (draft) {
        setFormData(draft)
        setIsEditing(true)
      }
    }
  }, [draftId, drafts])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSaveDraft = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in both title and content before saving.')
      return
    }

    const draftData = {
      ...formData,
      id: isEditing ? draftId : `draft_${Date.now()}`,
      createdAt: isEditing ? formData.createdAt : new Date().toISOString(),
      status: 'draft'
    }

    if (isEditing) {
      dispatch({ type: 'UPDATE_DRAFT', payload: draftData })
    } else {
      dispatch({ type: 'ADD_DRAFT', payload: draftData })
    }

    navigate('/drafts')
  }

  const handlePreview = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in both title and content before previewing.')
      return
    }
    setShowPreview(true)
  }

  const handlePublish = () => {
    if (isEditing) {
      dispatch({ type: 'PUBLISH_DRAFT', payload: draftId })
    } else {
      const blogData = {
        ...formData,
        id: `blog_${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'published'
      }
      dispatch({ type: 'ADD_BLOG', payload: blogData })
    }
    
    setShowPreview(false)
    navigate('/')
  }

  const previewData = {
    ...formData,
    createdAt: new Date().toISOString()
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {isEditing ? 'Edit Post' : 'Create New Post'}
              </h1>
              <p className="text-gray-600">
                {isEditing ? 'Update your draft' : 'Write and publish your thoughts'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveDraft}
              className="btn-secondary flex items-center gap-2"
            >
              <Save size={16} />
              Save Draft
            </button>
            <button
              onClick={handlePreview}
              className="btn-primary flex items-center gap-2"
            >
              <Eye size={16} />
              Preview
            </button>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Author Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User size={20} />
              Author Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Author Name
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter author name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <select
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Select a company</option>
                  {companies.map(company => (
                    <option key={company} value={company}>{company}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Image size={20} />
              Images
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image URL
                </label>
                <input
                  type="url"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="https://example.com/profile.jpg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blog Image URL (Optional)
                </label>
                <input
                  type="url"
                  name="blogImage"
                  value={formData.blogImage}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="https://example.com/blog-image.jpg"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="card">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Post Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input-field text-xl font-semibold"
              placeholder="Enter an engaging title for your post"
              required
            />
          </div>

          {/* Content */}
          <div className="card">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              rows={15}
              className="input-field resize-none"
              placeholder="Write your blog content here..."
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              {formData.content.length} characters
            </p>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <PreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        blog={previewData}
        onPublish={handlePublish}
      />
    </div>
  )
}

export default NewPostPage
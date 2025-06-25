import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useBlog } from '../context/BlogContext'
import { ArrowLeft, Calendar, Building2, User, Edit, Trash2 } from 'lucide-react'
import axios from 'axios'

function DraftPreview() {
  const { draftId } = useParams()
  const navigate = useNavigate()
  const{user}=useBlog()

  const [draft,setDraft]=useState(null)
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {
      const response = await axios.get(`http://localhost:5000/api/blogs/${draftId}`);
      const blog = await response.data;
      
      setDraft(blog.blog)

      console.log(blog)


    } catch (err) {
      console.error('Error fetching blog:', err);
    } finally {
      setLoading(false);
    }
  }
  
  if (!draft) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Draft not found</h2>
          <p className="text-gray-600 mb-4">The draft you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/app/drafts')} className="btn-primary">
            Back to Drafts
          </button>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleEdit = () => {
    navigate(`/app/new-post/${draftId}`)
  }

  const handleDelete =async () => {
    if (window.confirm('Are you sure you want to delete this draft? This action cannot be undone.')) {
      
      try {
      const response = await axios.delete(`http://localhost:5000/api/blogs/${draftId}`);
      const blog = await response.data;


    } catch (err) {
      console.error('Error fetching blog:', err);
    } finally {
      setLoading(false);
    }

      navigate('/app/drafts')
    }
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/app/drafts')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Draft Preview</h1>
              <p className="text-gray-600">Unpublished content</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleDelete}
              className="btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50 flex items-center gap-2"
            >
              <Trash2 size={16} />
              Delete
            </button>
            <button
              onClick={handleEdit}
              className="btn-primary flex items-center gap-2"
            >
              <Edit size={16} />
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <article className="max-w-4xl mx-auto">
          {/* Blog Image */}
          {draft.blogImage && (
            <div className="mb-8 overflow-hidden rounded-xl">
              <img
                src={draft.cover_image_url}
                alt={draft.title}
                className="w-full h-80 object-cover"
              />
            </div>
          )}

          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8">
            
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User size={18} />
                {user.name}
              </h4>
              <div className="flex items-center gap-6 text-gray-600 mt-1">
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {formatDate(draft.created_at)}
                </span>
                <span className="flex items-center gap-2">
                  <Building2 size={16} />
                  {draft.company}
                </span>
              </div>
            </div>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
              Draft
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
            {draft.title}
          </h1>

          {/* Content */}
          <div className="prose prose-xl max-w-none text-justify">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
              {draft.content}
            </div>
          </div>


          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={draft.profileImage}
                  alt={draft.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">{draft.author}</p>
                  <p className="text-sm text-gray-600">{draft.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/app/drafts')}
                  className="btn-secondary"
                >
                  Back to Drafts
                </button>
                <button
                  onClick={handleEdit}
                  className="btn-primary flex items-center gap-2"
                >
                  <Edit size={16} />
                  Edit Draft
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default DraftPreview
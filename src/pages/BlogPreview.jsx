import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { ArrowLeft,  Building2, User } from 'lucide-react'
import axios from 'axios'

function BlogPreview() {
  const { blogId } = useParams()
  const navigate = useNavigate()
  

  const [blog,setBlog]=useState(null)
   const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBlogs()
   
  }, [])

  async function fetchBlogs() {
    try {
      
      const api_url = "http://localhost:5000/api"
      const response = await axios.get(`${api_url}/blogs/${blogId}`)
      
      const blogdata=await response.data

      console.log(blogdata);
      
      
      setBlog(blogdata)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }
  




  if (blog===null) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Blog not found</h2>
          <p className="text-gray-600 mb-4">The blog post you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/app')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    )
  }



  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/app')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Blog Post</h1>
            <p className="text-gray-600">Published content</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <article className="max-w-4xl mx-auto">
          {/* Blog Image */}
          {blog.coverImageUrl && (
            <div className="mb-8 overflow-hidden rounded-xl">
              <img
                src={blog.coverImageUrl}
                alt={blog.title}
                className="w-full h-80 object-cover"
              />
            </div>
          )}

          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8">
            <img
              src={blog.profileImage}
              alt={blog.author}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User size={18} />
                {blog.author}
              </h4>
              <div className="flex items-center gap-6 text-gray-600 mt-1">
                
                <span className="flex items-center gap-2">
                  <Building2 size={16} />
                  {blog.company}
                </span>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Published
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
            {blog.title}
          </h1>

          {/* Content */}
          <div className="prose prose-xl max-w-none">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
              {blog.content}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={blog.profileImage}
                  alt={blog.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">{blog.author}</p>
                  <p className="text-sm text-gray-600">{blog.company}</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/app')}
                className="btn-secondary"
              >
                Back to Home
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default BlogPreview
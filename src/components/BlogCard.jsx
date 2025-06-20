import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, User, Building2 } from 'lucide-react'

function BlogCard({ blog, isDraft = false }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (isDraft) {
      navigate(`/draft/${blog.id}`)
    } else {
      navigate(`/blog/${blog.id}`)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + '...'
  }

  return (
    <article 
      className="card cursor-pointer group animate-fade-in"
      onClick={handleClick}
    >
      {/* Blog Image */}
      {blog.blogImage && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img
            src={blog.blogImage}
            alt={blog.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Author Info */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={blog.profileImage}
          alt={blog.author}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{blog.author}</h4>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {formatDate(blog.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Building2 size={14} />
              {blog.company}
            </span>
          </div>
        </div>
        {isDraft && (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
            Draft
          </span>
        )}
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
          {blog.title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {truncateContent(blog.content)}
        </p>
        {blog.content.length > 150 && (
          <button className="text-primary-600 hover:text-primary-700 font-medium mt-2 text-sm">
            Read More →
          </button>
        )}
      </div>
    </article>
  )
}

export default BlogCard
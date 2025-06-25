import React from 'react'
import { X, Send } from 'lucide-react'

function PreviewModal({ isOpen, onClose, blog, onPublish }) {
  if (!isOpen) return null

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Preview Post</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onPublish}
              className="btn-primary flex items-center gap-2"
            >
              <Send size={16} />
              Publish
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <article className="max-w-3xl mx-auto">
            {/* Blog Image */}
            {blog.blogImage && (
              <div className="mb-8 overflow-hidden rounded-xl">
                <img
                  src={blog.blogImage}
                  alt={blog.title}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* Author Info */}
            <div className="flex items-center gap-4 mb-6">
              <img
                src={blog.profileImage || "https://icons.veryicon.com/png/o/miscellaneous/two-color-icon-library/user-286.png"}
                alt={blog.author}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-900">{blog.author}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{formatDate(new Date())}</span>    
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                    {blog.company}
                  </span>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
              {blog.title}
            </h1>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-justify">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {blog.content}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}

export default PreviewModal
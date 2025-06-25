import React from 'react';
import { X, Send } from 'lucide-react';

function PreviewModal({ isOpen, onClose, blog, onPublish }) {
  if (!isOpen) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-xl animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Preview Post</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onPublish}
              className="flex items-center gap-2 px-4 py-2 rounded-md text-black font-semibold"
              style={{ backgroundColor: '#f5c600' }} // Primary Color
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
            {/* Cover Image */}
            {blog.coverImageUrl && (
              <div className="mb-6 overflow-hidden rounded-lg">
                <img
                  src={blog.coverImageUrl}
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
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
              <div>
                <h4 className="font-semibold" style={{ color: '#018002' }}>
                  {blog.author}
                </h4>
                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                  <span>{formatDate(new Date())}</span>
                  {blog.company && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {blog.company}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
              {blog.title}
            </h1>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed text-justify">
              {blog.content}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

export default PreviewModal;

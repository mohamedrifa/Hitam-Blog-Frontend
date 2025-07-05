import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, User } from 'lucide-react';
import axios from 'axios';
import { useBlog } from '../context/BlogContext';

const companyMap = {
  'hitam-vidhya': 'Hitam Vidhya',
  'hitam-edge-labs': 'Hitam Edge Labs',
  'hitam-newgen': 'Hitam Newgen',
  'hitam-digital': 'Hitam Digital',
};

function BlogPreview() {
  const { blogId } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const {user}=useBlog();

  useEffect(() => {
    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {


      
      const response = await axios.get(`http://localhost:5000/api/blogs/${blogId}`);
      const blog = await response.data;
      
      setBlog(blog.blog)


    } catch (err) {
      console.error('Error fetching blog:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }


  
  

  if (!blog) {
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
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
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
          {blog.cover_image_url && (
            <div className="mb-8 overflow-hidden rounded-xl">
              <img
                src={blog.cover_image_url}
                alt={blog.title}
                className="w-full h-80 object-cover"
              />
            </div>
          )}

          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-gray-400 text-xl">
              <User size={28} />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User size={18} />
                {user.name || 'Anonymous'}
              </h4>
              <div className="flex items-center gap-6 text-gray-600 mt-1">
                {blog.website_code && (
                  <span className="flex items-center gap-2">
                    <Building2 size={16} />
                    {companyMap[blog.website_code] || blog.website_code}
                  </span>
                )}
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              {blog.status}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
            {blog.title}
          </h1>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-gray-800">
            <p className="whitespace-pre-line">{blog.content}</p>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-gray-400">
                <User size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">{user.name || 'Unknown Author'}</p>
                <p className="text-sm text-gray-600">{companyMap[blog.website_code]}</p>
              </div>
            </div>
            <button onClick={() => navigate('/app')} className="btn-secondary">
              Back to Home
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

export default BlogPreview;

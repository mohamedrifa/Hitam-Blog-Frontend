import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Building2 } from 'lucide-react';

function BlogCard({ blog }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (blog.status === 'published') {
      navigate(`/app/blog/${blog._id}`);
    } else {
      navigate(`/app/draft/${blog._id}`);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <article
      className="card cursor-pointer group animate-fade-in shadow hover:shadow-md transition"
      onClick={handleClick}
    >
      {/* Blog Image */}
      {blog.cover_image_url && (
        <div className="mb-4 overflow-hidden rounded-lg">
          <img
            src={blog.cover_image_url}
            alt={blog.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Author Info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1">
          <h4 className="font-medium text-[#018002]">{blog.author}</h4>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {formatDate(blog.updated_at)}
            </span>
            <span className="flex items-center gap-1">
              <Building2 size={14} />
              {blog.company}
            </span>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#018002] transition-colors">
          {blog.title}
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {truncateContent(blog.content)}
        </p>

        {blog.content.length > 10 && (
          <button className="text-[#f5c600] hover:text-[#018002] font-medium mt-2 text-sm transition-colors">
            Read More →
          </button>
        )}
      </div>
    </article>
  );
}

export default BlogCard;

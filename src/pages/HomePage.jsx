import React, { useEffect, useState } from 'react';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import Loading from '../components/loading';
import axios from 'axios';

function HomePage() {
  const { selectedCompany } = useBlog();
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    setLoading(true); // Show loading spinner
    try {
      const api_url = import.meta.env.VITE_API_URL;
      const id = localStorage.getItem("userId");
      const response = await axios.get(`${api_url}/blogs/all?user_id=${id}`);
      const blogdata = await response.data;
      console.log("Data",blogdata);
      setBlogs(blogdata);
    } catch (e) {
      console.error(e);
      setError('Failed to fetch blogs.');
    } finally {
      setLoading(false); // Hide loading spinner
    }
  }

  const filteredBlogs = selectedCompany
    ? blogs.filter(blog => blog.website_code === selectedCompany.code)
    : blogs;

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {selectedCompany ? `${selectedCompany.name} Blogs` : 'All Blogs'}
            </h1>
            <p className="text-gray-600 mt-1">
              {filteredBlogs.length} {filteredBlogs.length === 1 ? 'post' : 'posts'} published
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-500">
              {selectedCompany 
                ? `No posts found for ${selectedCompany.name}. Try selecting a different company.` 
                : 'No posts have been published yet. Create your first post to get started.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;

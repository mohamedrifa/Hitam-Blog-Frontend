import React, { useEffect, useState } from 'react';
import { useBlog } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import { FileText, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/loading';

function DraftPage() {
  const { drafts, fetchDraftBlogs } = useBlog();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDraftsWithLoader();
  }, []);

  const fetchDraftsWithLoader = async () => {
    setLoading(true);
    try {
      await fetchDraftBlogs();
    } catch (err) {
      console.error("Error fetching drafts:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <FileText size={28} className="text-[#018002]" />
              Draft Posts
            </h1>
            <p className="text-gray-600 mt-1">
              {drafts.length} {drafts.length === 1 ? 'draft' : 'drafts'} saved
            </p>
          </div>

          <button
            onClick={() => navigate('/app/new-post')}
            className="flex items-center gap-2 bg-[#f5c600] text-white px-4 py-2 rounded-md hover:bg-yellow-500 transition"
          >
            <Plus size={16} />
            New Post
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {drafts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <FileText className="mx-auto h-12 w-12" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No drafts yet</h3>
            <p className="text-gray-500 mb-6">
              Start writing a new post and save it as a draft to see it here.
            </p>
            <button
              onClick={() => navigate('/app/new-post')}
              className="flex items-center gap-2 bg-[#f5c600] text-white px-4 py-2 rounded-md hover:bg-yellow-500 transition mx-auto"
            >
              <Plus size={16} />
              Create Your First Draft
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {drafts.map((draft) => (
              <BlogCard key={draft._id} blog={draft} isDraft={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DraftPage;

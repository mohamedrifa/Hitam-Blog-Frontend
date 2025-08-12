import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import PreviewModal from '../components/PreviewModal';
import { Save, Eye, ArrowLeft, Image, User } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import Loading from '../components/loading';

function EditDraft() {
  const navigate = useNavigate();
  const { draftId } = useParams();
  const { user } = useBlog();

  const [loading, setLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [error, setError] = useState('');

  const companies = [
    { name: 'Hitam Vidhya', code: 'hitam-vidhya' },
    { name: 'Hitam Edge Labs', code: 'hitam-edge-labs' },
    { name: 'Hitam Newgen', code: 'hitam-newgen' },
    { name: 'Hitam Digital', code: 'hitam-digital' }
  ];

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    coverImageUrl: '',
    status: '',
    websiteCode: '',
    userId: '',
    company: '',
    author: '',
    galleryImages: []
  });

  useEffect(() => {
    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {
      const api_url = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${api_url}/blogs/${draftId}`);
      const blog = response.data.blog;
      const matchedCompany = companies.find(data => data.code === blog.website_code);
      const draft = {
        title: blog.title,
        content: blog.content,
        coverImageUrl: blog.cover_image_url,
        status: blog.status,
        websiteCode: blog.website_code,
        userId: blog.user_id,
        company: matchedCompany?.code || '',
        author: user?.name || '',
        galleryImages: blog.galleryImages || []
      };
      setFormData(draft);
    } catch (err) {
      console.error('Error fetching blog:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          [name]: reader.result
        }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handlePreview = () => {
    setPreviewData(formData);
    setShowPreview(true);
  };

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-');
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    const blogData = {
      title: formData.title,
      slug: generateSlug(formData.title),
      content: formData.content,
      cover_image_url: formData.coverImageUrl,
      status: 'published',
      website_code: formData.company,
      user_id: formData.userId,
      galleryImages: formData.galleryImages
    };

    const api_url = import.meta.env.VITE_API_URL;
    try {
      setLoading(true);
      setError('');
      await axios.put(`${api_url}/blogs/${draftId}`, blogData);
      navigate('/app');
    } catch (err) {
      console.error(err);
      setError(err);
    } finally {
      setLoading(false);
      setPreviewData(false);
    }
  };

  const handleSaveDraft = async (e) => {
    e.preventDefault();
    const blogData = {
      title: formData.title,
      slug: generateSlug(formData.title),
      content: formData.content,
      cover_image_url: formData.coverImageUrl,
      status: 'draft',
      website_code: formData.company,
      user_id: formData.userId,
      galleryImages: formData.galleryImages
    };

    const api_url = import.meta.env.VITE_API_URL;
    try {
      setLoading(true);
      setError('');
      await axios.put(`${api_url}/blogs/${draftId}`, blogData);
    } catch (err) {
      console.error(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[#018002]">Edit the Post</h1>
              <p className="text-gray-600">Write and publish your thoughts</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveDraft}
              className="flex items-center gap-2 bg-[#f5c600] text-black px-4 py-2 rounded-md hover:bg-yellow-400 transition"
            >
              <Save size={16} /> Save Draft
            </button>
            <button
              onClick={handlePreview}
              className="flex items-center gap-2 bg-[#018002] text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
            >
              <Eye size={16} /> Preview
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
              <User size={20} /> Author Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Author Name</label>
                <p>{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                <select
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="input-field border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#018002]"
                  required
                >
                  <option value="">Select a Site</option>
                  {companies.map(company => (
                    <option key={company.code} value={company.code}>{company.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="card">
            <label className="block text-sm font-medium text-gray-700 mb-2">Post Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input-field text-xl font-semibold border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#018002]"
              placeholder="Enter title"
              required
            />
          </div>

          {/* Cover Image */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Image size={20} /> Cover Image <span className="text-red-500">*</span>
            </h3>
            <label htmlFor="coverImageUrl" className="inline-block px-4 py-2 bg-[#018002] text-white rounded-md cursor-pointer hover:bg-green-700 transition">
              Upload Image
            </label>
            <input
              id="coverImageUrl"
              type="file"
              accept="image/*"
              name="coverImageUrl"
              required
              onChange={handleInputChange}
              className="hidden"
            />
            {formData.coverImageUrl && (
              <img src={formData.coverImageUrl} alt="Preview" className="mt-4 w-full max-w-xl rounded-lg border border-gray-200 shadow object-contain" />
            )}
          </div>

          {/* Content */}
          <div className="card">
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              rows={15}
              className="input-field resize-none border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#018002] text-justify"
              placeholder="Write your blog content here..."
              required
            />
            <p className="text-sm text-gray-500 mt-2">{formData.content.length} characters</p>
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
  );
}

export default EditDraft;

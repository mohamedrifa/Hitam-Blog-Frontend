import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { FileText, Calendar, Edit, Clock } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useBlog } from '../context/BlogContext';
import Loading from '../components/loading';

// Utility to calculate % trend
const getTrend = (current, previous) => {
  if (previous === 0) {
    return { value: current > 0 ? 100 : 0, trend: current > 0 ? 'up' : 'down' };
  }
  const change = ((current - previous) / previous) * 100;
  return {
    value: Math.abs(change.toFixed(0)),
    trend: change >= 0 ? 'up' : 'down'
  };
};

const companies = [
  { name: "Hitam Vidhya", code: "hitam-vidhya" },
  { name: "Hitam Edge Labs", code: "hitam-edge-labs" },
  { name: "Hitam Newgen", code: "hitam-newgen" },
  { name: "Hitam Digital", code: "hitam-digital" },
];

const Dashboard = () => {
  const { drafts } = useBlog();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchBlogs() {
    try {
      const api_url = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${api_url}/blogs`);
      const blogdata = response.data.blogs || response.data;
      setBlogs(blogdata);
    } catch (e) {
      console.error("Error fetching blogs:", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  const now = new Date();
  const currentMonth = now.getMonth();
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;

  const today = new Date().toDateString();
  const yesterday = new Date(new Date().setDate(new Date().getDate() - 1)).toDateString();

  const totalBlogs = blogs.length;
  const totalDrafts = drafts.length;

  const blogsThisMonth = blogs.filter(blog =>
    new Date(blog.created_at).getMonth() === currentMonth
  );
  const blogsLastMonth = blogs.filter(blog =>
    new Date(blog.created_at).getMonth() === previousMonth
  );

  const draftsThisMonth = drafts.filter(draft =>
    new Date(draft.created_at).getMonth() === currentMonth
  );
  const draftsLastMonth = drafts.filter(draft =>
    new Date(draft.created_at).getMonth() === previousMonth
  );

  const blogsToday = blogs.filter(blog =>
    new Date(blog.created_at).toDateString() === today
  );
  const blogsYesterday = blogs.filter(blog =>
    new Date(blog.created_at).toDateString() === yesterday
  );

  const totalBlogsTrend = getTrend(totalBlogs, totalBlogs - 5);
  const thisMonthTrend = getTrend(blogsThisMonth.length, blogsLastMonth.length);
  const draftTrend = getTrend(draftsThisMonth.length, draftsLastMonth.length);
  const todayTrend = getTrend(blogsToday.length, blogsYesterday.length);

  const stats = [
    {
      title: 'Total Blogs',
      value: totalBlogs.toString(),
      icon: FileText,
      trend: totalBlogsTrend.trend,
      trendValue: `${totalBlogsTrend.trend === 'down' ? '-' : '+'}${totalBlogsTrend.value}%`,
      color: 'blue'
    },
    {
      title: 'This Month Created',
      value: blogsThisMonth.length.toString(),
      icon: Calendar,
      trend: thisMonthTrend.trend,
      trendValue: `${thisMonthTrend.trend === 'down' ? '-' : '+'}${thisMonthTrend.value}%`,
      color: 'green'
    },
    {
      title: 'Total Draft Blogs',
      value: totalDrafts.toString(),
      icon: Edit,
      trend: draftTrend.trend,
      trendValue: `${draftTrend.trend === 'down' ? '-' : '+'}${draftTrend.value}%`,
      color: 'yellow'
    },
    {
      title: 'Today Created',
      value: blogsToday.length.toString(),
      icon: Clock,
      trend: todayTrend.trend,
      trendValue: `${todayTrend.trend === 'down' ? '-' : '+'}${todayTrend.value}%`,
      color: 'purple'
    }
  ];

  const companyData = companies.map(({ code, name }) => {
    const published = blogs.filter(blog => blog.website_code === code).length;
    const draftCount = drafts.filter(draft => draft.website_code === code).length;

    return {
      company: name,
      published,
      drafts: draftCount
    };
  });

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
  const companyPieData = companies.map(({ code, name }, index) => {
    const value = blogs.filter(blog => blog.website_code === code).length;
    return {
      name,
      value,
      color: colors[index % colors.length]
    };
  });

   if (loading) {
    return <Loading />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your blogs.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Blogs by Company</h2>
            <p className="text-gray-600 text-sm mt-1">Comparison of blog posts across companies</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={companyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="company" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="published" fill="#3b82f6" name="Published" radius={[2, 2, 0, 0]} />
                <Bar dataKey="drafts" fill="#f59e0b" name="Drafts" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Blog Distribution by Company</h2>
            <p className="text-gray-600 text-sm mt-1">Breakdown of published blogs</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={companyPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {companyPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

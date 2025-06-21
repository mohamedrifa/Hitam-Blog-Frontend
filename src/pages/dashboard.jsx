import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'
import { FileText, Calendar, Edit, Clock } from 'lucide-react'
import StatsCard from '../components/StatsCard'
import { useBlog } from '../context/BlogContext'

const Dashboard = () => {
  const { blogs, drafts, companies } = useBlog()

  const totalBlogs = blogs.length
  const totalDrafts = drafts.length
  const today = new Date().toDateString()
  const thisMonth = new Date().getMonth()

  const stats = [
    {
      title: 'Total Blogs',
      value: totalBlogs.toString(),
      icon: FileText,
      trend: 'up',
      trendValue: '+12%',
      color: 'blue'
    },
    {
      title: 'This Month Created',
      value: blogs.filter(blog =>
        new Date(blog.createdAt).getMonth() === thisMonth
      ).length.toString(),
      icon: Calendar,
      trend: 'up',
      trendValue: '+8%',
      color: 'green'
    },
    {
      title: 'Total Draft Blogs',
      value: totalDrafts.toString(),
      icon: Edit,
      trend: 'down',
      trendValue: '-3%',
      color: 'yellow'
    },
    {
      title: 'Today Created',
      value: blogs.filter(blog =>
        new Date(blog.createdAt).toDateString() === today
      ).length.toString(),
      icon: Clock,
      trend: 'up',
      trendValue: '+25%',
      color: 'purple'
    }
  ]

  const companyData = companies.map(company => {
    const published = blogs.filter(blog => blog.company === company).length
    const draftCount = drafts.filter(draft => draft.company === company).length

    return {
      company,
      blogs: published + draftCount,
      published,
      drafts: draftCount
    }
  })

  const categoryCounts = blogs.reduce((acc, blog) => {
    const category = blog.category || 'Others'
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {})

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444']
  const categoryData = Object.entries(categoryCounts).map(([name, value], index) => ({
    name,
    value,
    color: colors[index % colors.length]
  }))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white border-b border-gray-200 p-6">
      <div className="mb-8 bg-white">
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
        {/* Company Blogs Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Blogs by Company</h2>
            <p className="text-gray-600 text-sm mt-1">Comparison of blog posts across different companies</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={companyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="company"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend />
                <Bar dataKey="published" fill="#3b82f6" name="Published" radius={[2, 2, 0, 0]} />
                <Bar dataKey="drafts" fill="#f59e0b" name="Drafts" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blog Categories Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Blog Categories Distribution</h2>
            <p className="text-gray-600 text-sm mt-1">Breakdown of blog posts by category</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value) => [`${value}%`, 'Percentage']}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value, entry) => (
                    <span style={{ color: entry.color, fontWeight: 500 }}>
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

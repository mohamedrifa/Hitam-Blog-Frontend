import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { FileText, Calendar, Edit, Clock } from 'lucide-react'
import StatsCard from '../components/StatsCard'

const Dashboard = () => {
  // Sample data for stats cards
  const stats = [
    {
      title: 'Total Blogs',
      value: '1,234',
      icon: FileText,
      trend: 'up',
      trendValue: '+12%',
      color: 'blue'
    },
    {
      title: 'This Month Created',
      value: '89',
      icon: Calendar,
      trend: 'up',
      trendValue: '+8%',
      color: 'green'
    },
    {
      title: 'Total Draft Blogs',
      value: '156',
      icon: Edit,
      trend: 'down',
      trendValue: '-3%',
      color: 'yellow'
    },
    {
      title: 'Today Created',
      value: '12',
      icon: Clock,
      trend: 'up',
      trendValue: '+25%',
      color: 'purple'
    }
  ]

  // Sample data for company blogs chart
  const companyData = [
    { company: 'TechCorp', blogs: 245, published: 200, drafts: 45 },
    { company: 'InnovateLab', blogs: 189, published: 150, drafts: 39 },
    { company: 'StartupHub', blogs: 167, published: 140, drafts: 27 },
    { company: 'DevStudio', blogs: 134, published: 110, drafts: 24 },
    { company: 'CodeCraft', blogs: 98, published: 85, drafts: 13 },
    { company: 'WebWorks', blogs: 76, published: 65, drafts: 11 }
  ]

  // Sample data for blog categories pie chart
  const categoryData = [
    { name: 'Technology', value: 35, color: '#3b82f6' },
    { name: 'Business', value: 25, color: '#10b981' },
    { name: 'Design', value: 20, color: '#f59e0b' },
    { name: 'Marketing', value: 12, color: '#8b5cf6' },
    { name: 'Others', value: 8, color: '#ef4444' }
  ]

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
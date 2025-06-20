import React, { createContext, useContext, useReducer, useEffect } from 'react'

const BlogContext = createContext()

// Sample data
const initialState = {
  blogs: [
    {
      id: '1',
      title: 'Getting Started with React',
      content: 'React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we\'ll explore the fundamentals of React and how to build modern web applications.',
      company: 'TechCorp',
      author: 'John Doe',
      profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      blogImage: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
      createdAt: new Date('2024-01-15').toISOString(),
      status: 'published'
    },
    {
      id: '2',
      title: 'Advanced JavaScript Patterns',
      content: 'Explore advanced JavaScript patterns and techniques that will make you a better developer. Learn about closures, prototypes, and modern ES6+ features.',
      company: 'DevStudio',
      author: 'Jane Smith',
      profileImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      blogImage: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
      createdAt: new Date('2024-01-10').toISOString(),
      status: 'published'
    },
    {
      id: '3',
      title: 'Building Scalable APIs',
      content: 'Learn how to design and build scalable APIs that can handle millions of requests. We\'ll cover best practices, caching strategies, and performance optimization.',
      company: 'CloudTech',
      author: 'Mike Johnson',
      profileImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
      blogImage: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
      createdAt: new Date('2024-01-08').toISOString(),
      status: 'published'
    }
  ],
  drafts: [
    {
      id: 'd1',
      title: 'Understanding Database Design',
      content: 'Database design is crucial for building efficient applications. This draft explores normalization, indexing, and query optimization techniques.',
      company: 'DataSys',
      author: 'Sarah Wilson',
      profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      blogImage: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
      createdAt: new Date('2024-01-12').toISOString(),
      status: 'draft'
    }
  ],
  companies: ['TechCorp', 'DevStudio', 'CloudTech', 'DataSys', 'WebFlow', 'CodeBase'],
  selectedCompany: null
}

function blogReducer(state, action) {
  switch (action.type) {
    case 'SET_SELECTED_COMPANY':
      return {
        ...state,
        selectedCompany: action.payload
      }
    
    case 'ADD_BLOG':
      return {
        ...state,
        blogs: [action.payload, ...state.blogs]
      }
    
    case 'ADD_DRAFT':
      return {
        ...state,
        drafts: [action.payload, ...state.drafts]
      }
    
    case 'UPDATE_DRAFT':
      return {
        ...state,
        drafts: state.drafts.map(draft =>
          draft.id === action.payload.id ? action.payload : draft
        )
      }
    
    case 'DELETE_DRAFT':
      return {
        ...state,
        drafts: state.drafts.filter(draft => draft.id !== action.payload)
      }
    
    case 'PUBLISH_DRAFT':
      const draftToPublish = state.drafts.find(draft => draft.id === action.payload)
      if (!draftToPublish) return state
      
      const publishedBlog = {
        ...draftToPublish,
        id: `blog_${Date.now()}`,
        status: 'published',
        createdAt: new Date().toISOString()
      }
      
      return {
        ...state,
        blogs: [publishedBlog, ...state.blogs],
        drafts: state.drafts.filter(draft => draft.id !== action.payload)
      }
    
    default:
      return state
  }
}

export function BlogProvider({ children }) {
  const [state, dispatch] = useReducer(blogReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedBlogs = localStorage.getItem('blogs')
    const savedDrafts = localStorage.getItem('drafts')
    
    if (savedBlogs) {
      const blogs = JSON.parse(savedBlogs)
      blogs.forEach(blog => {
        dispatch({ type: 'ADD_BLOG', payload: blog })
      })
    }
    
    if (savedDrafts) {
      const drafts = JSON.parse(savedDrafts)
      drafts.forEach(draft => {
        dispatch({ type: 'ADD_DRAFT', payload: draft })
      })
    }
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(state.blogs))
    localStorage.setItem('drafts', JSON.stringify(state.drafts))
  }, [state.blogs, state.drafts])

  const value = {
    ...state,
    dispatch
  }

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  )
}

export function useBlog() {
  const context = useContext(BlogContext)
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider')
  }
  return context
}
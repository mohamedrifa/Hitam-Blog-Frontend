import React, { createContext, useContext, useReducer, useEffect } from 'react'

// Create context
const BlogContext = createContext()

// Initial state
const initialState = {
  blogs: [],
  drafts: [],
  companies: ['TechCorp', 'DevStudio', 'CloudTech', 'DataSys', 'WebFlow', 'CodeBase'],
  selectedCompany: null
}

// Reducer function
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
      const draftToPublish = state.drafts.find(d => d.id === action.payload)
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
        drafts: state.drafts.filter(d => d.id !== action.payload)
      }

    default:
      return state
  }
}

// Provider component
export function BlogProvider({ children }) {
  const [state, dispatch] = useReducer(blogReducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    const savedBlogs = localStorage.getItem('blogs')
    const savedDrafts = localStorage.getItem('drafts')

    if (savedBlogs) {
      const blogs = JSON.parse(savedBlogs)
      blogs.forEach(blog => dispatch({ type: 'ADD_BLOG', payload: blog }))
    }

    if (savedDrafts) {
      const drafts = JSON.parse(savedDrafts)
      drafts.forEach(draft => dispatch({ type: 'ADD_DRAFT', payload: draft }))
    }
  }, [])

  // Save to localStorage on changes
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

// Custom hook
export function useBlog() {
  const context = useContext(BlogContext)
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider')
  }
  return context
}

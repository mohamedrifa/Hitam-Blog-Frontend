import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'


const BlogContext = createContext()

export function BlogProvider({ children }) {
  const [publish,setPublish] = useState([])
  const [drafts, setDrafts] = useState([])
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [blogs,setBlogs]=useState(null)
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)

  // 🔥 Full company details (static or from API if needed)
  const companies = [
    { name: "Hitam Vidhya", code: "hitam-vidhya" },
    { name: "Hitam Edge Labs", code: "hitam-edge-labs" },
    { name: "Hitam Newgen", code: "hitam-newgen" },
    { name: "Hitam Digital", code: "hitam-digital" },
  ]



 useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {

    setLoading(true)
    try {
      const api_url =import.meta.env.VITE_API_URL;

      
      const id = localStorage.getItem("userId");
      const response = await axios.get(`${api_url}/auth/user/${id}`);
      setUser(response.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }



  useEffect(() => {
    fetchPublishedBlogs()
    fetchDraftBlogs()
  }, [])

  async function fetchPublishedBlogs() {
    try {
      const api_url = import.meta.env.VITE_API_URL;
      const id = localStorage.getItem("userId")
      const response = await axios.get(`${api_url}/blogs/published?user_id=${id}`)
      
      const blogdata=await response.data

      
      
      
      setPublish(blogdata)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  async function fetchDraftBlogs() {
    try {
      const api_url = import.meta.env.VITE_API_URL
      const id = localStorage.getItem("userId")
      const response = await axios.get(`${api_url}/blogs/drafts?user_id=${id}`)
      const blogdata=await response.data
      
      setDrafts(blogdata)
    } catch (e) {
      console.error(e)
    }
  }


  async function fetchBlogs() {
    try {
      const api_url = import.meta.env.VITE_API_URL;
      const id = localStorage.getItem("userId")
      const response = await axios.get(`${api_url}/blogs/`)
      const blogdata=await response.data
      
      setBlogs(blogdata)
    } catch (e) {
      console.error(e)
    }
  }




  const value = {
    setBlogs,
    blogs,
    publish,
    drafts,
    companies,
    selectedCompany,
    user,
    fetchData,
    setSelectedCompany,
    loading,
    fetchPublishedBlogs,
    fetchDraftBlogs,
    setLoading,
  }

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>
}

export function useBlog() {
  const context = useContext(BlogContext)
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider')
  }
  return context
}

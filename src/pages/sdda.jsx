

  const [showPreview, setShowPreview] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (draftId) {
      const draft = drafts.find(d => d.id === draftId)
      if (draft) {
        setFormData(draft)
        setIsEditing(true)
      }
    }
  }, [draftId, drafts])

  

  const handleSaveDraft = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in both title and content before saving.')
      return
    }

    const draftData = {
      ...formData,
      id: isEditing ? draftId : `draft_${Date.now()}`,
      createdAt: isEditing ? formData.createdAt : new Date().toISOString(),
      status: 'draft'
    }

    if (isEditing) {
      dispatch({ type: 'UPDATE_DRAFT', payload: draftData })
    } else {
      dispatch({ type: 'ADD_DRAFT', payload: draftData })
    }

    navigate('/app/drafts')
  }

  const handlePreview = () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in both title and content before previewing.')
      return
    }
    setShowPreview(true)
  }

  const handlePublish = () => {
    if (isEditing) {
      dispatch({ type: 'PUBLISH_DRAFT', payload: draftId })
    } else {
      const blogData = {
        ...formData,
        id: `blog_${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'published'
      }
      dispatch({ type: 'ADD_BLOG', payload: blogData })
    }

    setShowPreview(false)
    navigate('/app')
  }

  const previewData = {
    ...formData,
    createdAt: new Date().toISOString()
  }
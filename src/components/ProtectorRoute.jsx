import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const ProtectorRoute = ({ element }) => {
  const user = localStorage.getItem("userId")
  
  const location = useLocation()

  if (!user) {
    console.log("Redirecting to login")
    return <Navigate to="/" state={{ from: location }} replace />
  }

  return element
}

export default ProtectorRoute

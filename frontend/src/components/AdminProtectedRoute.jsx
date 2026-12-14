import { Navigate, useLocation } from 'react-router-dom'
import { isAdminAuthenticated } from '../lib/adminAuth.js'

export default function AdminProtectedRoute({ children }) {
  const location = useLocation()

  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return children
}

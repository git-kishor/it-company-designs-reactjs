import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogoLink } from './Logo.jsx'
import { Icon } from './ui.jsx'
import { adminLogout } from '../lib/adminApi.js'
import { clearAdminSession, getAdminUser } from '../lib/adminAuth.js'

export default function AdminLayout() {
  const navigate = useNavigate()
  const user = getAdminUser()

  async function handleLogout() {
    try {
      await adminLogout()
    } catch {
      clearAdminSession()
    } finally {
      navigate('/admin/login', { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-light-surface-container-low">
      <header className="sticky top-0 z-30 bg-light-surface border-b-[1.5px] border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <LogoLink />
            <span className="hidden sm:inline-flex items-center rounded-sm border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <nav aria-label="Admin" className="hidden sm:flex items-center gap-2">
              <NavLink
                to="/admin/contacts"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-sm font-body text-label-md transition-colors ${
                    isActive
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`
                }
              >
                Submissions
              </NavLink>
            </nav>
            <span className="hidden md:inline font-body text-body-sm text-light-on-surface-variant">
              {user?.username ? `Signed in as ${user.username}` : 'Signed in'}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border-[1.5px] border-light-outline-variant bg-light-surface-container-lowest font-body text-label-md text-light-on-surface hover:border-light-primary transition-colors"
            >
              <Icon name="logout" size="text-[18px]" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <Outlet />
      </main>
    </div>
  )
}

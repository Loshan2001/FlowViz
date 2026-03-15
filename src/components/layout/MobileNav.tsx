import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FolderGit2, Upload, Settings } from 'lucide-react'
import clsx from 'clsx'

const items = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: FolderGit2, label: 'Projects' },
  { to: '/upload', icon: Upload, label: 'Upload' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function MobileNav() {
  return (
    <nav
      className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-surface border-t border-border-subtle flex items-center justify-around py-2"
      aria-label="Mobile navigation"
    >
      {items.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          aria-label={label}
          className={({ isActive }) =>
            clsx(
              'flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-all',
              isActive
                ? 'text-accent-green'
                : 'text-text-tertiary',
            )
          }
        >
          <Icon size={18} />
          <span className="text-[9px] font-mono">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

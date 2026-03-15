import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FolderGit2, Upload, Settings, HelpCircle, Hexagon } from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: FolderGit2, label: 'Projects' },
  { to: '/upload', icon: Upload, label: 'New analysis' },
]

const bottomItems = [
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/help', icon: HelpCircle, label: 'Help' },
]

export function AppSidebar() {
  return (
    <aside
      className="w-14 flex-col items-center py-4 border-r border-border-subtle bg-bg-surface shrink-0 hidden sm:flex"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="mb-6">
        <NavLink to="/" aria-label="FlowViz home">
          <Hexagon size={24} className="text-accent-green" strokeWidth={1.5} />
        </NavLink>
      </div>

      {/* Main nav */}
      <nav className="flex flex-col items-center gap-1 flex-1" aria-label="Primary">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              clsx(
                'w-9 h-9 flex items-center justify-center rounded-lg transition-all',
                isActive
                  ? 'bg-accent-green/15 text-accent-green'
                  : 'text-text-tertiary hover:text-text-secondary hover:bg-bg-overlay',
              )
            }
          >
            <Icon size={17} />
          </NavLink>
        ))}
      </nav>

      {/* Bottom nav */}
      <nav className="flex flex-col items-center gap-1" aria-label="Secondary">
        {bottomItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              clsx(
                'w-9 h-9 flex items-center justify-center rounded-lg transition-all',
                isActive
                  ? 'bg-bg-overlay text-text-primary'
                  : 'text-text-tertiary hover:text-text-secondary hover:bg-bg-overlay',
              )
            }
          >
            <Icon size={17} />
          </NavLink>
        ))}

        {/* Avatar */}
        <div className="w-7 h-7 rounded-full bg-accent-green/20 border border-accent-green/40 flex items-center justify-center mt-3" aria-label="User avatar">
          <span className="text-[10px] font-mono font-medium text-accent-green">U</span>
        </div>
      </nav>
    </aside>
  )
}

import { LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <div className="app-layout">
      <header className="app-header border-b border-border-color bg-panel">
        <Link to="/" className="app-header-logo text-primary font-bold text-xl">EnglishUp</Link>
        <nav className="app-header-nav">
          <div className="flex items-center gap-4">
            {user?.role === 'ADMIN' && (
              <Link to="/admin" className="text-sm font-medium text-primary hover:text-white bg-primary/10 hover:bg-primary/20 px-4 py-1.5 rounded-md transition-colors">
                Admin Portal
              </Link>
            )}
            <div className="app-header-user cursor-default">
              <div className="app-header-avatar bg-primary/20 text-primary">{initials}</div>
              <span className="text-sm text-gray-300 font-medium">
                {user?.fullName}
              </span>
            </div>
            
            <div className="w-px h-6 bg-gray-800 mx-2"></div>
            
            <button 
              onClick={logout} 
              className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-gray-800"
              title="Logout"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium hidden sm:inline">Logout</span>
            </button>
          </div>
        </nav>
      </header>
      <main className="app-content">{children}</main>
    </div>
  );
}

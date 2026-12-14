import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShieldCheck, LogOut, LayoutDashboard } from 'lucide-react';
import logo from '../../assets/logo.svg';
import { useAuth } from '../../hooks/useAuth';
import { Button } from './Button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const navLinkClass = (path) =>
    `text-sm font-medium transition-colors ${
      location.pathname === path ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <img src={logo} alt="FundedSpark Logo" className="h-9 w-9" />
          <div>
            <span className="text-lg font-bold tracking-tight text-white">
              Funded<span className="text-emerald-400">Spark</span>
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className={navLinkClass('/')}>
            Public Portal
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={navLinkClass('/dashboard')}>
                Security Hub
              </Link>
              <div className="flex items-center gap-3 border-l border-slate-800 pl-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {user?.name} ({user?.role})
                </span>
                <Button variant="secondary" size="sm" icon={LogOut} onClick={handleLogout}>
                  Sign Out
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className={navLinkClass('/login')}>
                Login
              </Link>
              <Button size="sm" onClick={() => navigate('/register')}>
                Get Funded
              </Button>
            </div>
          )}
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link to="/" className={navLinkClass('/')} onClick={() => setMobileOpen(false)}>
              Public Portal
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className={navLinkClass('/dashboard')}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    <LayoutDashboard className="h-4 w-4" /> Security Hub
                  </span>
                </Link>
                <Button variant="secondary" size="sm" icon={LogOut} onClick={handleLogout}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={navLinkClass('/login')}
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <Button
                  size="sm"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/register');
                  }}
                >
                  Create Trader Account
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

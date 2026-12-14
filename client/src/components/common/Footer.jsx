import { Link } from 'react-router-dom';
import { Shield, Lock } from 'lucide-react';
import logo from '../../assets/logo.svg';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="FundedSpark" className="h-6 w-6" />
          <span className="font-semibold text-slate-200">FundedSpark</span>
          <span className="text-slate-600">|</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Lock className="h-3.5 w-3.5 text-emerald-400" />
            Bcrypt &amp; JWT Protected
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            Trader &amp; Admin Security Hub
          </span>
          <Link to="/login" className="hover:text-emerald-400">
            Login
          </Link>
          <Link to="/register" className="hover:text-emerald-400">
            Register
          </Link>
        </div>
      </div>
    </footer>
  );
}
